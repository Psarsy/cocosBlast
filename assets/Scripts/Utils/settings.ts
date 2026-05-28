// game settings
export const rows = 24;
export const scoresToWin = 500;
export const allowedMoves = 70;
export const reshufflesOnStart = 5;
export const destroyRadiusOnStart = 3;
export const destroyRadiusTile = 1;
export const destroyRadiusBooster = 2;
export const destroyRadiusAll = 8;

// scores
// количество * очки - за одновременное уничтожение
export const scoresColoredTiles = {
  1: 1,
  2: 1,
  5: 2,
  7: 3,
  10: 4,
  15: 5,
  100: 6,
};
export const scoreDestroyVertical = 30;
export const scoreDestroyHorizontal = 30;
export const scoreDestroyRadius = 20;
export const scoreDestroyRadiusBooster = 45;
export const scoreDestroyAll = 150;

// animations
export const fallingAnimationTime = .4;

export const smoothDestroyTime = .4;
export const delayDestroyTime = .08; // в процентах от одной секунды
export const scaleOnTouchAnimationTime = .1;
