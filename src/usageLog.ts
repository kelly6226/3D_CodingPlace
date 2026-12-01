// 사용 기록: 사람들이 어디까지 해 보고 어디서 멈추는지 보려고 남기는 기록이에요.
// 이름·닉네임·채팅 같은 내용은 넣지 않고, 무엇을 눌렀는지와 숫자만 남겨요.
// 웹(main)은 아무것도 보내지 않아요. 토스 브랜치는 이 파일만 바꿔서 앱인토스 Analytics로 보내요 (콘솔 '이벤트' 메뉴에서 봐요).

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

export function logClick(_name: UsageClick, _params: UsageParams = {}): void {}

export function logEvent(_name: UsageEvent, _params: UsageParams = {}): void {}
