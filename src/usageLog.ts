// 사용 기록: 사람들이 어디까지 해 보고 어디서 멈추는지 보려고 남기는 기록이에요.
// 이름·닉네임·채팅 같은 내용은 넣지 않고, 무엇을 눌렀는지와 숫자만 남겨요.
// 웹(main)은 아무것도 보내지 않아요. 토스 브랜치(이 파일)는 앱인토스 Analytics로 보내요 (콘솔 '이벤트' 메뉴에서 봐요).
// 기록마다 앱인토스가 익명 번호(anonymous_key)를 붙이고, 우리는 어디서 들어왔는지 꼬리표(from)를 붙여요.
// 실제 출시 환경에서만 쌓이고, 콘솔에서는 출시 다음 날부터 보여요.
import { Analytics } from '@apps-in-toss/web-framework';
import { USAGE_LOG_ENABLED } from './config';
import { entrySource } from './toss';

/** 누르면 남기는 기록 */
export type UsageClick =
  /** 입장 버튼. intro: 'short'(짧은 입장 화면) | 'full'(긴 입장 화면) */
  | 'intro_enter'
  /** 짧은 입장 화면의 '바꾸고 들어가기' */
  | 'intro_expand'
  /** 매일 올 시간을 정함. hour: 0~23 (KST) */
  | 'my_hour_set'
  /** 타이머 화면 열기 */
  | 'timer_screen_open';

/** 누르지 않아도 일어나면 남기는 기록 */
export type UsageEvent =
  /** 정각 모각코 한 번을 끝까지 함. count: 오늘 몇 번째 */
  | 'session_done'
  /** 처음 온 사람이 첫 목표(FIRST_GOAL_MINUTES)를 채움 */
  | 'first_goal_done';

export type UsageParams = Record<string, string | number | boolean>;

/** 꼬리표 없이 들어온 사람은 'none'으로 묶어요 (콘솔에서 프로모션 유입과 나눠 보려고) */
const SOURCE = entrySource() || 'none';

export function logClick(name: UsageClick, params: UsageParams = {}): void {
  if (!USAGE_LOG_ENABLED) return;
  sendQuietly(() => Analytics.click({ log_name: name, ...params, from: SOURCE }));
}

export function logEvent(name: UsageEvent, params: UsageParams = {}): void {
  if (!USAGE_LOG_ENABLED) return;
  sendQuietly(() => Analytics.log({ log_name: name, log_type: 'event', params: { ...params, from: SOURCE } }));
}

/** 기록이 실패해도 화면 동작은 그대로 (기록은 덤이에요) */
function sendQuietly(send: () => Promise<void> | undefined) {
  try {
    void send()?.catch(() => {});
  } catch {
    /* 미지원 앱 버전 등: 그냥 넘어가요 */
  }
}
