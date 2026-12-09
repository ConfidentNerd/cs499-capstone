import { getMovingAverages } from "../src/lib/stats";
import type { WeightEntry } from "../src/types";

const DAY = 24 * 60 * 60 * 1000;

// O(n*k) as it recalculates every window from scratch
function getMovingAveragesNaive(entries: WeightEntry[], windowDays = 7): number[] {
    return entries.map((entry, right) => {
        let sum = 0;
        let count = 0;
        for (let i = right; i >= 0 && entries[i]!.recordedAt > entry.recordedAt - windowDays * DAY; i--) {
            sum += entries[i]!.weight;
            count++;
        }
        return sum / count;
    });
}

// 3 a day so 21-ish entries per window
function makeEntries(count: number): WeightEntry[] {
    return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        weight: 90 + Math.random() * 5,
        recordedAt: i * (DAY / 3),
    }));
}

function time(fn: () => void): number {
    fn();
    const start = performance.now();
    for (let i = 0; i < 10; i++) fn();
    return (performance.now() - start) / 10;
}

for (const count of [1_000, 10_000, 100_000]) {
    const entries = makeEntries(count);
    const naive = time(() => getMovingAveragesNaive(entries));
    const slidingWindow = time(() => getMovingAverages(entries));
    console.log(`${count} entries: naive ${naive.toFixed(2)} ms, sliding window ${slidingWindow.toFixed(2)} ms`);
}
