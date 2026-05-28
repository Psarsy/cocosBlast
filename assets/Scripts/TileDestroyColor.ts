import ActiveTile from "./Utils/Tiles/ActiveTile";
import {visibleRows} from "./Utils/consts";
import Tile from "./Utils/Tiles/Tile";
import {DestroyByRadius, TileNormal} from "./Utils/types";

const {ccclass} = cc._decorator;

@ccclass
export default class TileDestroyColor extends ActiveTile {
  init(type: TileNormal) {
    this.tileType = type;

    this.loadTile();
  }

  protected runDestroyAction() {
    if (this.isDestroying) {
      return;
    }

    this.isDestroying = true;

    const tileSides = ['topTile', 'bottomTile', 'rightTile', 'leftTile'];

    const listOfDestroyingTiles: [Tile, number][] = [];

    let neighborsTilesWithSameColor: Tile[] = [this as unknown as Tile];
    let currentDepth = 1;

    do {
      const newNeighborsTilesWithSameColor: Tile[] = [];

      for (let neighborI = 0; neighborI < neighborsTilesWithSameColor.length; neighborI++) {
        const neighborTile = neighborsTilesWithSameColor[neighborI];

        for (let sideI = 0; sideI < tileSides.length; sideI++) {
          const tileSide = tileSides[sideI];

          if (
            neighborTile?.[tileSide]?.tileType === this.tileType
            && !neighborTile[tileSide].isDestroying
            && neighborTile[tileSide].row < visibleRows
          ) {

            neighborTile[tileSide].isDestroying = true;
            newNeighborsTilesWithSameColor.push(neighborTile[tileSide]);
          }
        }
      }

      for (let i = 0; i < newNeighborsTilesWithSameColor.length; i++) {
        listOfDestroyingTiles.push([newNeighborsTilesWithSameColor[i], currentDepth]);
      }

      neighborsTilesWithSameColor = newNeighborsTilesWithSameColor;

      currentDepth += 1;
    } while (neighborsTilesWithSameColor.length > 0);

    this.callTilesDestroy(listOfDestroyingTiles);
  }
}
