import {isModTile, Tile} from "./types";

// для того, чтобы упростить подсчет очков
export default class CounterStructure {

  private tilesUuids: Map<string, boolean> = new Map();

  private isStartedWithColor = false;

  private isDestroyAllExist = false;

  private destroyVertical = 0;
  private destroyHorizontal = 0;
  private destroyRadius = 0;

  private other = 0;

  constructor() {
  }

  add(tileUuid: string, tileType: Tile) {
    const isMod = isModTile(tileType);

    if (!isMod && this.tilesUuids.size === 0) {
      this.isStartedWithColor = true;
    }

    this.tilesUuids.set(tileUuid, true);

    if (isMod) {
      switch (tileType) {
        case 'destroy_all':
          this.isDestroyAllExist = true;
          return;
        case 'destroy_radius':
          this.destroyRadius += 1;
          return;
        case 'destroy_horizontal':
          this.destroyHorizontal += 1;
          return;
        case 'destroy_vertical':
          this.destroyVertical += 1;
          return;
      }
    }

    this.other += 1;
  }

  remove(tileUuid: string) {
    this.tilesUuids.delete(tileUuid);
  }

  isEmpty() {
    return this.tilesUuids.size === 0;
  }

  getCounters() {
    return {
      isStartedWithColor: this.isStartedWithColor,
      isDestroyAllExist: this.isDestroyAllExist,
      destroyVertical: this.destroyVertical,
      destroyHorizontal: this.destroyHorizontal,
      destroyRadius: this.destroyRadius,
      other: this.other,
    };
  }

  reset() {
    this.tilesUuids.clear();

    this.isStartedWithColor = false;

    this.isDestroyAllExist = false;

    this.destroyVertical = 0;
    this.destroyHorizontal = 0;
    this.destroyRadius = 0;
    this.other = 0;
  }


}
