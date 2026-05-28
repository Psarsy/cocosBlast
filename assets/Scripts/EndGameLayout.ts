import StateManager from "./StateManager";
import GameManager from "./GameManager";

const {ccclass, property} = cc._decorator;

@ccclass
export default class EndGameLayout extends cc.Component {
  @property(cc.Node)
  statusNode: cc.Node = null;

  @property(cc.Node)
  scoreNode: cc.Node = null;

  @property(cc.Node)
  gameManager: cc.Node = null;

  show(status: string, score: number) {
    this.statusNode.getComponent(cc.Label).string = status;
    this.scoreNode.getComponent(cc.Label).string = String(score);

    cc.tween(this.node)
      .to(.4, {y: 0}, {easing: 'quadOut'})
      .start()
    ;
  }

  private hide() {
    cc.tween(this.node)
      .to(.4, {y: -1900}, {easing: 'quadOut'})
      .start()
    ;
  }

  toMenuAction() {
    this.hide();

    cc.director.loadScene('GameStart');
  }

  toAnotherGameAction() {
    this.hide();

    const gameManager = this.gameManager.getComponent('GameManager') as GameManager;
    gameManager.reset();

    StateManager.instance.reset();
  }
}
