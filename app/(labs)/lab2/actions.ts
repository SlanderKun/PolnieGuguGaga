"use server";

import type { MaskDTO } from "./types";

export async function getMasks(): Promise<{ masks: MaskDTO[]; error: string | null }> {
  try {
    const { db } = await import("@/src/prisma/db");
    const masks = await db.orm.public.BitMask.select("id", "name", "byteCount", "bits")
      .orderBy((m) => m.byteCount.asc())
      .all();
    return { masks, error: null };
  } catch {
    return {
      masks: [],
      error: "База данных недоступна. Проверьте, что контейнер PostgreSQL запущен: docker compose up -d database",
    };
  }
}
