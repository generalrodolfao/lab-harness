import fs from "fs"; import path from "path";
const STATE = path.join(__dirname, "../../state.json");
export type SessionState = { lastSearch?: any; favoriteFlightId?: string; history: any[] };
export function loadState(): SessionState {
  try { return JSON.parse(fs.readFileSync(STATE,"utf-8")); } catch { return { history: [] }; }
}
export function saveState(s: SessionState) {
  fs.writeFileSync(STATE, JSON.stringify(s,null,2));
}
export function setFavorite(id: string) {
  const s = loadState(); s.favoriteFlightId = id; s.history.push({favorite:id, at: new Date().toISOString()}); saveState(s);
}
