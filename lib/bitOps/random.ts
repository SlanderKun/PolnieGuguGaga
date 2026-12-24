import type { Bit, BitArray } from "./types";

export const BITS_IN_BYTE = 8;

export function bitCount(byteCount: number): number {
    if (!Number.isInteger(byteCount) || byteCount < 1 || byteCount > 4) {
        throw new Error("Количество байт должно быть целым от 1 до 4.");
    }
    return byteCount * BITS_IN_BYTE;
}

export function emptyBitArray(byteCount: number): BitArray {
    return Array.from({ length: bitCount(byteCount) }, () => 0 as Bit);
}

export function randomBitArray(byteCount: number): BitArray {
    return Array.from(
        { length: bitCount(byteCount) },
        () => (Math.random() < 0.5 ? 0 : 1) as Bit,
    );
}
