import { createSim, type GroupId } from "./model";

export const live = createSim();

export const session = {
  mode: "local" as "local" | "sala",
  role: "aluno" as "aluno" | "professor" | "telao",
  group: "musculo" as GroupId,
  code: "",
  screen: "home" as "home" | "pick" | "join" | "play",
  note: "",
  localSound: false,
  dragging: false,
  token: "",
  owned: false,
  occupied: [] as GroupId[],
  epoch: 0,
  hostManual: new Set<GroupId>(),
};

export const locks: Partial<Record<GroupId, number>> = {};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeCode() {
  let s = "";
  for (let i = 0; i < 4; i += 1) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return s;
}

export function makeToken() { return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join(""); }
