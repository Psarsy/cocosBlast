import {
  allowedMoves,
  scoreDestroyAll, scoreDestroyHorizontal, scoreDestroyRadius, scoreDestroyRadiusBooster,
  scoreDestroyVertical,
  scoresColoredTiles,
  scoresToWin
} from "./Utils/settings";
import {Tile} from "./Utils/types";
import CounterStructure from "./Utils/CountStructure";
import EndGameLayout from "./EndGameLayout";

const {ccclass, property} = cc._decorator;

@ccclass
export default class StateManager extends cc.Component {
  static instance: StateManager;

  @property(cc.Node)
  movesNode: cc.Node = null;

  @property(cc.Node)
  scoreNode: cc.Node = null;

  @property(cc.Node)
  endGameLayout: cc.Node = null;

  counterStructure: CounterStructure = new CounterStructure();

  isGameReady = false;
  isReadyToDestroyRadius = false;
  moves = allowedMoves;
  score = 0;

  constructor() {
    super();
  }

  onLoad() {
    StateManager.instance = this;

    this.drawMoves();
    this.drawScore();
  }

  private drawMoves() {
    const movesLabel = this.movesNode.getComponent(cc.Label);
    movesLabel.string = String(this.moves);
  }

  private drawScore() {
    const scoreLabel = this.scoreNode.getComponent(cc.Label);
    scoreLabel.string = `${this.score}/${scoresToWin}`;
  }

  addToAnimationQueue(nodeUuid: string, tileType: Tile) {
    if (this.counterStructure === null) {
      this.counterStructure = new CounterStructure();
    }

    this.setGameReady(false);

    this.counterStructure.add(nodeUuid, tileType);
  }

  removeFromAnimationQueue(nodeUuid: string) {
    this.counterStructure.remove(nodeUuid);

    if (this.counterStructure.isEmpty()) {
      this.calculateScore();

      this.counterStructure.reset();

      this.drawScore();

      this.checkGameEnd();

      this.setGameReady(true);
    }
  }

  calculateScore() {
    const counters = this.counterStructure.getCounters();

    // значит цепочка началась с цветного тайла
    if (counters.isStartedWithColor) {
      for (const counter in scoresColoredTiles) {
        if (counters.other > Number(counter)) {
          continue;
        }

        this.score += (scoresColoredTiles[counter] * counters.other);
        break;
      }
    } else {
      if (counters.isDestroyAllExist) {
        this.score += scoreDestroyAll;
      } else {
        let addScore = 0;

        addScore += (scoreDestroyRadius * counters.destroyRadius);
        addScore += (scoreDestroyHorizontal * counters.destroyHorizontal);
        addScore += (scoreDestroyVertical * counters.destroyVertical);

        if (this.isReadyToDestroyRadius) {
          this.isReadyToDestroyRadius = false;

          addScore += scoreDestroyRadiusBooster;
        }

        this.score += addScore + counters.other;
      }
    }
  }

  addMove() {
    this.moves -= 1;

    this.drawMoves();
  }

  isEndOfTiles() {
    this.checkGameEnd(true);
  }

  setGameReady(isReady: boolean) {
    this.isGameReady = isReady;
  }

  reset() {
    this.counterStructure.reset();

    this.isGameReady = false;
    this.isReadyToDestroyRadius = false;
    this.moves = allowedMoves;
    this.score = 0;

    this.drawMoves();
    this.drawScore();
  }

  private checkGameEnd(isZeroTiles = false) {
    const endGameLayout = this.endGameLayout.getComponent('EndGameLayout') as EndGameLayout;

    if (this.score >= scoresToWin) {
      endGameLayout.show('ПОБЕДА', this.score);
    } else if (isZeroTiles || this.moves <= 0) {
      endGameLayout.show('ЗАКОНЧИЛИСЬ ХОДЫ', this.score);
    }
  }
}
