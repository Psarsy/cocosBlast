type DestroyAll = 'destroy_all';
type DestroyRadius = 'destroy_radius';
type DestroyHorizontal = 'destroy_horizontal';
type DestroyVertical = 'destroy_vertical';

export type DestroyByRadius = DestroyAll | DestroyRadius;
export type DestroyByDirection = DestroyHorizontal | DestroyVertical;

type DestroyAction = DestroyByRadius | DestroyByDirection

type TileMod = DestroyAction

export type TileNormal = 'blue' | 'green' | 'pink' | 'red' | 'yellow'

type TileEmpty = 'empty'

export type Tile = TileMod | TileNormal | TileEmpty

export const isModTile = (type: Tile): type is TileMod => type.startsWith('destroy_')

export enum BoosterType {
  RESHUFFLE = 1,
  DESTROY_RADIUS = 2,
}
