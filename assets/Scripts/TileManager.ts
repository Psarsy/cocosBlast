import {calculateTileType} from "./Utils/calculateTileType";
import {TileNormal} from "./Utils/types";
import TileDestroyColor from "./TileDestroyColor";
import TileDestroyRadius from "./TileDestroyRadius";
import {destroyRadiusAll, destroyRadiusTile} from "./Utils/settings";
import TileDestroyDirection from "./TileDestroyDirection";
import Tile from "./Utils/Tiles/Tile";

const {ccclass} = cc._decorator;

@ccclass
export default class TileManager extends cc.Component {
  private tileComponent: string;

  onLoad() {
    const tileType = calculateTileType();

    switch (tileType) {
      case 'destroy_all':
      case 'destroy_radius':
        this.tileComponent = 'TileDestroyRadius';

        this.addComponent(TileDestroyRadius);

        const tileDestroyRadius = this.getComponent(this.tileComponent);
        tileDestroyRadius.init(tileType, tileType === 'destroy_all' ? destroyRadiusAll : destroyRadiusTile);
        break;
      case 'destroy_vertical':
      case 'destroy_horizontal':
        this.tileComponent = 'TileDestroyDirection';

        this.addComponent(TileDestroyDirection);

        const tileDestroyDirection = this.getComponent(this.tileComponent);
        tileDestroyDirection.init(tileType);
        break;
      default:
        this.tileComponent = 'TileDestroyColor';

        this.addComponent(TileDestroyColor);

        const tileDestroyColor = this.getComponent(this.tileComponent);
        tileDestroyColor.init(tileType as TileNormal);
    }
  }

  getTileComponent() {
    return this.getComponent(this.tileComponent) as Tile;
  };
}
