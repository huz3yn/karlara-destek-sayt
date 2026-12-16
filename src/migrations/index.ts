import * as migration_20261216_103604_initial from './20261216_103604_initial';
import * as migration_20261216_105007 from './20261216_105007';

export const migrations = [
  {
    up: migration_20261216_103604_initial.up,
    down: migration_20261216_103604_initial.down,
    name: '20261216_103604_initial',
  },
  {
    up: migration_20261216_105007.up,
    down: migration_20261216_105007.down,
    name: '20261216_105007',
  },
];
