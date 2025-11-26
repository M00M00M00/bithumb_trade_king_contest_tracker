import { DEFAULT_HEADERS, LEAGUES } from "./constants.js";
import { TARGET_NICKNAME } from "./config.js";

function buildUrl(leagueId) {
  return `https://gw.bithumb.com/exchange/promotion/v1/rank-contest/aggregation/leagues/${leagueId}/top-rankers/realtime`;
}

export async function fetchLeague(leagueId) {
  const res = await fetch(buildUrl(leagueId), { headers: DEFAULT_HEADERS });
  if (!res.ok) {
    throw new Error(`league ${leagueId}: HTTP ${res.status}`);
  }
  const body = await res.json();
  const data = body?.data;
  const items = data?.rankAgrgInfos ?? [];
  const match = items.find((row) => row.nickname === TARGET_NICKNAME);
  const volume = match ? Number(match.rankAgrgValue) : null;
  const rank = match ? match.rank : null;
  return {
    leagueId,
    volume: Number.isFinite(volume) ? volume : null,
    rank: Number.isFinite(rank) ? rank : null,
    ts: data?.agrgDtm ?? null
  };
}

export async function fetchAllLeagues() {
  const results = await Promise.allSettled(LEAGUES.map((id) => fetchLeague(id)));
  return results.map((res, idx) => {
    if (res.status === "fulfilled") return res.value;
    return {
      leagueId: LEAGUES[idx],
      volume: null,
      rank: null,
      ts: null,
      error: res.reason?.message ?? "unknown error"
    };
  });
}
