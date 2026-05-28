import {Tile} from "./types";
import {
  modTileChance,
  modTileDestroyAllChance,
  modTileDestroyHorizontalChance,
  modTileDestroyVerticalChance
} from "./chances";

export const calculateTileType = (): Tile => {
  const isModTile = Math.floor(Math.random() * 100) > (100 - modTileChance);

  if (isModTile) {
    const modDice = Math.floor(Math.random() * 100);

    if (modDice <= modTileDestroyAllChance) {
      return 'destroy_all';
    }

    if (modDice <= modTileDestroyHorizontalChance) {
      return 'destroy_horizontal';
    }

    if (modDice <= modTileDestroyVerticalChance) {
      return 'destroy_vertical';
    }

    // modTileDestroyRadiusChance
    return 'destroy_radius';
  }

  const color = Math.floor(Math.random() * 100);

  if (color < 20) {
    return 'blue';
  }

  if (color < 40) {
    return 'green';
  }

  if (color < 60) {
    return 'pink';
  }

  if (color < 80) {
    return 'red';
  }

  return 'yellow';
};
