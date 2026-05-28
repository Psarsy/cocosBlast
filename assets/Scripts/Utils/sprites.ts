import {Tile} from "./types";

export const boosterSprites: Record<number, string> = {
  1: 'textures/tiles/mods/tile_reshuffle',
  2: 'textures/tiles/mods/tile_destroy_radius',
}

const sprites: Record<Tile, string> = {
  'blue': 'textures/tiles/tile_blue',
  'green': 'textures/tiles/tile_green',
  'pink': 'textures/tiles/tile_pink',
  'red': 'textures/tiles/tile_red',
  'yellow': 'textures/tiles/tile_yellow',
  'destroy_all': 'textures/tiles/mods/tile_destroy_all',
  'destroy_radius': 'textures/tiles/mods/tile_destroy_radius',
  'destroy_horizontal': 'textures/tiles/mods/tile_destroy_horizontal',
  'destroy_vertical': 'textures/tiles/mods/tile_destroy_vertical',
};

export default sprites;
