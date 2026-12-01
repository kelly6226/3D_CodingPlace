import { Environment, Share } from '@apps-in-toss/web-framework';

/** 앱인토스 콘솔에 등록한 appName. 공유 링크(intoss://<appName>)에 들어가요. */
const TOSS_APP_NAME = 'code-alone-together';

/** 처음 진입 주소(intoss://…?이름=값)에 담긴 값. 없으면 빈 문자열 */
function entryParam(name: string): string {
  try {
    return new URL(Environment.initialURL).searchParams.get(name) ?? '';
  } catch {
    return '';
  }
}

/** 공유 링크로 들어왔을 때 처음 진입 주소에 담긴 방 이름. 없으면 빈 문자열 */
export function entryRoomParam(): string {
  return entryParam('room');
}

/**
 * 어디서 들어왔는지 꼬리표. 콘솔 성장 프로그램의 '이동할 화면'에 ?from=growth처럼 붙여 둔 값이에요.
 * 꼬리표 없이 들어왔으면 빈 문자열
 */
export function entrySource(): string {
  return entryParam('from');
}

/** 토스 앱에서 이 방이 바로 열리는 공유 링크 */
function createRoomLink(slug: string): Promise<string> {
  return Share.createLink({ path: `intoss://${TOSS_APP_NAME}?room=${slug}` });
}

/** 토스 공유 시트로 글을 보내요. 사용자가 실제로 보냈는지는 알 수 없어요. 실패하면 throw */
export function shareText(message: string): Promise<void> {
  return Share.sendMessage({ message });
}

/** 방 링크를 만들어 토스 공유 시트를 열어요. 실패하면 throw */
export async function shareRoom(slug: string, roomName: string): Promise<void> {
  const link = await createRoomLink(slug);
  await shareText(`"${roomName}" 방에서 같이 모각코 해요 👉\n${link}`);
}
