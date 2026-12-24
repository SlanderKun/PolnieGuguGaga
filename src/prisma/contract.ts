import { defineContract, now } from '@prisma/orm-postgres/contract-builder';

export const contract = defineContract({}, ({ field, model, gen, type }) => ({
  models: {
    BitMask: model('BitMask', {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        name: field.column(type.String()).unique(),
        byteCount: field.column(type.Int()),
        bits: field.column(type.String()),
        createdAt: field.column(type.DateTime()).default(now()).onCreate(gen.now()),
      },
    }),
  },
}));
