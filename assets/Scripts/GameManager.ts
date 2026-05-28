import {tileHeight, tileWidth} from "./Utils/sizes";
import tweenPromise from "./Utils/tweenPromise";
import StateManager from "./StateManager";
import {fallingAnimationTime, rows} from "./Utils/settings";
import shuffleMatrix from "./Utils/shuffleMatrix";
import {visibleCols, visibleRows} from "./Utils/consts";
import Tile from "./Utils/Tiles/Tile";
import TileManager from "./TileManager";
import EmptyTile from "./Utils/Tiles/EmptyTile";

const {ccclass, property} = cc._decorator;

@ccclass
export default class GameManager extends cc.Component {

  @property(cc.Prefab)
  tilePrefab: cc.Prefab = null;

  @property(cc.Node)
  boardRoot: cc.Node = null;

  @property
  rows: number = rows;

  private tiles: Tile[][] = [];
  private targetY0: number = 0;
  private targetX0: number = 0;

  private recalculateColumnsAfterDelete = new Set<number>();

  onLoad() {
    this.reset();
  }

  reset() {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < visibleCols; col++) {
        const tile = this.tiles[row]?.[col];
        if (tile && !tile.isEmptyTile) {
          tile.destroyTile();
        }
      }
    }

    this.tiles = [];
    this.createBoard();
    this.linkNeighbors();
  }

  private getXPosByCol(col: number): number {
    return this.targetX0 + col * (tileWidth + 1);
  }

  private getYPosByRow(row: number): number {
    return this.targetY0 + tileHeight * row;
  }

  private createBoard() {
    const boardSize = this.boardRoot.getContentSize();

    this.targetX0 = -boardSize.width / 2 + tileWidth / 2 + 10;
    const startY = boardSize.height / 2 + tileHeight / 2;

    this.targetY0 = -boardSize.height / 2 + tileHeight / 2;

    const tweenArr: Promise<unknown>[] = [];

    for (let row = 0; row < this.rows; row++) {
      this.tiles[row] = [];

      for (let col = 0; col < visibleCols; col++) {
        const tileNode = cc.instantiate(this.tilePrefab);
        tileNode.setContentSize(tileWidth, tileHeight);
        tileNode.parent = this.boardRoot; // run onLoad in prefab

        const targetX = this.getXPosByCol(col);

        const targetY = this.getYPosByRow(row);

        const spawnY = startY + tileHeight * row;

        tileNode.setPosition(targetX, spawnY);

        tweenArr.push(
          tweenPromise({
            node: tileNode,
            props: {y: targetY},
            delay: fallingAnimationTime,
          })
        );

        const tile = (tileNode.getComponent('TileManager') as TileManager).getTileComponent();

        tile.row = row;
        tile.col = col;

        tile.setDestroyOnManager(this.onCellDestroy.bind(this));

        this.tiles[row][col] = tile;
      }
    }

    Promise.all(tweenArr)
      .then(() => StateManager.instance.setGameReady(true))
    ;
  }

  private onCellDestroy(row: number, col: number) {
    this.tiles[row][col] = null;

    this.recalculateColumnsAfterDelete.add(col);

    if (StateManager.instance.isGameReady) {
      this.recalculateColumns();
    }
  }

  private recalculateColumns() {
    StateManager.instance.setGameReady(false);

    const columnsArr = Array.from(this.recalculateColumnsAfterDelete);
    this.recalculateColumnsAfterDelete.clear();

    const tweenArr: Promise<unknown>[] = [];

    for (const column of columnsArr) {
      let emptyRow = -1;

      for (let row = 0; row < this.rows; row++) {
        const tile = this.tiles[row][column];

        if (!tile || tile.isEmptyTile) {
          if (emptyRow === -1) {
            emptyRow = row;
          }
        } else {
          if (emptyRow !== -1) {
            const targetY = this.getYPosByRow(emptyRow);

            this.tiles[row][column] = null;
            this.tiles[emptyRow][column] = tile;
            tile.row = emptyRow;

            tweenArr.push(
              tweenPromise({
                node: tile.node,
                props: {y: targetY},
                delay: fallingAnimationTime,
              })
            );

            emptyRow += 1;
          }
        }
      }
    }

    Promise.all(tweenArr)
      .then(() => {
        this.linkNeighbors();

        StateManager.instance.setGameReady(true);
      })
    ;
  }

  private fillEmptyTiles() {
    let isTilesExistOnFirstRow = false;

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < visibleCols; col++) {
        if (row === 0 && this.tiles[row][col] && !this.tiles[row][col].isEmptyTile) {
          isTilesExistOnFirstRow = true;
        }

        if (!this.tiles[row][col]) {
          this.tiles[row][col] = new EmptyTile();
        }
      }
    }

    if (!isTilesExistOnFirstRow) {
      StateManager.instance.isEndOfTiles();
    }
  }

  private linkNeighbors() {
    this.fillEmptyTiles();

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < visibleCols; col++) {
        const tile = this.tiles[row][col];

        const top = this.tiles[row + 1]?.[col];
        const bottom = this.tiles[row - 1]?.[col];
        const right = this.tiles[row][col + 1];
        const left = this.tiles[row][col - 1];

        tile.setNeighbors({top, bottom, right, left});
      }
    }
  }

  shuffle() {
    StateManager.instance.setGameReady(false);

    const visibleTiles = this.tiles.slice(0, 8);

    const shuffledTiles = shuffleMatrix(visibleTiles);

    const tweenArr: Promise<unknown>[] = [];

    for (let row = 0; row < visibleRows; row++) {
      for (let col = 0; col < visibleCols; col++) {
        const tile = shuffledTiles[row][col];

        this.tiles[row][col] = tile;

        tile.row = row;
        tile.col = col;

        if (!tile.isEmptyTile) {
          const targetX = this.getXPosByCol(col);
          const targetY = this.getYPosByRow(row);

          tweenArr.push(
            tweenPromise({
              node: tile.node,
              props: {x: targetX, y: targetY},
              delay: fallingAnimationTime,
            })
          );
        }
      }
    }

    Promise.all(tweenArr)
      .then(() => {
        this.linkNeighbors();

        StateManager.instance.setGameReady(true);
      })
    ;

    for (let col = 0; col < visibleCols; col++) {
      this.recalculateColumnsAfterDelete.add(col);
    }

    this.recalculateColumns();
  }
}
