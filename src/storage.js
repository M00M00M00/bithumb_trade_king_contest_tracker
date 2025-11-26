import fs from "fs/promises";
import path from "path";
import { DATA_DIR } from "./constants.js";
import { isoWithKst, kstDateKey } from "./time.js";

const dataDirPath = path.join(process.cwd(), DATA_DIR);

async function ensureDataDir() {
  await fs.mkdir(dataDirPath, { recursive: true });
}

function snapshotPath(dateKey) {
  return path.join(dataDirPath, `${dateKey}.json`);
}

function sumVolumes(rows = []) {
  return rows.reduce((acc, row) => acc + (row.volume ?? 0), 0);
}

export async function saveSnapshot(rows, date = new Date()) {
  await ensureDataDir();
  const dateKey = kstDateKey(date);
  const payload = {
    dateKey,
    savedAt: new Date().toISOString(),
    savedAtKst: isoWithKst(date),
    leagueCount: rows.length,
    totalVolume: sumVolumes(rows),
    rows
  };
  await fs.writeFile(snapshotPath(dateKey), JSON.stringify(payload, null, 2), "utf8");
  return { dateKey, path: snapshotPath(dateKey), payload };
}

export async function readSnapshot(dateKey) {
  try {
    const raw = await fs.readFile(snapshotPath(dateKey), "utf8");
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

export async function listSnapshotKeys() {
  try {
    const entries = await fs.readdir(dataDirPath);
    return entries
      .filter((f) => f.endsWith(".json"))
      .map((f) => f.replace(".json", ""))
      .sort();
  } catch (err) {
    return [];
  }
}

export async function findLatestSnapshot(beforeDateKey) {
  const keys = await listSnapshotKeys();
  const candidates = beforeDateKey ? keys.filter((k) => k < beforeDateKey) : keys;
  const latest = candidates.pop();
  if (!latest) return null;
  const payload = await readSnapshot(latest);
  if (!payload) return null;
  return { dateKey: latest, payload };
}
