// 화면 꺼짐 막기: 타이머 화면을 켜 둔 동안만 써요 (폰을 세워 두고 공부할 때 화면이 꺼지면 시간이 멈춰요).
// 웹은 Screen Wake Lock API를 써요 (지원하는 브라우저만). 토스 브랜치는 이 파일만 바꿔서 앱인토스 Screen.setAwakeMode를 써요.

let sentinel: WakeLockSentinel | null = null;
/** 지금 화면을 켜 두고 싶은지. 다른 탭에 갔다 오면 브라우저가 풀어 버려서, 돌아왔을 때 다시 잡으려고 기억해요 */
let wanted = false;

/** 켜기에 성공하면 true. 지원하지 않거나 막히면 false (그래도 타이머 화면은 그대로 보여요) */
export async function keepScreenOn(on: boolean): Promise<boolean> {
  wanted = on;
  if (on) return acquire();
  const held = sentinel;
  sentinel = null;
  await held?.release().catch(() => {});
  return false;
}

async function acquire(): Promise<boolean> {
  if (sentinel) return true;
  if (!('wakeLock' in navigator)) return false;
  try {
    sentinel = await navigator.wakeLock.request('screen');
    sentinel.addEventListener('release', () => (sentinel = null));
    return true;
  } catch {
    return false;
  }
}

document.addEventListener('visibilitychange', () => {
  if (wanted && document.visibilityState === 'visible') void acquire();
});
