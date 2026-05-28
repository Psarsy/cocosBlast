import StateManager from "./StateManager";
import Booster from "./Utils/Booster";
import {BoosterType} from "./Utils/types";
import {destroyRadiusOnStart} from "./Utils/settings";

const {ccclass} = cc._decorator;

@ccclass
export default class DestroyRadiusBooster extends Booster {
  type = BoosterType.DESTROY_RADIUS;
  count = destroyRadiusOnStart;

  doAction() {
    if (!StateManager.instance.isReadyToDestroyRadius) {
      StateManager.instance.isReadyToDestroyRadius = true;

      this.decreaseCounter();
    }
  }
}
