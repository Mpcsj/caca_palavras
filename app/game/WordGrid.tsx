"use client";

import { useEffect, useMemo, useState } from "react";
import { GridData, lineCells, readCells } from "./wordSearch";

type FoundEntry = {
  word: string;
  cells: [number, number][];
};

type Props = {
  grid: GridData;
  searchWords: string[];
  foundWords: FoundEntry[];
  onFound: (word: string, cells: [number, number][]) => void;
};

function cellKey(r: number, c: number) {
  return `${r}:${c}`;
}

export function WordGrid({ grid, searchWords, foundWords, onFound }: Props) {
  const [selected, setSelected] = useState<[number, number][]>([]);
  const [invalidPulse, setInvalidPulse] = useState(false);

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const f of foundWords) {
      for (const [r, c] of f.cells) set.add(cellKey(r, c));
    }
    return set;
  }, [foundWords]);

  const selectedSet = useMemo(() => {
    const set = new Set<string>();
    for (const [r, c] of selected) set.add(cellKey(r, c));
    return set;
  }, [selected]);

  useEffect(() => {
    if (selected.length < 2) return;
    const word = readCells(grid.letters, selected);
    const reversed = word.split("").reverse().join("");
    const target = searchWords.find(
      (w) => (w === word || w === reversed) &&
        !foundWords.some((f) => f.word === w),
    );
    if (target) {
      const cells =
        word === target ? selected : selected.slice().reverse();
      onFound(target, cells);
      setSelected([]);
    }
  }, [selected, grid.letters, searchWords, foundWords, onFound]);

  const handleCellClick = (r: number, c: number) => {
    setSelected((prev) => {
      if (prev.length === 0) return [[r, c]];

      const last = prev[prev.length - 1];
      if (last[0] === r && last[1] === c) {
        return prev.slice(0, -1);
      }

      const start = prev[0];
      const line = lineCells(start, [r, c]);
      if (line && line.length >= 2 && line.length <= grid.size) {
        return line;
      }

      setInvalidPulse(true);
      setTimeout(() => setInvalidPulse(false), 280);
      return [[r, c]];
    });
  };

  return (
    <div className="select-none">
      <div
        className="grid gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${grid.size}, minmax(0, 1fr))`,
        }}
      >
        {grid.letters.flatMap((row, r) =>
          row.map((letter, c) => {
            const key = cellKey(r, c);
            const isFound = foundCellSet.has(key);
            const isSelected = selectedSet.has(key);
            return (
              <button
                key={key}
                type="button"
                data-cell
                data-row={r}
                data-col={c}
                onClick={() => handleCellClick(r, c)}
                className={`
                  relative aspect-square rounded-md font-body font-semibold
                  transition-colors
                  ${
                    isFound && isSelected
                      ? invalidPulse
                        ? "bg-error text-on-error ring-2 ring-tertiary ring-offset-1 ring-offset-surface-container-lowest"
                        : "bg-primary text-on-primary ring-2 ring-tertiary ring-offset-1 ring-offset-surface-container-lowest"
                      : isFound
                        ? "bg-tertiary text-on-tertiary"
                        : isSelected
                          ? invalidPulse
                            ? "bg-error text-on-error"
                            : "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                  }
                `}
                style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.1rem)" }}
              >
                {letter}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}
