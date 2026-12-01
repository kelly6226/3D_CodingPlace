// 타이머 화면: 폰을 세워 두고(또는 모니터 한쪽에 띄워 두고) 공부할 때 보는 화면.
// 정각 모각코 남은 시간을 크게, 지금 같이 있는 사람 수와 오늘 쌓은 시간을 작게 보여줘요.
// 화면 꺼짐 막기와 3D 멈추기는 여는 쪽(main.ts)이 해요. 이 파일은 그리기와 닫기만 맡아요.
import { FIRST_GOAL_MINUTES } from '../config';
import { h } from './dom';
import { hourLabel } from './together';
import { clockText, type SessionState } from '../together/session';

export interface TimerView {
  session: SessionState;
  /** 나까지 포함해 지금 이 방에 있는 사람 수 */
  peopleHere: number;
  /** 오늘 쌓은 시간(ms) */
  studyTodayMs: number;
  /** 첫 목표(FIRST_GOAL_MINUTES)까지 남은 시간(ms). 처음 온 사람이 아니면 null */
  firstGoalLeftMs: number | null;
}

/** 오늘 쌓은 시간: '1시간 5분', '12분', 1분 전엔 '방금 시작' */
function todayText(ms: number): string {
  const min = Math.floor(ms / 60e3);
  if (min < 1) return '방금 시작';
  if (min < 60) return `${min}분`;
  return min % 60 === 0 ? `${Math.floor(min / 60)}시간` : `${Math.floor(min / 60)}시간 ${min % 60}분`;
}

export class TimerScreen {
  private dialog: HTMLDialogElement | null = null;
  private phase!: HTMLElement;
  private clock!: HTMLElement;
  private next!: HTMLElement;
  private people!: HTMLElement;
  private today!: HTMLElement;
  private goal!: HTMLElement;
  private awakeNote!: HTMLElement;

  /** onClose: 사용자가 닫았을 때 (방으로 돌아가기 버튼, Esc) */
  constructor(private onClose: () => void) {}

  get isOpen(): boolean {
    return this.dialog !== null;
  }

  open(view: TimerView) {
    if (this.dialog) return;
    this.phase = h('p', { class: 'ts-phase' });
    this.clock = h('p', { class: 'ts-clock', 'aria-live': 'off' });
    this.next = h('p', { class: 'ts-next' });
    this.people = h('p', { class: 'ts-people' });
    this.today = h('p', { class: 'ts-today' });
    this.goal = h('p', { class: 'ts-goal', hidden: true });
    this.awakeNote = h('p', { class: 'ts-awake-note', hidden: true }, '이 기기에선 화면 꺼짐을 막을 수 없어요. 화면이 꺼지면 시간이 쌓이지 않을 수 있어요.');
    const back = h('button', { type: 'button', class: 'ts-back', onclick: () => this.close() }, '방으로 돌아가기');
    const dialog = h(
      'dialog',
      { class: 'timer-screen', 'aria-label': '타이머 화면' },
      h('div', { class: 'ts-main' }, this.phase, this.clock, this.next),
      h('div', { class: 'ts-side' }, this.people, this.today, this.goal),
      this.awakeNote,
      back,
    );
    // Esc는 dialog가 'cancel'로 알려줘요. 기본 동작(바로 닫기) 대신 같은 닫기 흐름을 타요
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      this.close();
    });
    document.body.append(dialog);
    dialog.showModal();
    back.focus();
    this.dialog = dialog;
    this.paint(view);
  }

  /** 1초마다, 사람 수나 오늘 시간이 바뀔 때마다 */
  paint(view: TimerView) {
    if (!this.dialog) return;
    const now = Date.now();
    const { session } = view;
    const focusing = session.phase === 'focus';
    this.dialog.classList.toggle('break', !focusing);
    this.phase.textContent = focusing ? '같이 집중하는 중' : '쉬는 시간';
    this.clock.textContent = clockText(session.endsAt - now);
    this.next.textContent = focusing ? `${hourLabel(session.hour)} 정각 모각코` : `${hourLabel((session.hour + 1) % 24)} 정각에 다시 시작해요`;
    this.people.textContent = view.peopleHere > 1 ? `지금 ${view.peopleHere}명이 같이 있어요` : '지금은 혼자예요. 누가 들어오면 알려드려요';
    this.today.textContent = `오늘 ${todayText(view.studyTodayMs)}`;
    this.goal.hidden = view.firstGoalLeftMs === null;
    if (view.firstGoalLeftMs !== null) this.goal.textContent = `첫 ${FIRST_GOAL_MINUTES}분까지 ${clockText(view.firstGoalLeftMs)}`;
  }

  /** 화면 꺼짐을 막지 못했으면 안내를 보여줘요 */
  setScreenKeptOn(kept: boolean) {
    if (this.awakeNote) this.awakeNote.hidden = kept;
  }

  close() {
    if (!this.dialog) return;
    this.dialog.close();
    this.dialog.remove();
    this.dialog = null;
    this.onClose();
  }
}
