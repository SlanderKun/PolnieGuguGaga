import type { Bit, TruthRow, TruthTable } from "./types";

export function truthTableSize(n: number): number {
    if (!Number.isInteger(n) || n < 1 || n > 5) {
        throw new Error("Число переменных должно быть целым от 1 до 5.");
    }
    return 2 ** n;
}

export function buildTruthTable(n: number, k: Bit[]): TruthTable {
    const size = truthTableSize(n);
    if (!Array.isArray(k)) throw new Error("Вектор K должен быть массивом.");
    if (k.length !== size) {
        throw new Error(`Длина вектора K (${k.length}) должна быть равна 2^N = ${size}`);
    }

    const rows: TruthRow[] = [];
    for (let i = 0; i < size; i++) {
        if (k[i] !== 0 && k[i] !== 1) {
            throw new Error(`Элемент K[${i}] должен быть равен 0 или 1.`);
        }
        const inputs: Bit[] = [];
        // старший бит — x1, младший — xn
        for (let bit = n - 1; bit >= 0; bit--) {
            inputs.push(((i >> bit) & 1) as Bit);
        }
        rows.push({ index: i, inputs });
    }

    return { n, k, rows };
}
