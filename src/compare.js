export function mergeWithBaseline(currentRows, baselineRows = []) {
  const baselineMap = new Map(baselineRows.map((r) => [r.leagueId, r]));
  return currentRows.map((row) => {
    const base = baselineMap.get(row.leagueId) ?? null;
    const deltaVolume =
      row.volume != null && base?.volume != null ? row.volume - base.volume : null;
    const deltaRank =
      row.rank != null && base?.rank != null ? base.rank - row.rank : null; // positive means rank improved
    return { ...row, baseline: base, deltaVolume, deltaRank };
  });
}

export function sumVolumes(rows = []) {
  return rows.reduce((acc, row) => acc + (row.volume ?? 0), 0);
}

export function totalsWithDelta(currentRows, baselineRows = []) {
  const currentTotal = sumVolumes(currentRows);
  const baselineTotal = sumVolumes(baselineRows);
  return {
    currentTotal,
    baselineTotal,
    deltaTotal: currentTotal - baselineTotal
  };
}
