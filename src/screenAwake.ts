// 화면 꺼짐 막기: 타이머 화면을 켜 둔 동안만 써요 (폰을 세워 두고 공부할 때 화면이 꺼지면 시간이 멈춰요).
// 토스 브랜치(이 파일)는 앱인토스 Screen.setAwakeMode를 써요. 웹(main)은 Screen Wake Lock API예요.
import { Screen } from '@apps-in-toss/web-framework';

/** 지금 화면을 켜 두고 싶은지. 앱을 벗어나면 항상 켜짐이 풀릴 수 있어서(SDK 설명), 돌아왔을 때 다시 켜려고 기억해요 */
let wanted = false;

/** 켜기에 성공하면 true. 미지원 앱 버전이거나 실패하면 false (그래도 타이머 화면은 그대로 보여요) */
export async function keepScreenOn(on: boolean): Promise<boolean> {
  wanted = on;
  return setAwake(on);
}

async function setAwake(enabled: boolean): Promise<boolean> {
  try {
    const result = await Screen.setAwakeMode({ enabled });
    return result.enabled;
  } catch {
    return false;
  }
}

document.addEventListener('visibilitychange', () => {
  if (wanted && document.visibilityState === 'visible') void setAwake(true);
});
