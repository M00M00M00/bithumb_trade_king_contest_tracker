import { fetchAllLeagues } from "./fetcher.js";
import { mergeWithBaseline, totalsWithDelta } from "./compare.js";
import { findLatestSnapshot, readSnapshot, saveSnapshot } from "./storage.js";
import { kstDateKey } from "./time.js";

export async function fetchAndPersist() {
  const rows = await fetchAllLeagues();
  const { dateKey } = await saveSnapshot(rows);
  const baseline = await loadBaseline(dateKey);
  const baselineRows = baseline?.rows ?? [];
  const merged = mergeWithBaseline(rows, baselineRows);
  const totals = totalsWithDelta(rows, baselineRows);
  return {
    dateKey,
    rows: merged,
    totals,
    baselineDateKey: baseline?.dateKey ?? null
  };
}

export async function loadBaseline(currentDateKey = kstDateKey()) {
  const latest = await findLatestSnapshot(currentDateKey);
  if (!latest) return null;
  return { dateKey: latest.dateKey, ...latest.payload };
}

export async function loadSnapshot(dateKey = kstDateKey()) {
  const snapshot = await readSnapshot(dateKey);
  if (!snapshot) return null;
  const baseline = await loadBaseline(dateKey);
  const baselineRows = baseline?.rows ?? [];
  return {
    dateKey,
    rows: mergeWithBaseline(snapshot.rows, baselineRows),
    totals: totalsWithDelta(snapshot.rows, baselineRows),
    baselineDateKey: baseline?.dateKey ?? null
  };
}
