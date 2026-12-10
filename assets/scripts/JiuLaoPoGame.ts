import {
  _decorator, AudioClip, AudioSource, BoxCollider2D, Button, Color, Component, EventTouch, instantiate, Label,
  Node, PhysicsSystem2D, Prefab, setDisplayStats, Size, Sprite, sp, sys, UITransform, Vec2, Vec3,
} from 'cc';
import { AdPlacement, MockRewardedAd, adRewardText } from './AdService';
import { BoardRect, LEVELS, LevelDefinition, boardLayout, levelAt } from './LevelConfig';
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
  levelIndex = 0;
  unlockedLevel = 0;
  private baseRect: BoardRect = { x: 56, y: 256, width: 640, height: 704 };
  private hasCleared = false;
  private levelSelect: Node | null = null;
  coins = 0;
  private revived = false;
  private doubled = false;
  private extraTimeUsed = false;
  private hintUsed = false;
  private reviveButton: Node | null = null;
  private doubleButton: Node | null = null;
  private extraTimeButton: Node | null = null;
  private hintButton: Node | null = null;
  private levelLabel: Label | null = null;
  private adUi: Node | null = null;
  private ad: MockRewardedAd | null = null;
  private adDesc: Label | null = null;
  private adClaimButton: Button | null = null;
  private adClaimLabel: Label | null = null;
  private adClaimBasePos: Vec3 | null = null;
  private adRejectAt = -10;
  private adShake = 0;
  private hintCells: Cell[] | null = null;
  private hintElapsed = 0;
  private adPulse = 0;
  private screwBaseScale = 1;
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

  private static readonly SAVE_KEY = 'jiulaopo.unlockedLevel.v1';
  private static readonly COINS_KEY = 'jiulaopo.coins.v1';

  onLoad(): void {
    setDisplayStats(false);
    this.baseRect = {
      x: this.gridX,
      y: this.gridY,
      width: this.colCount * this.gridSize,
      height: this.rowCount * this.gridSize,
    };
    this.loadProgress();
    this.levelIndex = this.unlockedLevel;
    const physics = PhysicsSystem2D.instance;
    physics.gravity = new Vec2(0, -320);
    physics.fixedTimeStep = 1 / 60;
    physics.velocityIterations = physics.positionIterations = 10;
    this.primary.node.on(Button.EventType.CLICK, this.onPrimary, this);
    this.secondary.node.on(Button.EventType.CLICK, this.onSecondary, this);
    this.mute.node.on(Button.EventType.CLICK, this.toggleMute, this);
    this.pauseButton.node.on(Button.EventType.CLICK, this.pause, this);
    this.boardLayer.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.boardLayer.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
    this.boardLayer.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
    this.boardLayer.on(Node.EventType.TOUCH_CANCEL, this.cancelDrag, this);
    this.buildLevelSelect();
    this.buildAdButtons();
    this.buildAdUi();
    this.buildHintButton();
    this.buildLevelLabel();
    this.showMenu();
  }

  // Menu-only level list (built from the existing secondary button so the
  // scene file stays untouched): testers can enter any level directly.
  private buildLevelSelect(): void {
    const select = new Node('LevelSelect');
    select.addComponent(UITransform).setContentSize(720, 1550);
    this.overlay.addChild(select);
    const heading = instantiate(this.description.node);
    heading.setPosition(0, -282);
    heading.getComponent(UITransform)!.setContentSize(500, 44);
    heading.getComponent(Label)!.string = '选择关卡';
    select.addChild(heading);
    LEVELS.forEach((level, index) => {
      const button = instantiate(this.secondary.node);
      const col = index % 2;
      const row = Math.floor(index / 2);
      button.setPosition(col === 0 ? -140 : 140, -352 - row * 80);
      button.getComponent(UITransform)!.setContentSize(262, 64);
      const label = button.getChildByName('Label')!.getComponent(Label)!;
      label.string = `第${index + 1}关 ${level.name}`;
      label.fontSize = 28;
      button.getChildByName('Label')!.getComponent(UITransform)!.setContentSize(262, 64);
      button.on(Button.EventType.CLICK, () => this.startRound(index), this);
      select.addChild(button);
    });
    this.levelSelect = select;
  }

  private resumePlay(): void {
    this.page = 'playing';
    this.overlay.active = false;
    this.pauseButton.interactable = true;
    this.character.paused = false;
    PhysicsSystem2D.instance.enable = true;
    if (!this.muted) this.music.play();
  }

  private onPrimary(): void {
    if (this.page === 'paused') {
      this.resumePlay();
    } else if (this.page === 'won') {
      this.startRound(Math.min(this.levelIndex + 1, LEVELS.length - 1));
    } else {
      this.startRound();
    }
  }

  private onSecondary(): void {
    if (this.page === 'menu') this.startRound(0);
    else this.showMenu();
  }

  private loadProgress(): void {
    try {
      const raw = sys.localStorage?.getItem(JiuLaoPoGame.SAVE_KEY);
      const parsed = raw === null || raw === undefined ? 0 : parseInt(raw, 10);
      this.unlockedLevel = Number.isFinite(parsed)
        ? Math.max(0, Math.min(LEVELS.length - 1, parsed)) : 0;
    } catch {
      this.unlockedLevel = 0;
    }
    try {
      const raw = sys.localStorage?.getItem(JiuLaoPoGame.COINS_KEY);
      const parsed = raw === null || raw === undefined ? 0 : parseInt(raw, 10);
      this.coins = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      this.coins = 0;
    }
  }

  private saveCoins(): void {
    try {
      sys.localStorage?.setItem(JiuLaoPoGame.COINS_KEY, String(this.coins));
    } catch {
      // Storage unavailable; balance stays in memory for this session.
    }
  }

  private saveProgress(): void {
    try {
      sys.localStorage?.setItem(JiuLaoPoGame.SAVE_KEY, String(this.unlockedLevel));
    } catch {
      // Storage unavailable (e.g. private browsing); progress stays in memory.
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
    this.hasCleared = false;
    this.revived = this.doubled = this.extraTimeUsed = this.hintUsed = false;
    this.clearHint();
    this.remaining = this.timeLimit;
    this.renderScore();
  }

  private remove(node: Node): void {
    if (!node.isValid) return;
    node.active = false;
    node.destroy();
  }

  private startRound(index?: number): void {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(index ?? this.levelIndex)));
    const level = levelAt(this.levelIndex);
    const layout = boardLayout(level, this.baseRect);
    this.rowCount = level.rows;
    this.colCount = level.columns;
    this.gridSize = layout.cellSize;
    this.gridX = layout.originX;
    this.gridY = layout.originY;
    this.total = level.total;
    this.goal = level.goal;
    this.timeLimit = level.timeLimit;
    this.reward = level.reward;
    this.refreshLevelLabel();
    this.clearRound();
    this.board = new RescueBoard(level.rows, level.columns, Math.random, level.colors);
    const screwScale = this.gridSize / 64;
    this.screwBaseScale = screwScale;
    for (let row = 0; row < this.rowCount; row++) {
      this.pieces[row] = [];
      this.supports[row] = [];
      for (let col = 0; col < this.colCount; col++) {
        const cell = { row, col };
        const screw = instantiate(this.screw);
        const support = instantiate(this.support);
        screw.setPosition(this.position(cell));
        screw.setScale(screwScale, screwScale, 1);
        support.setPosition(this.position(cell));
        support.getComponent(BoxCollider2D)!.size = new Size(this.gridSize, this.gridSize);
        this.boardLayer.addChild(screw);
        this.chamber.addChild(support);
        const piece = screw.getComponent(ScrewCell)!;
        piece.setColor(this.board.value(cell));
        this.pieces[row][col] = piece;
        this.supports[row][col] = support;
      }
    }
    this.layoutMarkers(level);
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

  // Rewarded-ad entry points from level 2 on: revive on defeat, double the
  // coins on victory, +30s from the pause panel. Visibility is refreshed in
  // show(); each placement grants at most once per round.
  // Test-phase styling: ad entries are deliberately oversized, bright and
  // pulsing so testers cannot miss them. Revert to platform-style buttons
  // (with the platform ad badge) when real ads are wired up.
  private styleAdButton(button: Node, text: string, fontSize: number): void {
    const labelNode = button.getChildByName('Label')!;
    const label = labelNode.getComponent(Label)!;
    label.string = text;
    label.fontSize = fontSize;
    label.color = new Color(255, 255, 255, 255);
    label.enableOutline = true;
    label.outlineColor = new Color(120, 0, 25, 255);
    label.outlineWidth = 4;
    button.getComponent(Sprite)!.color = new Color(255, 45, 95, 255);
  }

  private makeAdButton(source: Node, text: string, placement: AdPlacement, parent: Node): Node {
    const button = instantiate(source);
    button.setPosition(0, -302);
    button.getComponent(UITransform)!.setContentSize(480, 88);
    button.getChildByName('Label')!.getComponent(UITransform)!.setContentSize(480, 88);
    this.styleAdButton(button, text, 30);
    button.on(Button.EventType.CLICK, () => this.showAd(placement), this);
    parent.addChild(button);
    return button;
  }

  private buildAdButtons(): void {
    const box = new Node('AdButtons');
    box.addComponent(UITransform).setContentSize(720, 1550);
    this.overlay.addChild(box);
    this.reviveButton = this.makeAdButton(this.primary.node, '【广告】看广告复活 +30秒', 'revive', box);
    this.doubleButton = this.makeAdButton(this.primary.node, '【广告】看广告翻倍', 'doubleReward', box);
    this.extraTimeButton = this.makeAdButton(this.secondary.node, '【广告】看广告 +30秒', 'extraTime', box);
    this.refreshAdButtons();
  }

  private refreshAdButtons(): void {
    const ads = this.levelIndex >= 1;
    if (this.reviveButton) this.reviveButton.active = this.page === 'lost' && ads && !this.revived;
    if (this.doubleButton) {
      // Coin doubling hidden for now (wallet not exposed in this build).
      this.doubleButton.active = false;
      this.doubleButton.getChildByName('Label')!.getComponent(Label)!.string =
        `【广告】看广告翻倍 +${this.reward}金币`;
    }
    if (this.extraTimeButton) {
      this.extraTimeButton.active = this.page === 'paused' && ads && !this.extraTimeUsed;
    }
  }

  // In-game hint entry from level 2 on. In the test build it stays visible
  // for the whole round (not just the final seconds) so testers find it.
  private buildHintButton(): void {
    const hud = this.node.getChildByName('HUD');
    if (!hud) return;
    const button = instantiate(this.mute.node);
    button.setPosition(588, 1306);
    button.getComponent(UITransform)!.setContentSize(232, 68);
    button.getChildByName('Label')!.getComponent(UITransform)!.setContentSize(232, 68);
    this.styleAdButton(button, '【广告】看广告提示', 24);
    button.on(Button.EventType.CLICK, () => this.showAd('hint'), this);
    button.active = false;
    hud.addChild(button);
    this.hintButton = button;
  }

  // Fake rewarded-video player: a cloned panel asking the player to wait
  // for the reward, mirroring tt/wx rewarded ads (full watch required).
  private buildAdUi(): void {
    const panel = this.overlay.getChildByName('Panel');
    const dim = this.overlay.getChildByName('Dim');
    if (!panel || !dim) return;
    const ui = new Node('MockAd');
    ui.addComponent(UITransform).setContentSize(720, 1550);
    this.node.addChild(ui);
    const dimClone = instantiate(dim);
    dimClone.setPosition(360, 775);
    ui.addChild(dimClone);
    const adPanel = instantiate(panel);
    adPanel.setPosition(360, 775);
    ui.addChild(adPanel);
    adPanel.getChildByName('Sound')!.active = false;
    adPanel.getChildByName('Title')!.getComponent(Label)!.string = '模拟广告';
    this.adDesc = adPanel.getChildByName('Description')!.getComponent(Label)!;
    const primary = adPanel.getChildByName('Primary')!;
    this.adClaimLabel = primary.getChildByName('Label')!.getComponent(Label)!;
    this.adClaimLabel.string = '领取奖励（还差3秒）';
    this.adClaimButton = primary.getComponent(Button)!;
    this.adClaimBasePos = primary.position.clone();
    primary.on(Button.EventType.CLICK, () => this.claimAd(), this);
    const secondary = adPanel.getChildByName('Secondary')!;
    secondary.getChildByName('Label')!.getComponent(Label)!.string = '放弃奖励';
    secondary.on(Button.EventType.CLICK, () => this.cancelAd(), this);
    ui.active = false;
    this.adUi = ui;
  }

  private showAd(placement: AdPlacement): void {
    if (this.ad || !this.adUi) return;
    this.ad = new MockRewardedAd(placement, 3);
    this.adRejectAt = -10;
    this.adShake = 0;
    this.adUi.active = true;
    this.overlay.active = false;
    if (this.adClaimButton && this.adClaimBasePos) {
      this.adClaimButton.node.setPosition(this.adClaimBasePos);
      this.adClaimButton.node.setScale(1, 1, 1);
    }
    if (this.adDesc) {
      this.adDesc.string = `${adRewardText(placement, this.reward)}\n观看完整视频后领取`;
    }
    PhysicsSystem2D.instance.enable = false;
    this.music.pause();
  }

  private claimAd(): void {
    if (!this.ad) return;
    if (this.ad.claim()) {
      this.endAd(true);
    } else {
      // Clickable but grants nothing until the video finishes: shake the
      // button and warn, instead of a dead-looking disabled button.
      this.adRejectAt = this.ad.elapsed;
      this.adShake = 0.6;
    }
  }

  private cancelAd(): void {
    this.ad?.closeEarly();
    this.endAd(false);
  }

  private endAd(rewarded: boolean): void {
    const placement = this.ad?.placement;
    this.ad = null;
    if (this.adUi) this.adUi.active = false;
    if (rewarded && placement) this.grantAdReward(placement);
    this.overlay.active = this.page !== 'playing';
    if (this.page === 'playing') {
      PhysicsSystem2D.instance.enable = true;
      if (placement === 'hint' && !this.muted) this.music.play();
    }
    this.refreshAdButtons();
  }

  private grantAdReward(placement: AdPlacement): void {
    switch (placement) {
      case 'revive':
        this.revived = true;
        this.timeLimit += 30;
        this.remaining += 30;
        this.resumePlay();
        break;
      case 'extraTime':
        this.extraTimeUsed = true;
        this.timeLimit += 30;
        this.remaining += 30;
        this.resumePlay();
        break;
      case 'doubleReward':
        this.doubled = true;
        this.coins += this.reward;
        this.saveCoins();
        this.description.string = `第${this.levelIndex + 1}关完成！石头数量 ${this.dropped} / ${this.goal}\n奖励 ${this.reward * 2} 金币 · 余额 ${this.coins}`;
        break;
      case 'hint':
        this.hintUsed = true;
        this.showHint();
        break;
    }
  }

  private showHint(): void {
    const move = this.board?.hintMove();
    if (!move) return;
    this.hintCells = [move.from, move.to];
    this.hintElapsed = 0;
  }

  private clearHint(): void {
    if (this.hintCells) {
      for (const cell of this.hintCells) {
        const piece = this.pieces[cell.row]?.[cell.col];
        if (piece?.node.isValid) {
          piece.node.setScale(this.screwBaseScale, this.screwBaseScale, 1);
        }
      }
    }
    this.hintCells = null;
    this.hintElapsed = 0;
  }

  private pulseAdButtons(dt: number): void {
    this.adPulse += dt;
    const scale = 1 + 0.06 * Math.sin(this.adPulse * 6);
    for (const button of [this.reviveButton, this.doubleButton, this.extraTimeButton, this.hintButton]) {
      if (button?.active) button.setScale(scale, scale, 1);
    }
  }

  private tickHint(dt: number): void {
    if (!this.hintCells) return;
    this.hintElapsed += dt;
    if (this.hintElapsed > 3) {
      this.clearHint();
      return;
    }
    const scale = this.screwBaseScale * (1 + 0.18 * Math.sin(this.hintElapsed * 10));
    for (const cell of this.hintCells) {
      const piece = this.pieces[cell.row]?.[cell.col];
      if (piece?.node.isValid) piece.node.setScale(scale, scale, 1);
    }
  }

  // Current-level caption at the top centre of the HUD (cloned from the
  // stone counter label, so the scene file stays untouched).
  private buildLevelLabel(): void {
    const hud = this.node.getChildByName('HUD');
    if (!hud) return;
    const labelNode = instantiate(this.counter.node);
    labelNode.setPosition(360, 1508);
    labelNode.getComponent(UITransform)!.setContentSize(340, 50);
    const label = labelNode.getComponent(Label)!;
    label.fontSize = 30;
    label.enableOutline = true;
    label.outlineWidth = 3;
    hud.addChild(labelNode);
    this.levelLabel = label;
    this.refreshLevelLabel();
  }

  private refreshLevelLabel(): void {
    if (this.levelLabel) {
      this.levelLabel.string = `第${this.levelIndex + 1}关 · ${levelAt(this.levelIndex).name}`;
    }
  }

  // The scene carries row/column markers for the original 11x10 board;
  // move them onto the current grid and hide markers outside it. Row labels
  // run A (top) downwards in the scene, so a shorter board uses the last
  // N row markers to keep A at the top row.
  private layoutMarkers(level: LevelDefinition, originX = this.gridX, originY = this.gridY,
    cellSize = this.gridSize): void {
    const hud = this.node.getChildByName('HUD');
    if (!hud) return;
    for (let i = 0; i < 11; i++) {
      const marker = hud.getChildByName(`Row${i + 1}`);
      if (!marker) continue;
      const row = i - (11 - level.rows);
      marker.active = row >= 0 && row < level.rows;
      if (marker.active) marker.setPosition(originX - 27, originY + (row + 0.5) * cellSize);
    }
    for (let j = 0; j < 10; j++) {
      const marker = hud.getChildByName(`Column${j + 1}`);
      if (!marker) continue;
      marker.active = j < level.columns;
      marker.setPosition(originX + (j + 0.5) * cellSize, originY + level.rows * cellSize - 4);
    }
  }

  private showMenu(): void {
    PhysicsSystem2D.instance.enable = false;
    this.character.paused = true;
    this.music.stop();
    this.effects.stop();
    this.clearRound();
    this.help.active = false;
    this.levelIndex = this.unlockedLevel;
    const level = levelAt(this.levelIndex);
    const layout = boardLayout(level, this.baseRect);
    this.layoutMarkers(level, layout.originX, layout.originY, layout.cellSize);
    this.show('menu', '救小姨子',
      `第${this.levelIndex + 1}关 · ${level.name}\n${level.timeLimit} 秒内让 ${level.goal} 块石头落下`,
      `开始第${this.levelIndex + 1}关`, this.unlockedLevel > 0 ? '从第1关开始' : '');
  }

  private pause(): void {
    if (this.page !== 'playing') return;
    this.freeze();
    this.show('paused', `暂停 · 第${this.levelIndex + 1}关`, '', '继续', '返回');
  }

  private freeze(): void {
    this.cancelDrag();
    this.finishReturn();
    if (this.hintButton) this.hintButton.active = false;
    PhysicsSystem2D.instance.enable = false;
    this.character.paused = true;
    this.music.pause();
    this.effects.stop();
  }

  private settle(won: boolean): void {
    this.freeze();
    this.music.stop();
    this.play(won ? this.winSound : this.loseSound);
    if (won) {
      this.unlockedLevel = Math.max(this.unlockedLevel,
        Math.min(this.levelIndex + 1, LEVELS.length - 1));
      this.saveProgress();
    }
    const hasNext = this.levelIndex < LEVELS.length - 1;
    const count = '石头数量 ' + this.dropped + ' / ' + this.goal;
    this.show(won ? 'won' : 'lost', won ? '救援成功' : '时间到',
      won ? `第${this.levelIndex + 1}关完成！${count}\n奖励 ${this.reward} 金币`
        : count + '\n再试一次，优先打开落石通道',
      won ? (hasNext ? '下一关' : '再玩一次') : '再玩一次', '返回');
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
    // Direct level select hidden for now; progression via unlocks only.
    if (this.levelSelect) this.levelSelect.active = false;
    this.refreshAdButtons();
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
    this.clearHint();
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
    this.hasCleared = true;
    this.clearHint();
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
    if (this.ad) {
      const ready = this.ad.tick(dt);
      const remaining = Math.ceil(this.ad.duration - this.ad.elapsed);
      if (this.adClaimLabel) {
        this.adClaimLabel.string = ready ? '领取奖励' : `领取奖励（还差${remaining}秒）`;
      }
      const rejected = this.ad.elapsed - this.adRejectAt < 1;
      if (this.adDesc) {
        this.adDesc.string = `${adRewardText(this.ad.placement, this.reward)}\n`
          + (rejected ? '未观看完整视频，不能领取奖励'
            : ready ? '观看完成，点击领取奖励'
            : `奖励将在 ${remaining} 秒后发放`);
      }
      const claimNode = this.adClaimButton?.node;
      if (claimNode && this.adClaimBasePos) {
        if (this.adShake > 0) {
          this.adShake = Math.max(0, this.adShake - dt);
          const offset = Math.sin((0.6 - this.adShake) * 45) * this.adShake * 18;
          claimNode.setPosition(this.adClaimBasePos.x + offset, this.adClaimBasePos.y, this.adClaimBasePos.z);
          claimNode.setScale(1, 1, 1);
        } else if (ready) {
          claimNode.setPosition(this.adClaimBasePos);
          const scale = 1 + 0.07 * Math.sin((this.ad.elapsed - this.ad.duration) * 8);
          claimNode.setScale(scale, scale, 1);
        } else {
          claimNode.setPosition(this.adClaimBasePos);
          claimNode.setScale(1, 1, 1);
        }
      }
      return;
    }
    this.pulseAdButtons(dt);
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
    if (this.hintButton) {
      this.hintButton.active = this.levelIndex >= 1 && !this.hintUsed;
    }
    this.tickHint(dt);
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
    const lateStart = this.timeLimit - 10.1;
    const late = elapsed >= lateStart;
    const tutorial = this.levelIndex === 0 && !this.hasCleared && !late;
    const time = elapsed - (late ? lateStart : 1.4);
    const timedOpening = Math.max(0, Math.min(1, time / 0.2, (3.7 - time) / 0.2));
    const opening = tutorial ? 1 : timedOpening;
    this.help.active = opening > 0;
    if (this.help.active) {
      this.help.setScale(Math.max(opening, 0.1), 1, 1);
      this.helpText.string = late ? '我快不行了！ (>_<)'
        : tutorial ? '滑动连成三色！' : '救命啊！！ (>_<)';
      this.helpText.node.setPosition(late ? 50 : 0, 38.8);
      this.helpFrame.setPosition(late ? 50 : 0, 38);
    }
    if (previous < 1.7 && elapsed >= 1.7) this.play(this.helpSound);
    if (previous < this.timeLimit - 9.9 && elapsed >= this.timeLimit - 9.9) this.play(this.lateHelpSound);
  }

  private renderScore(): void {
    const seconds = Math.ceil(this.remaining);
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    this.timer.string = minutes + ':' + (seconds % 60).toString().padStart(2, '0');
    this.counter.string = '石头数量：' + this.dropped;
    this.progress.width = 475 * this.dropped / this.total;
  }

  onDestroy(): void {
    PhysicsSystem2D.instance.enable = false;
  }
}
