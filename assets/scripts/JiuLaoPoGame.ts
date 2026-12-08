import {
  _decorator, AudioClip, AudioSource, Button, Component, EventTouch, instantiate, Label,
  Node, PhysicsSystem2D, Prefab, sp, UITransform, Vec2, Vec3,
} from 'cc';
import { Cell, Move, randomInt, RescueBoard } from './RescueBoard';
import { ScrewCell } from './ScrewCell';

const { ccclass, property } = _decorator;
type Page = 'menu' | 'playing' | 'paused' | 'won' | 'lost';
type SwapPreview = { from: Cell; to?: Cell; shift: Vec2 };
type Drag = SwapPreview & { id: number; start: Vec3 };

@ccclass('JiuLaoPoGame')
export class JiuLaoPoGame extends Component {
  @property(Node) boardLayer: Node = null!;
  @property(Node) chamber: Node = null!;
  @property(Node) player: Node = null!;
  @property(Node) pusher: Node = null!;
  @property(Node) help: Node = null!;
  @property(Node) helpFrame: Node = null!;
  @property(Label) helpText: Label = null!;
  @property(sp.Skeleton) character: sp.Skeleton = null!;
  @property(Label) timer: Label = null!;
  @property(Label) counter: Label = null!;
  @property(UITransform) progress: UITransform = null!;
  @property(Prefab) screw: Prefab = null!;
  @property(Prefab) support: Prefab = null!;
  @property([Prefab]) rocks: Prefab[] = [];
  @property(AudioSource) music: AudioSource = null!;
  @property(AudioSource) effects: AudioSource = null!;
  @property(AudioClip) screwSound: AudioClip = null!;
  @property(AudioClip) helpSound: AudioClip = null!;
  @property(AudioClip) lateHelpSound: AudioClip = null!;
  @property(AudioClip) winSound: AudioClip = null!;
  @property(AudioClip) loseSound: AudioClip = null!;
  @property(Node) overlay: Node = null!;
  @property(Label) title: Label = null!;
  @property(Label) description: Label = null!;
  @property(Label) primaryText: Label = null!;
  @property(Label) secondaryText: Label = null!;
  @property(Label) muteText: Label = null!;
  @property(Button) primary: Button = null!;
  @property(Button) secondary: Button = null!;
  @property(Button) mute: Button = null!;
  @property(Button) pauseButton: Button = null!;
  @property rowCount = 11;
  @property colCount = 10;
  @property gridSize = 64;
  @property gridX = 56;
  @property gridY = 256;
  @property total = 200;
  @property goal = 160;
  @property timeLimit = 60;
  @property reward = 50;
  @property spawnY = 1500;
  @property spawnMinX = 50;
  @property spawnMaxX = 660;
  @property bottomY = 100;
  @property pusherStart = 10;
  @property pusherEnd = 490;
  @property pusherSpeed = 8;
  @property playerStart = 485;
  @property playerEnd = 149;
  @property playerSpeed = -6;

  page: Page = 'menu';
  board: RescueBoard | null = null;
  remaining = 0;
  dropped = 0;
  spawned = 0;
  rockNodes: Node[] = [];
  private pieces: ScrewCell[][] = [];
  private supports: Node[][] = [];
  private clearing: ScrewCell[] = [];
  private drag: Drag | null = null;
  private returning: (SwapPreview & { elapsed: number }) | null = null;
  private muted = false;

  onLoad(): void {
    const physics = PhysicsSystem2D.instance;
    physics.gravity = new Vec2(0, -320);
    physics.fixedTimeStep = 1 / 60;
    physics.velocityIterations = physics.positionIterations = 10;
    this.primary.node.on(Button.EventType.CLICK, this.onPrimary, this);
    this.secondary.node.on(Button.EventType.CLICK, this.showMenu, this);
    this.mute.node.on(Button.EventType.CLICK, this.toggleMute, this);
    this.pauseButton.node.on(Button.EventType.CLICK, this.pause, this);
    this.boardLayer.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.boardLayer.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.boardLayer.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.boardLayer.on(Node.EventType.TOUCH_CANCEL, this.cancelDrag, this);
    this.showMenu();
  }

  private onPrimary(): void {
    if (this.page === 'paused') {
      this.page = 'playing';
      this.overlay.active = false;
      this.pauseButton.interactable = true;
      this.character.paused = false;
      PhysicsSystem2D.instance.enable = true;
      if (!this.muted) this.music.play();
    } else {
      this.startRound();
    }
  }

  private clearRound(): void {
    this.cancelDrag();
    this.finishReturn();
    for (const rock of this.rockNodes) this.remove(rock);
    for (const row of this.supports) for (const support of row) this.remove(support);
    for (const child of [...this.boardLayer.children]) this.remove(child);
    this.rockNodes = [];
    this.supports = [];
    this.pieces = [];
    this.clearing = [];
    this.board = null;
    this.spawned = this.dropped = 0;
    this.remaining = this.timeLimit;
    this.renderScore();
  }

  private remove(node: Node): void {
    if (!node.isValid) return;
    node.active = false;
    node.destroy();
  }

  private startRound(): void {
    this.clearRound();
    this.board = new RescueBoard(this.rowCount, this.colCount, Math.random);
    for (let row = 0; row < this.rowCount; row++) {
      this.pieces[row] = [];
      this.supports[row] = [];
      for (let col = 0; col < this.colCount; col++) {
        const cell = { row, col };
        const screw = instantiate(this.screw);
        const support = instantiate(this.support);
        screw.setPosition(this.position(cell));
        support.setPosition(this.position(cell));
        this.boardLayer.addChild(screw);
        this.chamber.addChild(support);
        const piece = screw.getComponent(ScrewCell)!;
        piece.setColor(this.board.value(cell));
        this.pieces[row][col] = piece;
        this.supports[row][col] = support;
      }
    }
    this.pusher.setPosition(this.pusherStart, this.pusher.position.y);
    this.player.setPosition(this.playerStart, this.player.position.y);
    this.help.active = false;
    this.character.setSkin('a');
    this.character.setAnimation(0, 'push', true);
    this.character.paused = false;
    this.overlay.active = false;
    this.pauseButton.interactable = true;
    this.page = 'playing';
    PhysicsSystem2D.instance.enable = true;
    if (!this.muted) this.music.play();
  }

  private showMenu(): void {
    PhysicsSystem2D.instance.enable = false;
    this.character.paused = true;
    this.music.stop();
    this.effects.stop();
    this.clearRound();
    this.help.active = false;
    this.show('menu', '救老婆', '滑动相邻螺丝，连成三个同色\n60 秒内让 160 块石头落下', '开始', '');
  }

  private pause(): void {
    if (this.page !== 'playing') return;
    this.freeze();
    this.show('paused', '暂停', '', '继续', '返回');
  }

  private freeze(): void {
    this.cancelDrag();
    this.finishReturn();
    PhysicsSystem2D.instance.enable = false;
    this.character.paused = true;
    this.music.pause();
    this.effects.stop();
  }

  private settle(won: boolean): void {
    this.freeze();
    this.music.stop();
    this.play(won ? this.winSound : this.loseSound);
    const count = '石头数量 ' + this.dropped + ' / ' + this.goal;
    this.show(won ? 'won' : 'lost', won ? '救援成功' : '时间到',
      won ? count + '\n奖励 ' + this.reward + ' 金币' : count, '再玩一次', '返回');
  }

  private show(page: Page, title: string, text: string, primary: string, secondary: string): void {
    this.page = page;
    this.title.string = title;
    this.description.string = text;
    this.primaryText.string = primary;
    this.secondaryText.string = secondary;
    this.secondary.node.active = !!secondary;
    this.pauseButton.interactable = false;
    this.overlay.active = true;
  }

  private toggleMute(): void {
    this.muted = !this.muted;
    this.muteText.string = this.muted ? '声音 关' : '声音 开';
  }

  private play(clip: AudioClip, volume = 1): void {
    if (!this.muted) this.effects.playOneShot(clip, volume);
  }

  private position({ row, col }: Cell): Vec3 {
    return new Vec3(this.gridX + (col + 0.5) * this.gridSize, this.gridY + (row + 0.5) * this.gridSize, 0);
  }

  private place(cell: Cell, dx = 0, dy = 0): void {
    const position = this.position(cell);
    this.pieces[cell.row][cell.col].node.setPosition(position.x + dx, position.y + dy);
  }

  private gridTouch(event: EventTouch): Vec3 {
    const point = event.getUILocation();
    return this.boardLayer.getComponent(UITransform)!.convertToNodeSpaceAR(new Vec3(point.x, point.y));
  }

  private onTouchStart(event: EventTouch): void {
    if (this.page !== 'playing' || this.drag || !this.board) return;
    this.finishReturn();
    const start = this.gridTouch(event);
    const from = {
      row: Math.floor((start.y - this.gridY) / this.gridSize),
      col: Math.floor((start.x - this.gridX) / this.gridSize),
    };
    if (!this.board.value(from)) return;
    const id = event.getID();
    if (id === null) return;
    this.drag = { id, from, start, shift: new Vec2() };
    this.pieces[from.row][from.col].node.setSiblingIndex(this.boardLayer.children.length - 1);
  }

  private onTouchMove(event: EventTouch): void {
    const drag = this.drag;
    if (!drag || event.getID() !== drag.id || !this.board) return;
    const point = this.gridTouch(event);
    const dx = point.x - drag.start.x;
    const dy = point.y - drag.start.y;
    if (!drag.to) {
      const col = Math.abs(dx) > 10 ? Math.sign(dx) : 0;
      const row = !col && Math.abs(dy) > 10 ? Math.sign(dy) : 0;
      const to = { row: drag.from.row + row, col: drag.from.col + col };
      if ((!row && !col) || !this.board.value(to)) return;
      drag.to = to;
    }
    const limit = (change: number, direction: number) =>
      direction * Math.min(this.gridSize, Math.max(0, direction * change));
    drag.shift.set(limit(dx, drag.to.col - drag.from.col), limit(dy, drag.to.row - drag.from.row));
    this.place(drag.from, drag.shift.x, drag.shift.y);
    this.place(drag.to, -drag.shift.x, -drag.shift.y);
  }

  private onTouchEnd(event: EventTouch): void {
    const drag = this.drag;
    if (!drag || event.getID() !== drag.id) return;
    this.drag = null;
    const { from, to, shift } = drag;
    if (to) {
      const row = from.row + Math.floor(0.5 + shift.y / this.gridSize);
      const col = from.col + Math.floor(0.5 + shift.x / this.gridSize);
      if (row === to.row && col === to.col && this.exchange({ from, to })) return;
    }
    this.returning = { from, to, shift, elapsed: 0 };
  }

  private cancelDrag(event?: EventTouch): void {
    if (!this.drag || (event && this.drag.id !== event.getID())) return;
    this.resetPreview(this.drag);
    this.drag = null;
  }

  private resetPreview({ from, to }: SwapPreview): void {
    this.place(from);
    if (to) this.place(to);
  }

  private finishReturn(): void {
    if (!this.returning) return;
    this.resetPreview(this.returning);
    this.returning = null;
  }

  private exchange(move: Move): boolean {
    const cleared = this.board!.exchange(move);
    if (cleared.length === 0) return false;
    const { from, to } = move;
    const a = this.pieces[from.row][from.col];
    const b = this.pieces[to.row][to.col];
    this.pieces[from.row][from.col] = b;
    this.pieces[to.row][to.col] = a;
    this.place(from);
    this.place(to);
    for (const cell of cleared) {
      const piece = this.pieces[cell.row][cell.col];
      const support = this.supports[cell.row][cell.col];
      piece.node.setSiblingIndex(this.boardLayer.children.length - 1);
      piece.unscrew(() => this.remove(support), () => this.play(this.screwSound, 0.35));
      this.clearing.push(piece);
    }
    return true;
  }

  update(dt: number): void {
    if (this.page !== 'playing') return;
    const previous = this.timeLimit - this.remaining;
    this.remaining = Math.max(0, this.remaining - dt);
    if (this.remaining === 0) {
      this.renderScore();
      this.settle(false);
      return;
    }
    if (this.returning) {
      const { from, to, shift } = this.returning;
      this.returning.elapsed += dt;
      const fraction = Math.max(0, 1 - this.returning.elapsed / 0.1);
      this.place(from, shift.x * fraction, shift.y * fraction);
      if (to) this.place(to, -shift.x * fraction, -shift.y * fraction);
      if (fraction === 0) this.returning = null;
    }
    const elapsed = this.timeLimit - this.remaining;
    this.pusher.setPosition(Math.min(this.pusherEnd, this.pusherStart + elapsed * this.pusherSpeed), this.pusher.position.y);
    this.player.setPosition(Math.max(this.playerEnd, this.playerStart + elapsed * this.playerSpeed), this.player.position.y);
    this.updateHelp(previous, elapsed);
    this.clearing = this.clearing.filter(piece => piece.isValid);
    for (const piece of this.clearing) piece.tick(dt);
    for (let i = 0; i < this.rocks.length && this.spawned < this.total; i++, this.spawned++) {
      const rock = instantiate(this.rocks[i]);
      rock.setPosition(randomInt(Math.random, this.spawnMinX, this.spawnMaxX), this.spawnY);
      this.chamber.addChild(rock);
      this.rockNodes.push(rock);
    }
    for (let index = this.rockNodes.length - 1; index >= 0; index--) {
      const rock = this.rockNodes[index];
      if (rock.position.y < this.bottomY) {
        this.remove(rock);
        this.rockNodes.splice(index, 1);
        this.dropped++;
      }
    }
    this.renderScore();
    if (this.dropped >= this.goal) this.settle(true);
  }

  private updateHelp(previous: number, elapsed: number): void {
    const late = elapsed >= 49.9;
    const time = elapsed - (late ? 49.9 : 1.4);
    const opening = Math.max(0, Math.min(1, time / 0.2, (3.7 - time) / 0.2));
    this.help.active = opening > 0;
    if (this.help.active) {
      this.help.setScale(Math.max(opening, 0.1), 1, 1);
      this.helpText.string = late ? '我快不行了！ (>_<)' : '救命啊！！ (>_<)';
      this.helpText.node.setPosition(late ? 50 : 0, 38.8);
      this.helpFrame.setPosition(late ? 50 : 0, 38);
    }
    if (previous < 1.7 && elapsed >= 1.7) this.play(this.helpSound);
    if (previous < 50.1 && elapsed >= 50.1) this.play(this.lateHelpSound);
  }

  private renderScore(): void {
    const seconds = Math.ceil(this.remaining);
    this.timer.string = seconds === 60 ? '01:00' : '00:' + seconds.toString().padStart(2, '0');
    this.counter.string = '石头数量：' + this.dropped;
    this.progress.width = 475 * this.dropped / this.total;
  }

  onDestroy(): void {
    PhysicsSystem2D.instance.enable = false;
  }
}
