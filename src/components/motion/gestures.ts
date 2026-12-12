/**
 * Abstract gesture trajectories: the path a hand travels through the air.
 * These are NOT signs of Azerbaijani Sign Language and must never be labelled as such.
 * All paths are drawn in a 400 x 200 box.
 */
export const gesturePaths = {
  /** An outward sweep that turns into a small loop: a reach, then a turn of the wrist */
  sweep: 'M8 168 C 70 150 104 72 168 64 C 238 56 262 132 226 150 C 192 168 176 112 214 92 C 262 66 320 70 392 28',
  /** Two points that find each other: a conversation */
  converse: 'M12 120 C 70 40 140 40 176 100 C 196 134 204 134 224 100 C 260 40 330 40 388 120',
  /** A rising wave, like an arm lifted to greet */
  greet: 'M10 180 C 60 176 80 120 120 120 C 166 120 160 170 206 168 C 262 166 262 58 318 50 C 352 46 372 60 392 34',
  /** A relaxed figure-eight: continuous movement */
  flow: 'M30 100 C 30 40 130 40 200 100 C 270 160 370 160 370 100 C 370 40 270 40 200 100 C 130 160 30 160 30 100 Z',
} as const;

export type GestureName = keyof typeof gesturePaths;
