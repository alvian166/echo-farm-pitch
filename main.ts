import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'ECHO FARM: a farming sim where you plant sounds you record in real life: sow a thunderstorm, harvest a lullaby.'
);
