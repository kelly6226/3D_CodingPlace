// 걸린 시간을 글자로: HUD의 '오늘 N분째', 잔디 칸 설명, 타이머 화면이 같이 써요

/** '방금', '12분', '1시간', '1시간 5분' */
export function elapsedText(ms: number) {
  const min = Math.floor(Math.max(0, ms) / 60e3);
  if (min < 1) return '방금';
  if (min < 60) return `${min}분`;
  const rest = min % 60;
  return rest === 0 ? `${Math.floor(min / 60)}시간` : `${Math.floor(min / 60)}시간 ${rest}분`;
}
