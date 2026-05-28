const {ccclass} = cc._decorator;

const GameSceneName = 'GameScene';

@ccclass
export default class GameStartAction extends cc.Component {

    onLoad () {
        cc.director.preloadScene(GameSceneName);
    }

    startGame () {
        cc.director.loadScene(GameSceneName);
    }
}
