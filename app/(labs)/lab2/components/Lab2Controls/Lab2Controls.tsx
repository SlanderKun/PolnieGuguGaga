"use client";

import React from "react";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import CasinoIcon from "@mui/icons-material/Casino";
import StorageIcon from "@mui/icons-material/Storage";
import RefreshIcon from "@mui/icons-material/Refresh";
import type { MaskDTO } from "../../types";
import styles from "./styles.module.css";

interface Props {
    byteCount: number;
    onByteCountChange: (value: number) => void;
    onGenerate: () => void;
    masks: MaskDTO[];
    selectedMaskId: string;
    onMaskChange: (id: string) => void;
    onLoadMask: () => void;
    onRefresh: () => void;
    isRefreshing: boolean;
}

const bytesLabel = (n: number) => (n === 1 ? "байт" : "байта");

export default function Lab2Controls({
    byteCount,
    onByteCountChange,
    onGenerate,
    masks,
    selectedMaskId,
    onMaskChange,
    onLoadMask,
    onRefresh,
    isRefreshing,
}: Props) {
    return (
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
            <Typography gutterBottom>Маска из базы данных</Typography>
            <div className={styles.actions}>
                <FormControl size="small" className={styles.select}>
                    <InputLabel id="mask-select-label">Маска</InputLabel>
                    <Select
                        labelId="mask-select-label"
                        label="Маска"
                        value={selectedMaskId}
                        onChange={(e) => onMaskChange(e.target.value)}
                        disabled={masks.length === 0}
                    >
                        {masks.map((m) => (
                            <MenuItem key={m.id} value={m.id}>
                                {m.name} ({m.byteCount} {bytesLabel(m.byteCount)})
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Button
                    variant="contained"
                    startIcon={<StorageIcon />}
                    onClick={onLoadMask}
                    disabled={!selectedMaskId}
                >
                    Загрузить из БД
                </Button>
                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={onRefresh}
                    disabled={isRefreshing}
                >
                    {isRefreshing ? "Обновление…" : "Обновить список"}
                </Button>
            </div>

            <Typography sx={{ mt: 3 }} gutterBottom>
                Количество байт: {byteCount} ({byteCount * 8} бит)
            </Typography>
            {/* uncontrolled + key: перетаскивание не стирает шкалы, а смена byteCount извне сбрасывает позицию */}
            <Slider
                key={byteCount}
                className={styles.slider}
                defaultValue={byteCount}
                onChangeCommitted={(_, v) => onByteCountChange(v as number)}
                min={1}
                max={4}
                step={1}
                marks
                valueLabelDisplay="auto"
            />
            <div className={styles.actions}>
                <Button variant="contained" startIcon={<CasinoIcon />} onClick={onGenerate}>
                    Случайная шкала A
                </Button>
            </div>
        </Paper>
    );
}
