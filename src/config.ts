// 서비스 전체에서 쓰는 상수와 밈 데이터

/** 사이트 이름과 소개 (index.html의 메타 태그와 같게) */
export const SITE = {
  name: '온라인 모각코',
  title: '온라인 모각코 · 야근 말고 모각코',
  /** 개인정보 문의·삭제 요청 받는 곳 (public/privacy.html에도 같은 주소) */
  contact: 'code_alone_together@naver.com',
};

/** 피드백 받는 곳. 구글폼 같은 걸 만들면 이 주소만 바꾸면 돼요 */
export const FEEDBACK_URL = `mailto:${SITE.contact}?subject=${encodeURIComponent('[온라인 모각코] 피드백')}`;

/**
 * 비공개 방을 만들 수 있게 할지.
 * 지금은 commits 테이블을 누구나 읽을 수 있어서 비공개 방 주소가 방명록으로 새어 나가요. 그래서 숨겨 둠 (2026-11-05).
 * 다시 켜기 전에 schema.sql에서 commits를 직접 읽지 못하게 하고, 방 주소를 받는 함수로 읽도록 바꿔야 해요.
 */
export const PRIVATE_ROOMS_ENABLED = false;

/**
 * 🎮 탕비실 오락기(미니게임). 언제든 열 수 있고, 쉬는 시간엔 버튼이 반짝여요.
 * 토스 앱에서는 꺼요: 앱인토스 답변(2026-11-18) 게임 기능을 넣으려면 게임으로 등록하고 등급분류를 받아야 해요.
 */
export const MINIGAMES_ENABLED = false;

/**
 * 다른 기기에서 이어하기(이어하기 코드). 서버(Supabase)가 없는 데모 모드에서는 늘 꺼져요.
 * 토스 앱에서도 켜요: 앱인토스에 물어보고 괜찮다는 답을 받았어요 (2026-11-18).
 */
export const DEVICE_SYNC_ENABLED = true;

/**
 * 이어하기 링크가 열리는 주소. 토스 앱 안의 주소는 앱 밖(다른 기기 브라우저)에서 열 수 없어서 웹 사이트 주소로 고정해요.
 * 웹에서 이 링크를 열면 웹에서 이어지고, 토스 앱으로 이어할 때는 이어하기 창에 코드를 넣어요
 */
export const SYNC_LINK_ORIGIN = 'https://code-alone-together.vercel.app';

/**
 * 처음 온 사람에게 짧은 입장 화면을 보여줄지. 들어갈 방과 '같이 앉기' 버튼만 있고, 닉네임·캐릭터는 무작위로 정해서 바로 들어가요.
 * 토스 앱에서 켜요 (2026-12-01): 혜택탭 '구경하고 5원 받기'로 오는 사람은 평균 24초 머물러서
 * 긴 입장 화면을 다 보기 전에 나가요. 웹(main)은 일부러 찾아온 사람이 많아서 꺼 두고 지금처럼 다 고르고 들어가요.
 */
export const SHORT_INTRO_ENABLED = true;

/**
 * 사용 기록(src/usageLog.ts)을 앱인토스 Analytics로 보낼지. 토스 브랜치에만 있는 값이에요.
 * 토스용 처리방침(public/privacy-toss.html)에 적고 2026-12-01부터 켜요. 기록 항목을 바꾸면 처리방침도 같이 고쳐요.
 */
export const USAGE_LOG_ENABLED = true;

/**
 * 입장 화면 소개 두 줄. 긴 입장 화면과 짧은 입장 화면이 같이 써요 (처음 온 사람과 다시 온 사람이 같은 소개를 봐요).
 * 토스 앱은 개발자가 아닌 사람이 많이 들어와서 '공부든 일이든'으로 넓혀요 (toss-appinToss 브랜치, 2026-12-01).
 */
export const INTRO_LEAD: readonly [string, string] = ['공부든 일이든, 각자 할 일을 하러 모이는 곳이에요.', '빈자리에 앉아 있으면 같이 하는 거예요. 말은 안 해도 괜찮아요.'];

/** 처음 온 사람의 첫 목표: 이만큼 같이 하면 축하해요. 첫 칸(정각 모각코 40분)보다 빨리 오는 작은 목표예요 (2026-12-01) */
export const FIRST_GOAL_MINUTES = 10;

/** 브라우저 탭 제목: 기본 방은 사이트 제목, 다른 방은 방 이름을 앞에 */
export const pageTitle = (room: { slug: string; name: string }) => (room.slug === DEFAULT_ROOM ? SITE.title : `${room.name} · ${SITE.name}`);

/** 방 하나가 꽉 차면 2호점, 3호점… 으로 나눠요. 몇 호점까지 열지 (한 호점 정원은 장소마다 PLACES의 cap) */
export const MAX_INSTANCE = 9;

/**
 * Presence track 호출 사이 최소 간격.
 * Supabase는 클라이언트당 Presence 호출을 30초에 5번까지만 받아요(Realtime Rate Limits).
 * 입장할 때 로비·방 track이 먼저 2번 나가는 것까지 합쳐도 넘지 않게 8초(30초에 최대 4번)로 잡았어요.
 */
export const PRESENCE_MIN_GAP_MS = 8000;

/** 보내는 쪽이 모아둔 시간 말고, 네트워크로 도착하는 데 더 걸릴 수 있는 시간 */
const PRESENCE_ARRIVAL_MARGIN_MS = 2000;

/** Presence는 최대 이만큼 늦게 도착해요. 이 시간 안에 Broadcast로 받은 이동은 Presence보다 새로운 정보로 봐요 */
export const PRESENCE_LAG_MS = PRESENCE_MIN_GAP_MS + PRESENCE_ARRIVAL_MARGIN_MS;

/** 서버가 채널을 닫았을 때 다시 들어가기 전에 기다리는 시간 */
export const REJOIN_DELAY_MS = 5000;

export interface StatusDef {
  id: string;
  emoji: string;
  label: string;
  /** 쉬는 중: 아바타가 타자를 안 치고, '지금 코딩 중인 사람' 수에서 빠져요 */
  rest?: boolean;
}

/**
 * 🎧 집중 모드. 상태 하나로 보내서 다른 사람 화면에도 그대로 보이고, 켜 둔 동안은 내 채팅 입력이 잠겨요.
 * 받은 채팅은 그대로 보여요. 상태 시트 맨 위 버튼과 채팅 칸의 '집중 풀기'로 켜고 꺼요 (2026-11-18)
 */
export const FOCUS_STATUS_ID = 'focus';

/**
 * 🚬 🍺 상태. 웹에서만 켜요.
 * 토스 앱은 앱인토스 민감 콘텐츠 기준(음주·흡연)에 걸려 진입 안내 화면이 붙거나 틴즈 노출에서 빠질 수 있어서 꺼요 (toss-appinToss 브랜치, 2026-11-18).
 * 꺼진 쪽은 이 상태를 목록에서 몰라서, 웹 사람이 이 상태여도 '코딩 중'으로 보여요 (net/validate.ts)
 */
export const SMOKE_DRINK_STATUSES_ENABLED = false;

const SMOKE_DRINK_STATUSES: StatusDef[] = [
  { id: 'smoke', emoji: '🚬', label: '스모크 테스트 중', rest: true },
  { id: 'beer', emoji: '🍺', label: '맥주로 디버깅 중', rest: true },
];

export const STATUSES: StatusDef[] = [
  { id: 'coding', emoji: '💻', label: '코딩 중' },
  { id: FOCUS_STATUS_ID, emoji: '🎧', label: '집중 중 · 채팅 못 해요' },
  { id: 'bug', emoji: '🐛', label: '버그 잡는 중' },
  { id: 'hotfix', emoji: '🔥', label: '핫픽스 중' },
  { id: 'review', emoji: '👀', label: '코드리뷰 중' },
  { id: 'study', emoji: '📚', label: '공부 중' },
  { id: 'design', emoji: '🧠', label: '설계 고민 중' },
  { id: 'duck', emoji: '🦆', label: '오리랑 대화 중' },
  { id: 'deploy', emoji: '📦', label: '배포 기다리는 중' },
  { id: 'pray', emoji: '🙏', label: '빌드 기도 중' },
  { id: 'overtime', emoji: '😵', label: '야근 중' },
  { id: 'meal', emoji: '🍜', label: '밥 먹는 중', rest: true },
  ...(SMOKE_DRINK_STATUSES_ENABLED ? SMOKE_DRINK_STATUSES : []),
  { id: 'away', emoji: '💤', label: '자리 비움', rest: true },
];

export const statusById = (id: string): StatusDef =>
  STATUSES.find((s) => s.id === id) ?? STATUSES[0];

export const isRestStatus = (id: string): boolean => statusById(id).rest === true;

export interface EmoteDef {
  id: string;
  emoji: string;
  label: string;
}

export const EMOTES: EmoteDef[] = [
  { id: 'lgtm', emoji: '👍', label: 'LGTM' },
  { id: 'fire', emoji: '🔥', label: '불났다' },
  { id: 'ship', emoji: '🎉', label: '배포 성공' },
  { id: 'pray', emoji: '🙏', label: '제발 돼라' },
  { id: 'why-works', emoji: '🤯', label: '왜 되지?' },
  { id: 'why-not', emoji: '😇', label: '왜 안 되지?' },
  { id: 'coffee', emoji: '☕', label: '커피 수혈' },
  { id: 'wave', emoji: '👋', label: '안녕하세요' },
];

export const emoteById = (id: string): EmoteDef | undefined => EMOTES.find((e) => e.id === id);

/** 화면 오른쪽 시점 버튼이 월드에 보내는 명령 */
export type ViewCommand = 'home' | 'follow';
/** 시점 버튼의 표시 상태: 처음 시점에서 벗어났는지, 내 캐릭터를 따라가는 중인지 */
export interface ViewState {
  moved: boolean;
  following: boolean;
}

/** 스트레스 해소 코너에서만 하는 동작 (STRESS_ACTIONS) */
export type StressActionId = 'punch' | 'smash';
export type ActionId = 'dance' | 'throw' | 'flip' | 'faint' | StressActionId;

export interface ActionDef {
  id: ActionId;
  emoji: string;
  label: string;
  /** 머리 위 말풍선에 뜨는 글자 */
  line: string;
  /** 동작이 이어지는 시간(초). 아바타 애니메이션과 다음 동작 가능 시점이 모두 이 값을 써요 */
  seconds: number;
}

/** 이모트보다 큰 동작. 아바타 몸이 움직이고, 던지는 노트북 같은 소품이 나와요 */
export const ACTIONS: ActionDef[] = [
  { id: 'dance', emoji: '💃', label: '춤추기', line: '춤춘다!', seconds: 6 },
  { id: 'throw', emoji: '💥', label: '노트북 던지기', line: '이 노트북 진짜…', seconds: 3.4 },
  { id: 'flip', emoji: '💢', label: '책상 뒤집기', line: '(╯°□°)╯︵ ┻━┻', seconds: 3.6 },
  { id: 'faint', emoji: '😵', label: '번아웃 기절', line: '번아웃…', seconds: 5 },
];

/**
 * 스트레스 해소 코너에서 하는 큰 동작 (치기, 내리치기). 물건 앞에 가서 해야 해서 동작 시트에는 안 나와요.
 * 무엇을 치는지(물건 모양, 말풍선, 소리)는 장소마다 달라서 src/world/places/stress.ts 테마가 정해요.
 * 여기 emoji·line은 테마를 못 찾을 때 쓰는 기본값이에요.
 * 다른 사람에게는 다른 큰 동작처럼 'act'로 전해지고, 받은 쪽도 같은 장소라 같은 테마를 보여줘요.
 * 토스 미니앱 민감 콘텐츠 기준 때문에 사람은 때리지 않고 물건만 치고, 대사도 거칠게 쓰지 않아요
 */
export const STRESS_ACTIONS: ActionDef[] = [
  { id: 'punch', emoji: '🥊', label: '치기', line: '퍽!', seconds: 2.6 },
  { id: 'smash', emoji: '💥', label: '내리치기', line: '쾅!', seconds: 2.4 },
];

export const stressActionById = (id: unknown): (ActionDef & { id: StressActionId }) | undefined =>
  STRESS_ACTIONS.find((a) => a.id === id) as (ActionDef & { id: StressActionId }) | undefined;

export const actionById = (id: unknown): ActionDef | undefined => ACTIONS.find((a) => a.id === id) ?? stressActionById(id);

/**
 * 받는 쪽은 같은 사람의 동작을 이 간격보다 빨리 받으면 버려요.
 * 보내는 쪽은 동작이 끝나야 다음 동작을 할 수 있으니, 가장 짧은 동작의 절반이면 정상 전송은 안 막혀요.
 */
export const ACT_RECEIVE_GAP_MS = (Math.min(...ACTIONS.map((a) => a.seconds)) * 1000) / 2;

/** 채팅 한 번에 보낼 수 있는 글자 수 (입력 칸·받은 값 검사·자르기가 모두 이 값을 써요) */
export const CHAT_MAX_LENGTH = 50;
/** 한 사람이 채팅을 보낼 수 있는 최소 간격 */
export const CHAT_SEND_GAP_MS = 1500;
/** 받는 쪽은 네트워크 지연으로 도착 간격이 줄어들 수 있어서, 보내는 쪽보다 느슨하게 거름 */
export const CHAT_RECEIVE_GAP_MS = CHAT_SEND_GAP_MS / 2;

/** 3D 화면이 멈췄다 돌아왔다는 알림을 보여주는 시간. 폰에서 읽을 틈이 필요해서 일반 토스트보다 길어요 */
export const CONTEXT_LOSS_TOAST_MS = 6000;

/** 데모 모드에서 봇들이 건네는 한마디 */
export const BOT_CHATS = [
  '이거 로컬에선 되는데요',
  '배포 언제 하세요?',
  '커피 한 잔 더 하실 분~',
  '저 지금 집중 모드예요 🎧',
  '버그 찾았다... 내 오타였음',
  '다들 오늘도 화이팅이에요',
  '점심 뭐 드세요?',
];

export interface LangDef {
  id: string;
  label: string;
  color: string;
}

export const LANGS: LangDef[] = [
  { id: 'ts', label: 'TypeScript', color: '#3178c6' },
  { id: 'js', label: 'JavaScript', color: '#f1d538' },
  { id: 'py', label: 'Python', color: '#3776ab' },
  { id: 'go', label: 'Go', color: '#00add8' },
  { id: 'rs', label: 'Rust', color: '#dea584' },
  { id: 'java', label: 'Java', color: '#b07219' },
  { id: 'kt', label: 'Kotlin', color: '#a97bff' },
  { id: 'swift', label: 'Swift', color: '#f05138' },
  { id: 'cpp', label: 'C++', color: '#f34b7d' },
  { id: 'rb', label: 'Ruby', color: '#cc342d' },
  { id: 'php', label: 'PHP', color: '#4f5d95' },
  { id: 'dart', label: 'Dart', color: '#00b4ab' },
  { id: 'html', label: 'HTML (프로그래밍 언어 맞음)', color: '#e34c26' },
];

export const langById = (id: string): LangDef => LANGS.find((l) => l.id === id) ?? LANGS[0];

export const HOODIE_COLORS = [
  '#3b4a6b', // 네이비
  '#6b7a52', // 올리브
  '#8c4a4a', // 버건디
  '#d9d3c7', // 오트밀
  '#2f2f35', // 블랙
  '#c9873a', // 머스타드
  '#5b7fa6', // 스카이
  '#7a5a8c', // 보라
  '#e07a5f', // 코랄
  '#2f8f83', // 틸
  '#e89ab6', // 핑크
  '#a99ad6', // 라벤더
  '#2f5d3a', // 포레스트
  '#e9c46a', // 레몬
];

/** 닉네임 최대 글자 수 (입장 화면, 프로필, 게임만 따로 연 페이지가 같이 씀) */
export const NICKNAME_MAX = 12;

/** #rrggbb 색 (저장된 값·실시간으로 받은 값을 검사할 때 같이 씀) */
export const HEX_RE = /^#[0-9a-fA-F]{6}$/;

/** 자연색 6개 뒤에 염색한 색 (금발, 은발, 핑크, 파랑, 빨강) */
export const HAIR_COLORS = ['#1d1a18', '#2b2220', '#4a3426', '#6b4a2e', '#262a33', '#3a2e2a', '#d8b26e', '#c9c9cf', '#e58fb5', '#4a6fd6', '#a83b32'];
export const SKIN_TONES = ['#f3d2b8', '#eac3a3', '#d9a988', '#c68f6c', '#f6dcc6'];

// 접속할 때마다 이 중에서 무작위로 하나씩 받아요. 넉넉히 많아야 사람이 몰려도 닉네임이 덜 겹쳐요
export const DEFAULT_NAMES = [
  '야근하는 주니어',
  '레거시 수호자',
  'console.log 장인',
  'PR 리뷰 대기자',
  '세미콜론 수집가',
  '풀스택 고양이',
  '익명의 시니어',
  '다크모드 신봉자',
  '잔디 농부',
  '주석 없는 개발자',
  'Vim 탈출 실패자',
  '도커 선장',
  '스택오버플로 순례자',
  '탭파 대표',
  '스페이스파 대표',
  '사이드 프로젝트 7개',
  '머지 충돌 중재자',
  '리베이스 공포증',
  '강제 푸시 생존자',
  '체크아웃 실수 전문가',
  '커밋 메시지 시인',
  'git blame 피해자',
  'squash 신봉자',
  'fork만 백 개',
  '버그 사냥꾼',
  '원인 불명 전문가',
  '재현 안 되는 버그',
  '스택트레이스 해독가',
  '에러 메시지 수집가',
  '브레이크포인트 중독자',
  'console.log 디버깅파',
  'LGTM 남발자',
  '리뷰 코멘트 폭격기',
  '승인 버튼 누르는 사람',
  '코드리뷰 생존자',
  'any로 다 때우는 사람',
  'null 체크 수호자',
  '옵셔널 체이닝 애호가',
  '정규식 울렁증',
  'CSS 센터 정렬 장인',
  'flexbox 전도사',
  '그리드냐 플렉스냐',
  'SQL 조인 지옥 탈출자',
  'N+1 쿼리 용의자',
  '콜백 지옥 생존자',
  'async await 전도사',
  '퇴근하고 싶은 시니어',
  '월요병 상습범',
  '커피로 버티는 중',
  '카페인 3년차',
  '새벽 코딩 중독자',
  '점심 메뉴 고민러',
  '스탠드업 지각생',
  '스프린트 생존자',
  '데일리 스크럼 침묵자',
  '회고 때만 솔직한 사람',
  '백로그 정리 포기자',
  '티켓 우선순위 협상가',
  '익스텐션 수집가',
  '터미널 테마 고민 중',
  '단축키 외우는 중',
  '탭 20개 띄운 사람',
  '북마크 500개 보유자',
  '깃헙 잔디만 초록',
  '포트폴리오 미완성자',
  '배포는 언제나 내일',
  'README만 완벽한 프로젝트',
  '구글링 장인',
  '복붙 개발자',
  'AI 페어프로그래밍 중',
  '운영서버 수호신',
  '장애 대응반',
  '온콜 당번',
  '핫픽스 전문가',
  '금요일 배포 반대파',
  '테스트 커버리지 0%',
  '유닛테스트 거부자',
  'QA한테 혼나는 중',
  '인덱스 안 건 사람',
  '마이그레이션 공포증',
  '백업 안 한 사람',
  '경고 2000개 보유자',
  '빌드 성공 기원자',
  '타입 에러와의 전쟁',
  '전역변수 애용자',
  '매직넘버 애호가',
  '변수명 고민 3시간째',
  '함수명 짓기 장인',
  '들여쓰기 전쟁',
  '세미콜론 없는 세계관',
  '괄호 짝 맞추기',
  '무한루프 생존자',
  '메모리 누수 용의자',
  '타입스크립트 전향자',
  '자바스크립트 순수파',
  '프레임워크 갈아타기',
  '버전 충돌 공포증',
  '패키지 버전 전쟁',
  'node_modules 공포',
  '빌드 시간과의 사투',
  '환경변수 분실자',
];

export const COMMIT_TYPES = ['feat', 'fix', 'chore', 'refactor', 'docs', 'test', 'hotfix', 'revert', 'wip'];

export const BOT_COMMITS = [
  'fix: 진짜 마지막 수정',
  'fix: 진짜진짜 마지막 수정',
  'feat: 일단 돌아감',
  'chore: 주석 지움 (이유는 묻지 마세요)',
  'revert: 어제의 나',
  'fix: typo',
  'wip',
  'refactor: 아무도 모르게 고침',
  'hotfix: 금요일 오후 6시',
  'docs: README에 TODO 추가',
  'test: 테스트는 다음 스프린트에',
  'feat: 버튼 색 바꿈 (PM 요청 3차)',
  'fix: 내 컴퓨터에선 됐는데',
  'chore: console.log 237개 삭제',
  'feat: 다크모드 추가 (필수)',
  'fix: 왜 되는지 모르겠지만 됨',
  'style: 탭을 스페이스로 (전쟁 선포)',
  'perf: 0.001초 빨라짐',
  'fix: 시간대 버그 (또)',
  'feat: AI 붙임',
];

export const DUCK_LINES = [
  '꽥. 그 변수, 진짜 그 값 맞아?',
  '꽥. 로그는 찍어봤어?',
  '꽥. 캐시 지워봤어?',
  '꽥. 껐다 켜봤어?',
  '꽥. 에러 메시지 끝까지 읽었어?',
  '꽥. 어제는 됐다며?',
  '꽥. 그거 오타 아니야?',
  '꽥. 일단 커밋하고 생각하자.',
  '꽥. 문서에 써 있을걸.',
  '꽥. 혹시 환경변수…?',
  '꽥. 타임존 문제야. 항상 타임존이야.',
  '꽥. 한 줄씩 나한테 설명해봐.',
];

export const RACK_LINES = [
  '🔒 prod 서버예요. 만지면 안 돼요.',
  '🔒 사장님이 개발자 출신이라 카페에 서버가 있어요.',
  '🔒 LED가 초록색이면 평화로운 거예요.',
  '🔒 여기 있는 건 레거시 서버예요. 아무도 구조를 몰라요.',
];

export const COFFEE_LINES = [
  '☕ 카페인 +1. 코드 변환 효율이 올라갑니다.',
  '☕ 아메리카노 = 코드 1,000줄',
  '☕ 커피를 코드로 바꾸는 중…',
  '☕ 오늘도 수혈 완료',
];

// ── 방 ───────────────────────────────────────────

export interface RoomTag {
  id: string;
  label: string;
}

/** 방에 붙일 수 있는 주제 태그 (DB 체크 조건과 같아야 함: supabase/schema.sql) */
export const ROOM_TAGS: RoomTag[] = [
  { id: 'free', label: '자유' },
  { id: 'frontend', label: '프론트엔드' },
  { id: 'backend', label: '백엔드' },
  { id: 'mobile', label: '앱' },
  { id: 'ai', label: 'AI·데이터' },
  { id: 'algo', label: '알고리즘' },
  { id: 'job', label: '취준·이직' },
  { id: 'side', label: '사이드 프로젝트' },
  { id: 'study', label: '공부' },
];

export const tagLabel = (id: string) => ROOM_TAGS.find((t) => t.id === id)?.label ?? id;

export interface RoomInfo {
  slug: string;
  name: string;
  tags: string[];
  isPublic: boolean;
  /** 비밀번호를 맞힌 사람만 들어오는 방인지. 목록에는 보이되 🔒로 구분해요 */
  hasPassword?: boolean;
  /** 어느 장소인지 (PLACES의 id) */
  place: PlaceId;
  /** 방에 처음 들어온 사람이 듣는 배경 소리 (NOISES의 id). 각자 바꿀 수 있어요 */
  noise: NoiseId;
  builtin?: boolean;
  creator?: string;
  createdAt?: number;
}

// ── 배경 소리 ─────────────────────────────────────
// 맥 '배경 사운드'(설정 → 손쉬운 사용 → 오디오)를 참고했어요.
// 소음 세 가지는 noiseBeds.ts에서 합성하고, 자연·공간 소리는 Freesound의 CC0 녹음(public/sounds, 출처는 SOURCES.md)을 써요.
// id는 supabase/schema.sql의 rooms_noise_check와 같아야 해요.

export type NoiseId =
  | 'place'
  | 'off'
  | 'balanced'
  | 'bright'
  | 'dark'
  | 'fire'
  | 'fireplace'
  | 'rain'
  | 'ocean'
  | 'stream'
  | 'forest'
  | 'night'
  | 'cafe'
  | 'library'
  | 'typing'
  | 'clock';

/** 배경 소리 시트에서 묶어 보여주는 단위 */
export type NoiseGroup = 'basic' | 'nature' | 'space';

export interface NoiseMeta {
  id: NoiseId;
  emoji: string;
  name: string;
  group: NoiseGroup;
}

export const NOISE_GROUPS: { id: NoiseGroup; label: string }[] = [
  { id: 'basic', label: '기본 · 소음' },
  { id: 'nature', label: '자연' },
  { id: 'space', label: '공간 · 생활' },
];

export const NOISES: NoiseMeta[] = [
  { id: 'place', emoji: '🏠', name: '장소 소리', group: 'basic' },
  { id: 'off', emoji: '🔇', name: '없음', group: 'basic' },
  { id: 'balanced', emoji: '〰️', name: '균형 잡힌 소음', group: 'basic' },
  { id: 'bright', emoji: '✨', name: '밝은 소음', group: 'basic' },
  { id: 'dark', emoji: '🌑', name: '어두운 소음', group: 'basic' },
  { id: 'fire', emoji: '🔥', name: '장작·모닥불', group: 'nature' },
  { id: 'rain', emoji: '🌧️', name: '비', group: 'nature' },
  { id: 'ocean', emoji: '🌊', name: '바다', group: 'nature' },
  { id: 'stream', emoji: '🏞️', name: '시냇물', group: 'nature' },
  { id: 'forest', emoji: '🐦', name: '숲 새소리', group: 'nature' },
  { id: 'night', emoji: '🦗', name: '밤 풀벌레', group: 'nature' },
  { id: 'cafe', emoji: '☕', name: '카페 웅성임', group: 'space' },
  { id: 'library', emoji: '📚', name: '도서관', group: 'space' },
  { id: 'fireplace', emoji: '🪵', name: '벽난로', group: 'space' },
  { id: 'typing', emoji: '⌨️', name: '키보드 타자', group: 'space' },
  { id: 'clock', emoji: '🕰️', name: '시계 초침', group: 'space' },
];

/** 장소마다 원래 있던 소리(빗소리·웅성임·팬). 예전에 만든 방과 기본 방은 이걸 써요 */
export const DEFAULT_NOISE: NoiseId = 'place';

export const noiseMeta = (id?: string | null): NoiseMeta => NOISES.find((n) => n.id === id) ?? NOISES[0];
export const isNoiseId = (id: unknown): id is NoiseId => NOISES.some((n) => n.id === id);

/** 처음부터 있는 방들. DB에 없어도 늘 목록에 떠요 */
export const BUILTIN_ROOMS: RoomInfo[] = [
  { slug: 'pangyo', name: '판교 새벽 카페', tags: ['free'], isPublic: true, builtin: true, place: 'cafe', noise: DEFAULT_NOISE },
  { slug: 'frontend', name: '프론트엔드 방', tags: ['frontend'], isPublic: true, builtin: true, place: 'cafe', noise: DEFAULT_NOISE },
  { slug: 'backend', name: '백엔드 방', tags: ['backend'], isPublic: true, builtin: true, place: 'serverroom', noise: DEFAULT_NOISE },
  { slug: 'algo', name: '코테 준비방', tags: ['algo', 'job'], isPublic: true, builtin: true, place: 'studio', noise: DEFAULT_NOISE },
  { slug: 'side', name: '사이드 프로젝트 방', tags: ['side'], isPublic: true, builtin: true, place: 'hackathon', noise: DEFAULT_NOISE },
];

/** 방 목록·방 이름 옆에 🔒를 붙일지: 링크로만 들어오는 방이거나 비밀번호가 있는 방 */
export const isLockedRoom = (r: Pick<RoomInfo, 'isPublic' | 'hasPassword'>) => !r.isPublic || !!r.hasPassword;

/** 서로 다른 사람 몇 명이 신고하면 커밋을 모두에게서 숨기는지. supabase/schema.sql report_commit의 reports_to_hide와 같아야 해요 */
export const REPORTS_TO_HIDE = 2;

export const DEFAULT_ROOM = 'pangyo';
export const ROOM_SLUG_RE = /^[a-z0-9-]{3,32}$/;

export const builtinRoom = (slug: string) => BUILTIN_ROOMS.find((r) => r.slug === slug);

export function newRoomSlug(): string {
  const abc = 'abcdefghijkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 8; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

/**
 * 주소창에 남길 방 위치: 현재 경로 + ?room=<slug>. 기본 방은 쿼리 없이 경로만.
 * 서버가 /r/<slug>를 index.html로 연결해 주지 않는 곳(앱인토스 번들)에서도 새로고침하면 같은 방이 열려요.
 */
export function roomAddress(slug: string): string {
  // 웹에서 /r/<방>으로 들어온 경우 경로의 방이 ?room= 보다 먼저 읽히므로, 경로는 루트로 되돌림
  const base = location.pathname.replace(/^\/r\/[^/]+\/?$/, '/');
  return slug === DEFAULT_ROOM ? base : `${base}?room=${slug}`;
}

// ── 비밀번호 방 ───────────────────────────────────
// 비밀번호는 브라우저에서 열쇠로 바꿔 쓰고(net/roomKey.ts) 원문은 서버로 가지 않아요.
// 서버가 틀린 횟수를 세어 막지 않는 가벼운 잠금이라, 맞히기 어렵도록 짧은 건 받지 않아요.
export const ROOM_PASSWORD_MIN_LENGTH = 6;
export const ROOM_PASSWORD_MAX_LENGTH = 40;

/** 비밀번호에 문제가 있으면 이유를 돌려줘요 */
export function roomPasswordProblem(pw: string): string | null {
  if (pw.trim() === '') return '비밀번호를 적어주세요.';
  const length = [...pw].length;
  if (length < ROOM_PASSWORD_MIN_LENGTH) return `비밀번호는 ${ROOM_PASSWORD_MIN_LENGTH}글자 이상이어야 해요.`;
  if (length > ROOM_PASSWORD_MAX_LENGTH) return `비밀번호는 ${ROOM_PASSWORD_MAX_LENGTH}글자까지 쓸 수 있어요.`;
  return null;
}

// ── 장소 ─────────────────────────────────────────
// 3D 모델은 src/world/places/ 에 있고, 여기엔 화면 글자와 숫자만 있어요.
// id는 supabase/schema.sql의 rooms_place_check와 같아야 해요.

export type PlaceId = 'cafe' | 'serverroom' | 'studio' | 'hackathon';

export interface PlaceMeta {
  id: PlaceId;
  name: string;
  emoji: string;
  /** 입장 화면 맨 위 한 줄 */
  tagline: string;
  /** 방 만들기에서 보이는 설명 */
  desc: string;
  /** 한 호점 정원 */
  cap: number;
  /** 하단 액션바의 먹고 마시기 버튼 */
  use: { emoji: string; label: string; making: string; unit: string; lines: string[] };
  /** 배포 버튼: 확인 창 글자, 참았을 때(calm), 경보(alarm, {name}에 누른 사람), 복구(done) */
  deploy: { confirmTitle: string; confirmBody: string; yes: string; no: string; calm: string; alarm: string; done: string };
}

export const PLACES: PlaceMeta[] = [
  {
    id: 'cafe',
    name: '판교 새벽 카페',
    emoji: '☕',
    tagline: '판교 새벽 카페 · 24시간 영업',
    desc: '창밖에 판교의 등대. 긴 테이블과 창가 바',
    cap: 20,
    use: {
      emoji: '☕',
      label: '커피',
      making: '☕ 내리는 중…',
      unit: '잔째',
      lines: COFFEE_LINES,
    },
    deploy: {
      confirmTitle: '정말 배포하시겠어요?',
      confirmBody: '이 버튼은 언제 눌러도 금요일 배포예요. 방에 있는 모두에게 장애 경보가 울려요.',
      yes: '배포한다',
      no: '참는다',
      calm: '현명한 선택이에요. 배포는 월요일 오전에.',
      alarm: '🚨 [P1] prod 장애 발생 · {name}님이 배포 버튼을 눌렀어요',
      done: '✅ 롤백 완료. 오늘도 평화로운 판교예요.',
    },
  },
  {
    id: 'serverroom',
    name: '서버실',
    emoji: '🖥️',
    tagline: 'B2 서버실 · 출입 기록 남음',
    desc: '18°C, 팬 소리, 랙 사이 접이식 테이블',
    cap: 12,
    use: {
      emoji: '🥤',
      label: '음료',
      making: '🥤 자판기 덜컹…',
      unit: '캔째',
      lines: [
        '🥤 에너지 드링크 +1. 서버실은 음료 반입 금지인데…',
        '🥤 자판기가 동전을 먹었어요. 한 번 더 눌렀더니 나왔어요',
        '🥤 차가운 게 나왔어요. 여긴 다 차가워요',
      ],
    },
    deploy: {
      confirmTitle: 'EPO를 누르시겠어요?',
      confirmBody: '비상 전원 차단(EPO) 버튼이에요. 누르면 서버실 전원이 전부 내려가요. 방에 있는 모두에게 경보가 울려요.',
      yes: '누른다',
      no: '손 뗀다',
      calm: '손 뗐어요. 오늘도 서버실은 평화로워요.',
      alarm: '🚨 [P0] 서버실 전원 차단 · {name}님이 EPO를 눌렀어요',
      done: '✅ UPS가 버텼어요. 전원 복구 완료',
    },
  },
  {
    id: 'studio',
    name: '새벽 2시 원룸',
    emoji: '🛏️',
    tagline: '새벽 2시 원룸 · 층간소음 주의',
    desc: '모니터 불빛만 켜진 작은 방. 침대, 컵라면, 고양이',
    cap: 8,
    use: {
      emoji: '🍜',
      label: '컵라면',
      making: '🍜 물 붓고 3분…',
      unit: '개째',
      lines: [
        '🍜 컵라면 완성. 국물은 키보드에서 멀리',
        '🍜 새벽 2시 컵라면은 0칼로리래요',
        '🍜 면이 불었어요. 코드 리뷰가 길어서',
      ],
    },
    deploy: {
      confirmTitle: '집에서 배포하시겠어요?',
      confirmBody: 'VPN 연결이 안 된 것 같은데요… 새벽 2시예요. 방에 있는 모두에게 경보가 울려요.',
      yes: '배포한다',
      no: '내일 할래',
      calm: '내일 출근해서 하기로 해요. 일단 자요.',
      alarm: '🚨 [P1] {name}님이 새벽 2시에 집에서 prod 배포함',
      done: '✅ 일단 롤백 완료. 출근하면 혼날 예정',
    },
  },
  {
    id: 'hackathon',
    name: '해커톤장',
    emoji: '🏆',
    tagline: 'HACK THE NIGHT · 데모까지 얼마 안 남음',
    desc: '팀 테이블 4개, 피자 탑, 카운트다운 전광판',
    cap: 20,
    use: {
      emoji: '🍕',
      label: '피자',
      making: '🍕 식은 피자 고르는 중…',
      unit: '조각째',
      lines: [
        '🍕 피자 한 조각. 이미 식었어요',
        '🍕 마지막 한 조각은 아무도 안 먹어요',
        '🍕 페퍼로니 하나 먹고 버그 하나 고침',
      ],
    },
    deploy: {
      confirmTitle: '최종 제출하시겠어요?',
      confirmBody: '데모가 아직 안 되는 것 같은데요. 방에 있는 모두에게 경보가 울려요.',
      yes: '제출한다',
      no: '조금만 더',
      calm: '조금만 더 다듬어요. 아직 시간 있어요.',
      alarm: '🚨 제출 서버 다운 · {name}님이 마감 3초 전에 제출했어요',
      done: '✅ 운영진: 마감을 30분 연장합니다',
    },
  },
];

export const placeMeta = (id?: string | null): PlaceMeta => PLACES.find((p) => p.id === id) ?? PLACES[0];
export const isPlaceId = (id: unknown): id is PlaceId => PLACES.some((p) => p.id === id);
