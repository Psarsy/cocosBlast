import {boosterSprites} from "./sprites";
import {BoosterType} from "./types";
import {scaleOnTouchAnimationTime} from "./settings";

const {ccclass} = cc._decorator;

@ccclass
export default abstract class Booster extends cc.Component {
  abstract type: BoosterType;
  abstract count: number;

  abstract doAction(): void;

  private isBoosterDisabled = false;

  private boosterNode: cc.Node;
  private counterWrapNode: cc.Node;
  private counterNode: cc.Node;
  private counterLabel: cc.Label;

  onLoad() {
    this.counterWrapNode = this.node.getChildByName('Counter Layout');
    this.counterNode = this.counterWrapNode.getChildByName('Counter');
    this.counterLabel = this.counterNode.getComponent(cc.Label);

    this.updateCounter();

    this.boosterNode = this.node.getChildByName('Icon');
    const boosterSprite = this.boosterNode.getComponent(cc.Sprite);

    cc.resources.load(boosterSprites[this.type], cc.SpriteFrame, (_err, spriteFrame) => {
      boosterSprite.spriteFrame = spriteFrame;
    });

    this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
  }

  onDestroy() {
    this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
  }

  protected decreaseCounter() {
    this.count -= 1;
    this.updateCounter();

    if (this.count === 0) {
      this.disableBooster();
    }
  }

  private disableBooster() {
    this.isBoosterDisabled = true;

    cc.tween(this.node)
      .to(0.3, {color: new cc.Color(90, 90, 90, 255)}, {easing: 'quadOut'})
      .start();
    cc.tween(this.boosterNode)
      .to(0.3, {color: new cc.Color(90, 90, 90, 255)}, {easing: 'quadOut'})
      .start();
    cc.tween(this.counterWrapNode)
      .to(0.3, {color: new cc.Color(90, 90, 90, 255)}, {easing: 'quadOut'})
      .start();
    cc.tween(this.counterNode)
      .to(0.3, {color: new cc.Color(90, 90, 90, 255)}, {easing: 'quadOut'})
      .start();
  }

  private updateCounter() {
    this.counterLabel.string = String(this.count);
  }

  private onTouchStart() {
    if (this.isBoosterDisabled) {
      return;
    }

    cc.tween(this.node)
      .to(scaleOnTouchAnimationTime, {scale: 1.1}, {easing: 'quadOut'})
      .start()
    ;
  }

  private onTouchCancel() {
    if (this.isBoosterDisabled) {
      return;
    }

    cc.tween(this.node)
      .to(scaleOnTouchAnimationTime, {scale: 1}, {easing: 'quadOut'})
      .start()
    ;
  }

  private onTouchEnd() {
    if (this.isBoosterDisabled) {
      return;
    }

    cc.tween(this.node)
      .to(scaleOnTouchAnimationTime, {scale: 1}, {easing: 'quadOut'})
      .start()
    ;

    this.doAction();
  }
}
