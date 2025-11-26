import { KST_OFFSET_MINUTES } from "./constants.js";

export function toKst(date = new Date()) {
  const offsetMs = (KST_OFFSET_MINUTES + date.getTimezoneOffset()) * 60 * 1000;
  return new Date(date.getTime() + offsetMs);
}

export function kstDateKey(date = new Date()) {
  const kst = toKst(date);
  return kst.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function isoWithKst(date = new Date()) {
  return toKst(date).toISOString();
}
