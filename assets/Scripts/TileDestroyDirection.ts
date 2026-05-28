import ActiveTile from "./Utils/Tiles/ActiveTile";
import {visibleCols, visibleRows} from "./Utils/consts";
import Tile from "./Utils/Tiles/Tile";
import {DestroyByDirection} from "./Utils/types";

const {ccclass} = cc._decorator;

@ccclass
export default class TileDestroyDirection extends ActiveTile {
  init(type: DestroyByDirection) {
    this.tileType = type;

    this.loadTile();
  }

  protected runDestroyAction() {
    const isVertical = this.tileType === 'destroy_vertical';

    const firstSideTileFieldName = isVertical ? 'topTile' : 'rightTile';
    const secondSideTileFieldName = isVertical ? 'bottomTile' : 'leftTile';

    let firstSideTile: Tile = this;
    let secondSideTile: Tile = this;
    let currentDepth = 1;

    const listOfDestroyingTiles: [Tile, number][] = [];

    for (let i = 0; i < visibleCols; i++) {
      firstSideTile = firstSideTile?.[firstSideTileFieldName];
      secondSideTile = secondSideTile?.[secondSideTileFieldName];

      currentDepth += 1;

      if (!isVertical || firstSideTile?.row < visibleRows) {
        listOfDestroyingTiles.push([firstSideTile, currentDepth]);
      }

      listOfDestroyingTiles.push([secondSideTile, currentDepth]);
    }

    this.callTilesDestroy(listOfDestroyingTiles);
  }
}
