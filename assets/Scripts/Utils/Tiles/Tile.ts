import {Tile as TTile} from "../types";

const {ccclass} = cc._decorator;

@ccclass
export default abstract class Tile extends cc.Component {
  isEmptyTile = false;

  row: number = 0;
  col: number = 0;

  protected tileType: TTile = 'empty';
  protected isMod: boolean = false;

  isDestroying: boolean = false;

  // neighbors
  topTile?: Tile;
  bottomTile?: Tile;
  rightTile?: Tile;
  leftTile?: Tile;

  protected destroyOnManager = (_row: number, _col: number) => void(0);

  setNeighbors(neighbors: {top?: Tile, bottom?: Tile, right?: Tile, left?: Tile}) {
    this.topTile = neighbors.top;
    this.rightTile = neighbors.right;
    this.bottomTile = neighbors.bottom;
    this.leftTile = neighbors.left;
  }

  setDestroyOnManager(cb: (row: number, col: number) => void) {
    this.destroyOnManager = cb;
  }

  triggerDestroy(_depth = 0) {
    // empty
  }

  destroyTile() {
    this.node.destroy();
  }
}
