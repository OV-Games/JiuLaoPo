import { _decorator, Component, Node, Sprite, SpriteFrame } from 'cc';

const { ccclass, property } = _decorator;
const SOUND_AT = 1 / 14;
export const COLLIDER_RELEASE_AT = 9 / 14;
const SCREW_OFF_AT = 6 / 14;
const FINISH_AT = 15 / 14;

@ccclass('ScrewCell')
export class ScrewCell extends Component {
  @property(Sprite) jewel: Sprite = null!;
  @property(Sprite) stick: Sprite = null!;
  @property(Node) box: Node = null!;
  @property([SpriteFrame]) jewels: SpriteFrame[] = [];
  @property([SpriteFrame]) sticks: SpriteFrame[] = [];

  private elapsed = 0;
  private onRelease: (() => void) | null = null;
  private onSound: (() => void) | null = null;

  setColor(color: number): void {
    if (!color) {
      this.jewel.node.active = this.stick.node.active = false;
      return;
    }
    const index = color === 4 ? 2 : color - 1;
    this.jewel.spriteFrame = this.jewels[index];
    this.stick.spriteFrame = this.sticks[index];
  }

  unscrew(onRelease: () => void, onSound: () => void): void {
    this.onRelease = onRelease;
    this.onSound = onSound;
  }

  tick(dt: number): void {
    const previous = this.elapsed;
    this.elapsed += dt;
    const screw = Math.min(1, this.elapsed / SCREW_OFF_AT);
    this.jewel.node.setPosition(0, 40 * screw);
    this.jewel.node.angle = 360 * screw;
    this.jewel.node.active = this.stick.node.active = screw < 1;
    const drop = Math.max(0, (this.elapsed - SCREW_OFF_AT) / (FINISH_AT - SCREW_OFF_AT));
    this.box.setPosition(0, -400 * drop ** 3);
    if (previous < SOUND_AT && this.elapsed >= SOUND_AT) this.onSound?.();
    if (previous < COLLIDER_RELEASE_AT && this.elapsed >= COLLIDER_RELEASE_AT) this.onRelease?.();
    if (this.elapsed >= FINISH_AT) this.node.destroy();
  }
}
