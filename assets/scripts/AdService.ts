export type AdPlacement = 'revive' | 'doubleReward' | 'extraTime' | 'hint';

/**
 * Mock rewarded-video ad used until real platform ads are wired up
 * (tt.createRewardedVideoAd / wx.createRewardedVideoAd). It mirrors the
 * platform contract: the reward is only granted after the video is watched
 * to the end; closing early grants nothing. Swap this class for the real
 * SDK calls without touching the placement logic in JiuLaoPoGame.
 */
export class MockRewardedAd {
  elapsed = 0;

  constructor(
    readonly placement: AdPlacement,
    readonly duration = 3,
  ) {}

  get ready(): boolean {
    return this.elapsed >= this.duration;
  }

  /** Returns true once the video has been watched in full. */
  tick(dt: number): boolean {
    this.elapsed = Math.min(this.duration, this.elapsed + dt);
    return this.ready;
  }

  /** Grant the reward: only if the whole video was watched. */
  claim(): boolean {
    return this.ready;
  }

  /** Closing before the end never grants the reward. */
  closeEarly(): boolean {
    return false;
  }
}

export function adRewardText(placement: AdPlacement, amount: number): string {
  switch (placement) {
    case 'revive': return '复活继续 +30秒';
    case 'extraTime': return '+30秒';
    case 'doubleReward': return `金币翻倍 +${amount}`;
    case 'hint': return '获得一步提示';
  }
}
