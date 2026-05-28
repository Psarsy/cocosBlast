import ActiveTile from "./Utils/Tiles/ActiveTile";
import {DestroyByRadius} from "./Utils/types";

const {ccclass} = cc._decorator;

@ccclass
export default class TileDestroyRadius extends ActiveTile {
  private radius: number = 0;

  init(type: DestroyByRadius, radius: number) {
    this.tileType = type;

    this.radius = radius;

    this.loadTile();
  }

  protected runDestroyAction() {
    this.destroyByRadius(this.radius);
  }
}
