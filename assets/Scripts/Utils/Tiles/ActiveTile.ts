import Tile from "./Tile";
import {
  delayDestroyTime,
  destroyRadiusBooster,
  scaleOnTouchAnimationTime,
  smoothDestroyTime
} from "../settings";
import {visibleRows} from "../consts";
import StateManager from "../../StateManager";
import sprites from "../sprites";
import {isModTile} from "../types";

export default abstract class ActiveTile extends Tile {
  protected abstract runDestroyAction(depth?: number): void;

  protected loadTile() {
    this.isMod = isModTile(this.tileType);

    const tileSprite = this.getComponent(cc.Sprite);

    cc.resources.load(sprites[this.tileType], cc.SpriteFrame, (_err, spriteFrame) => {
      tileSprite.spriteFrame = spriteFrame;
    });
  }

  onLoad() {
    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
  }

  onDestroy() {
    this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
  }

  private onTouchStart() {
    if (StateManager.instance.isGameReady) {
      this.node.zIndex = 5;

      cc.tween(this.node)
        .to(scaleOnTouchAnimationTime, {scale: 1.1}, {easing: 'quadOut'})
        .start()
      ;
    }
  }

  private onTouchCancel() {
    if (StateManager.instance.isGameReady) {
      this.node.zIndex = 0;

      cc.tween(this.node)
        .to(scaleOnTouchAnimationTime, {scale: 1}, {easing: 'quadOut'})
        .start()
      ;
    }
  }

  private onTouchEnd() {
    if (StateManager.instance.isGameReady) {
      this.node.zIndex = 0;

      StateManager.instance.addMove();

      this.smoothDestroy(0);

      if (StateManager.instance.isReadyToDestroyRadius) {
        this.destroyByRadius(destroyRadiusBooster);
      } else {
        this.runDestroyAction();
      }
    }
  }

  protected destroyByRadius(radius: number) {
    let tT: Tile = this as unknown as Tile;
    let bT: Tile = this as unknown as Tile;
    let newDepth: number;

    const listOfDestroyingTiles: [Tile, number][] = [];

    // collect verticals
    for (let r = 0; r < radius; r++) {
      newDepth = r + 1;

      tT = tT?.row < (visibleRows - 1) ? tT?.topTile : null;
      bT = bT?.bottomTile;

      listOfDestroyingTiles.push([tT, newDepth], [bT, newDepth]);
    }

    let lT: Tile = this;
    let rT: Tile = this;

    // collect horizontals
    for (let r = 0; r < radius; r++) {
      newDepth = r + 1;

      lT = lT?.leftTile;
      rT = rT?.rightTile;

      let lTT = lT?.topTile;
      let lTB = lT?.bottomTile;
      let rTT = rT?.topTile;
      let rTB = rT?.bottomTile;

      // propagate horizontals to verticals
      for (let rV = 0; rV < radius; rV++) {
        if (lTT?.row < visibleRows || rTT?.row < visibleRows) {
          listOfDestroyingTiles.push([lTT, newDepth + rV + 1], [rTT, newDepth + rV + 1]);
        }

        listOfDestroyingTiles.push([lTB, newDepth + rV + 1], [rTB, newDepth + rV + 1]);

        lTT = lTT?.topTile;
        lTB = lTB?.bottomTile;
        rTT = rTT?.topTile;
        rTB = rTB?.bottomTile;
      }

      listOfDestroyingTiles.push([lT, newDepth], [rT, newDepth]);
    }

    this.callTilesDestroy(listOfDestroyingTiles);
  }

  triggerDestroy(depth: number) {
    if (this.isMod && !this.isDestroying) {
      this.isDestroying = true;

      this.runDestroyAction(depth);
    }

    this.smoothDestroy(depth);
  }

  protected callTilesDestroy(list: [Tile, number][]) {
    for (let vT = 0; vT < list.length; vT++) {
      const [t, d] = list[vT];
      t?.triggerDestroy(d);
    }
  }

  protected smoothDestroy(depth = 0) {
    StateManager.instance.addToAnimationQueue(this.node.uuid, this.tileType);

    cc.tween(this.node)
      .delay(depth * delayDestroyTime)
      .to(smoothDestroyTime, {scale: 0}, {easing: 'quartOut'})
      .call(() => {
        StateManager.instance.removeFromAnimationQueue(this.node.uuid);

        this.destroyOnManager(this.row, this.col);

        this.node.destroy();
      })
      .start()
    ;
  }
}
