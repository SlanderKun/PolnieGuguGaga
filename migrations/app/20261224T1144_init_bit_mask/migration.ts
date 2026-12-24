#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9d6122898b802e33d92f56665a75aa621499d48eed9773fa4b776e7643d3008e/contract';
import endContract from '../../snapshots/9d6122898b802e33d92f56665a75aa621499d48eed9773fa4b776e7643d3008e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'BitMask',
        columns: [
          col('bits', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('byteCount', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'BitMask',
        constraint: 'BitMask_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
