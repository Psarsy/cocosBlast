import Booster from "./Utils/Booster";
import {BoosterType} from "./Utils/types";
import {reshufflesOnStart} from "./Utils/settings";
import GameManager from "./GameManager";

const {ccclass, property} = cc._decorator;

@ccclass
export default class ReshuffleBooster extends Booster {
  type = BoosterType.RESHUFFLE;
  count = reshufflesOnStart;

  @property(cc.Node)
  gameManager: cc.Node = null;

  doAction() {
    this.decreaseCounter();

    const gameManager = this.gameManager.getComponent('GameManager') as GameManager;
    gameManager.shuffle();
  }
}
