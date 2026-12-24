import { db } from './db.ts';

const SEEDS = [
  { name: 'Однобайтовая маска', byteCount: 1, bits: '10101010' },
  { name: 'Двухбайтовая маска', byteCount: 2, bits: '1111000011110000' },
  { name: 'Трёхбайтовая маска', byteCount: 3, bits: '111111110000000011111111' },
  { name: 'Четырёхбайтовая маска', byteCount: 4, bits: '10101010110011001111000000001111' },
];

for (const seed of SEEDS) {
  const existing = await db.orm.public.BitMask.where({ name: seed.name }).first();
  if (existing) {
    console.log(`= ${seed.name} (уже есть)`);
    continue;
  }
  await db.orm.public.BitMask.create(seed);
  console.log(`+ ${seed.name}`);
}

await db.close();
