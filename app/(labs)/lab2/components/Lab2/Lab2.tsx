"use client";

import React, { useMemo, useState, useTransition } from "react";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";

import {
    emptyBitArray,
    randomBitArray,
    parseBits,
    setBit,
    toggleBit,
    union,
    difference,
    intersection,
    symmetricDifference,
    bitsToString,
    type Bit,
    type BitArray,
} from "@/lib/bitOps";

import Lab2Controls from "../Lab2Controls/Lab2Controls";
import OperationTabs, { OPERATIONS } from "../OperationTabs/OperationTabs";
import BitScale from "../BitScale/BitScale";
import { getMasks } from "../../actions";
import type { MaskDTO } from "../../types";
import styles from "./styles.module.css";

interface Props {
    initialMasks: MaskDTO[];
    dbError: string | null;
}

export default function Lab2({ initialMasks, dbError }: Props) {
    const [byteCount, setByteCount] = useState(1);
    const [a, setA] = useState<BitArray>(() => emptyBitArray(1));
    const [b, setB] = useState<BitArray>(() => emptyBitArray(1));
    const [tab, setTab] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const [masks, setMasks] = useState<MaskDTO[]>(initialMasks);
    const [dbErrorState, setDbErrorState] = useState<string | null>(dbError);
    const [selectedMaskId, setSelectedMaskId] = useState("");
    const [loadError, setLoadError] = useState<string | null>(null);
    const [isRefreshing, startTransition] = useTransition();

    const op = OPERATIONS[tab];
    const isUnary = op.arity === "unary";

    const changeByteCount = (value: number) => {
        if (value === byteCount) return;
        if (!Number.isInteger(value) || value < 1 || value > 4) {
            setLoadError("Выберите от 1 до 4 байт.");
            return;
        }
        setLoadError(null);
        setSelectedMaskId("");
        setByteCount(value);
        setA(emptyBitArray(value));
        setB(emptyBitArray(value));
        setSelectedIndex(null);
    };

    const generateA = () => {
        setLoadError(null);
        setSelectedMaskId("");
        setA(randomBitArray(byteCount));
        setSelectedIndex(null);
    };

    const loadMask = () => {
        const mask = masks.find((m) => m.id === selectedMaskId);
        if (!mask) return;
        try {
            const parsed = parseBits(mask.bits, mask.byteCount);
            setA(parsed);
            setByteCount(mask.byteCount);
            if (mask.byteCount !== byteCount) setB(emptyBitArray(mask.byteCount));
            setSelectedIndex(null);
            setLoadError(null);
        } catch (e) {
            setLoadError(e instanceof Error ? e.message : "Не удалось разобрать маску из БД");
        }
    };

    const refreshMasks = () => {
        startTransition(async () => {
            try {
                const res = await getMasks();
                setDbErrorState(res.error);
                if (res.error) return;
                setLoadError(null);
                setMasks(res.masks);
                setSelectedMaskId((prev) => (res.masks.some((m) => m.id === prev) ? prev : ""));
            } catch {
                setDbErrorState("Не удалось обновить список масок. Проверьте соединение и повторите попытку.");
            }
        });
    };

    // setState внутри useMemo запрещён — ошибку возвращаем как часть результата
    const result = useMemo(() => {
        try {
            if (isUnary) {
                if (selectedIndex === null) {
                    return { ok: true as const, bits: null, hint: "Выберите бит на шкале A — кликните по нему." };
                }
                const value: Bit = tab === 0 ? 1 : 0;
                return { ok: true as const, bits: setBit(a, selectedIndex, value), hint: null };
            }
            const fn =
                tab === 2 ? union : tab === 3 ? difference : tab === 4 ? intersection : symmetricDifference;
            return { ok: true as const, bits: fn(a, b), hint: null };
        } catch (e) {
            return { ok: false as const, message: e instanceof Error ? e.message : "Ошибка операции" };
        }
    }, [a, b, tab, selectedIndex, isUnary]);

    return (
        <div className={styles.root}>
            <Typography variant="h4" gutterBottom>
                Лаба 2 — Битовые операции
            </Typography>
            <Typography variant="body2" color="text.secondary" className={styles.intro}>
                Источник данных: маски из базы данных (PostgreSQL), случайная генерация — дополнительный режим.
                Операции «Установить 1/0» применяются к одному выбранному биту A, остальные — к паре шкал A и B
                (B вводите кликами).
            </Typography>

            {dbErrorState && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {dbErrorState}
                </Alert>
            )}
            {loadError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {loadError}
                </Alert>
            )}
            {!dbErrorState && masks.length === 0 && (
                <Alert severity="info" sx={{ mb: 2 }}>
                    В базе нет масок. Заполните её командой: npm run db:seed
                </Alert>
            )}

            <Lab2Controls
                byteCount={byteCount}
                onByteCountChange={changeByteCount}
                onGenerate={generateA}
                masks={masks}
                selectedMaskId={selectedMaskId}
                onMaskChange={(id) => {
                    setSelectedMaskId(id);
                    setLoadError(null);
                }}
                onLoadMask={loadMask}
                onRefresh={refreshMasks}
                isRefreshing={isRefreshing}
            />

            <OperationTabs value={tab} onChange={setTab} />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {op.description}
            </Typography>

            <div className={styles.section}>
                <div className={styles.sectionTitle}>
                    <Typography variant="h6">До — шкала A</Typography>
                    {isUnary && (
                        <Typography variant="caption" color="text.secondary">
                            кликните по биту, чтобы выбрать
                        </Typography>
                    )}
                </div>
                <BitScale
                    bits={a}
                    onBitClick={isUnary ? setSelectedIndex : undefined}
                    highlightIndex={isUnary ? selectedIndex : null}
                />
                <Typography className={styles.mono} sx={{ mt: 1 }}>
                    {bitsToString(a)}
                </Typography>
            </div>

            {!isUnary && (
                <div className={styles.section}>
                    <div className={styles.sectionTitle}>
                        <Typography variant="h6">Шкала B</Typography>
                        <Typography variant="caption" color="text.secondary">
                            кликайте по битам, чтобы ввести
                        </Typography>
                    </div>
                    <BitScale bits={b} onBitClick={(i) => setB((prev) => toggleBit(prev, i))} />
                    <Typography className={styles.mono} sx={{ mt: 1 }}>
                        {bitsToString(b)}
                    </Typography>
                </div>
            )}

            {!result.ok && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {result.message}
                </Alert>
            )}

            {result.ok && result.hint && (
                <Alert severity="info" sx={{ mb: 2 }}>
                    {result.hint}
                </Alert>
            )}

            {result.ok && result.bits && (
                <div className={styles.section}>
                    <div className={styles.sectionTitle}>
                        <Typography variant="h6">Результат</Typography>
                    </div>
                    <BitScale bits={result.bits} />
                    <Typography className={styles.mono} sx={{ mt: 1 }}>
                        {bitsToString(result.bits)}
                    </Typography>
                </div>
            )}
        </div>
    );
}
