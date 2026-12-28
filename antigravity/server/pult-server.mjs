// SunoForge by sanic732, Apache License 2.0. The local server of the Pult: it draws the panel and the cards, keeps their data on this computer and makes no network requests.

// src/pult-server.ts
import crypto from "node:crypto";
import fs3 from "node:fs";
import path4 from "node:path";
import { fileURLToPath } from "node:url";

// src/mcp.ts
var text = (o = {}) => ({ type: "string", ...o });
var oneOf = (list, description) => ({ ...description ? { description } : {}, type: "string", enum: [...list] });
var orNull = (one, description) => ({ ...description ? { description } : {}, anyOf: [one, { type: "null" }] });
var object = (properties, required = []) => ({ type: "object", properties, ...required.length ? { required } : {} });
var kind = (v) => v === null ? "null" : Array.isArray(v) ? "array" : typeof v === "undefined" ? "nothing" : typeof v;
function fit(schema, value, at, bad, hints = {}) {
  const no = (what) => {
    bad.push(at ? `${what} at ${at}` : what);
    return void 0;
  };
  if (schema.anyOf) {
    const tries = schema.anyOf.map((one) => {
      const wrong = [];
      return { wrong, out: fit(one, value, at, wrong, hints) };
    }), good = tries.find((t) => !t.wrong.length);
    if (good) return good.out;
    bad.push(...tries[0].wrong);
    return void 0;
  }
  const is = kind(value), want = schema.type === void 0 ? null : [schema.type].flat();
  if (want && !want.includes(is)) return no(`expected ${want.join(" or ")}, received ${is}`);
  if (typeof value === "string") {
    if (schema.enum && !schema.enum.includes(value)) return no(`expected one of ${schema.enum.join(", ")}`);
    if (schema.minLength !== void 0 && value.length < schema.minLength) return no(`expected at least ${schema.minLength} characters`);
    if (schema.maxLength !== void 0 && value.length > schema.maxLength) return no(`expected at most ${schema.maxLength} characters`);
    if (schema.pattern !== void 0 && !new RegExp(schema.pattern).test(value)) return no(hints[at] || `expected the form ${schema.pattern}`);
  }
  if (typeof value === "number" && (!Number.isFinite(value) || schema.minimum !== void 0 && value < schema.minimum)) return no(schema.minimum === void 0 ? "expected a number" : `expected a number of at least ${schema.minimum}`);
  if (Array.isArray(value)) {
    if (schema.minItems !== void 0 && value.length < schema.minItems) return no(`expected at least ${schema.minItems} items`);
    if (schema.maxItems !== void 0 && value.length > schema.maxItems) return no(`expected at most ${schema.maxItems} items`);
    return schema.items ? value.map((x, i) => fit(schema.items, x, `${at}[${i}]`, bad, hints)) : value;
  }
  if (is === "object" && (schema.properties || schema.additionalProperties)) {
    const given = value, out = {}, below = (k) => at ? `${at}.${k}` : k;
    for (const [k, one] of Object.entries(schema.properties || {})) {
      if (given[k] !== void 0 && Object.hasOwn(given, k)) out[k] = fit(one, given[k], below(k), bad, hints);
      else if (schema.required?.includes(k)) bad.push(`missing: ${below(k)}`);
    }
    if (schema.additionalProperties) for (const [k, v] of Object.entries(given)) {
      if (schema.properties?.[k] || k === "__proto__") continue;
      if (schema.propertyNames) fit(schema.propertyNames, k, below(k.slice(0, 40)), bad, hints);
      out[k] = fit(schema.additionalProperties, v, below(k), bad, hints);
    }
    return out;
  }
  return value;
}
var VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"];
var RpcError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
  code;
};
var StdioServer = class {
  constructor(info) {
    this.info = info;
  }
  info;
  tools = /* @__PURE__ */ new Map();
  resources = /* @__PURE__ */ new Map();
  stopped = /* @__PURE__ */ new Set();
  // requests the app has taken back: they get no answer
  open = /* @__PURE__ */ new Set();
  /** Tools this app must not see; asked at every list and every call. */
  hidden = () => false;
  /** What the app says of itself in its first message. */
  greeted = () => {
  };
  tool(name, tool, run) {
    this.tools.set(name, { ...tool, run });
  }
  resource(uri, resource) {
    this.resources.set(uri, resource);
  }
  async answer(method, params) {
    switch (method) {
      case "initialize":
        this.greeted(params);
        return { protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0], capabilities: { resources: { listChanged: true }, tools: { listChanged: true } }, serverInfo: this.info };
      case "ping":
        return {};
      case "tools/list":
        return { tools: [...this.tools].filter(([name]) => !this.hidden(name)).map(([name, t]) => ({ name, title: t.title, description: t.description, inputSchema: { $schema: "http://json-schema.org/draft-07/schema#", ...t.inputSchema }, execution: { taskSupport: "forbidden" }, _meta: t._meta })) };
      case "tools/call":
        return this.call(params);
      case "resources/list":
        return { resources: [...this.resources].map(([uri, r]) => ({ uri, name: r.name, mimeType: r.mimeType, description: r.description, _meta: r._meta })) };
      case "resources/templates/list":
        return { resourceTemplates: [] };
      case "resources/read": {
        const uri = String(params?.uri ?? ""), r = this.resources.get(uri);
        if (!r) throw new RpcError(-32602, `Resource ${uri} not found`);
        return { contents: [{ uri, mimeType: r.mimeType, text: r.read(), _meta: r._meta }] };
      }
      default:
        throw new RpcError(-32601, "Method not found");
    }
  }
  /** A wrong call is a result with isError: so the model reads what was wrong and can mend it. */
  async call(params) {
    const failed = (words) => ({ content: [{ type: "text", text: words }], isError: true });
    if (typeof params?.name !== "string") throw new RpcError(-32602, "tools/call needs the name of a tool");
    const t = this.tools.get(params.name);
    if (!t || this.hidden(params.name)) return failed(`Tool ${params.name} not found`);
    const bad = [], args = fit(t.inputSchema, params.arguments ?? {}, "", bad, t.hints);
    if (bad.length) return failed(`Invalid arguments for tool ${params.name}: ${bad.join("; ")}`);
    try {
      return await t.run(args);
    } catch (e) {
      return failed(String(e?.message || e));
    }
  }
  async take(line) {
    let m;
    try {
      m = JSON.parse(line);
    } catch {
      return;
    }
    if (!m || typeof m !== "object" || m.jsonrpc !== "2.0" || typeof m.method !== "string") return;
    if (m.id === void 0 || m.id === null) {
      if (m.method === "notifications/cancelled" && this.open.has(m.params?.requestId)) this.stopped.add(m.params.requestId);
      return;
    }
    this.open.add(m.id);
    let out;
    try {
      out = { result: await this.answer(m.method, m.params) };
    } catch (e) {
      out = { error: { code: e instanceof RpcError ? e.code : -32603, message: String(e?.message || e) } };
    }
    this.open.delete(m.id);
    if (this.stopped.delete(m.id)) return;
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: m.id, ...out }) + "\n");
  }
  /** Reads until the app closes the pipe; what is still being answered then is finished first. */
  start() {
    const parts2 = [];
    process.stdin.on("data", (chunk) => {
      let from = 0;
      for (let n = chunk.indexOf(10); n >= 0; n = chunk.indexOf(10, from)) {
        parts2.push(chunk.subarray(from, n));
        from = n + 1;
        const line = Buffer.concat(parts2).toString("utf8").trim();
        parts2.length = 0;
        if (line) void this.take(line);
      }
      if (from < chunk.length) parts2.push(chunk.subarray(from));
    });
    process.stdout.on("error", () => process.exit(0));
  }
};

// src/lyria.ts
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
var LYRIA_PRICE = { "lyria-4": 0.1, "lyria-3-clip-preview": 0.04 };
var SILENT_AFTER = 20 * 6e4;
var STILL = 1500;
var ID = /^ly[a-z0-9]{4,14}$/;
var fileOf = (dir) => path.join(dir, "lyria.json");
var workOf = (dir) => path.join(dir, "lyria");
var slash = (p) => p.replace(/\\/g, "/");
function readLyria(dir) {
  try {
    const s = JSON.parse(fs.readFileSync(fileOf(dir), "utf8"));
    return { prompt: s.prompt, songs: Array.isArray(s.songs) ? s.songs : [] };
  } catch {
    return { songs: [] };
  }
}
var lyriaFile = fileOf;
function findTool(env = process.env) {
  const win = process.platform === "win32", name = win ? "gemini-api.exe" : "gemini-api", home = os.homedir();
  const dirs = [env.GEMINI_INSTALL_DIR, ...String(env.PATH || env.Path || "").split(path.delimiter), win ? path.join(env.LOCALAPPDATA || path.join(home, "AppData", "Local"), "Programs", "gemini-api") : path.join(home, ".local", "bin"), win ? "" : "/usr/local/bin", win ? "" : "/opt/homebrew/bin", path.join(home, "go", "bin")];
  for (const d of dirs) if (d) {
    const f = path.join(d.replace(/^"|"$/g, ""), name);
    try {
      if (fs.statSync(f).isFile()) return f;
    } catch {
    }
  }
  return "";
}
var parts = (dir, id) => {
  const w = workOf(dir);
  return { body: path.join(w, id + ".body.json"), sound: path.join(w, id + ".mp3"), answer: path.join(w, id + ".answer.json"), error: path.join(w, id + ".error.txt") };
};
function newOrder(dir, store, o) {
  if (!ID.test(o.id)) throw new Error("bad id");
  if (!(o.model in LYRIA_PRICE)) throw new Error("no such model");
  if (store.songs.some((s) => s.id === o.id)) throw new Error("This order was given already.");
  const parent = o.parent ? store.songs.find((s) => s.id === o.parent) : void 0;
  if (o.parent && !parent?.interaction) throw new Error("Google keeps nothing of that song to go on from.");
  const p = parts(dir, o.id);
  fs.mkdirSync(workOf(dir), { recursive: true });
  fs.writeFileSync(p.body, JSON.stringify({ input: o.prompt, ...parent ? { previous_interaction_id: parent.interaction } : {} }), "utf8");
  const song = { id: o.id, title: o.title, model: o.model, prompt: o.prompt, at: Date.now(), status: "making", ...parent ? { parent: parent.id } : {} };
  store.songs.unshift(song);
  const tool = findTool(), q = (f, lead = "") => {
    const s = lead + slash(f);
    return s.includes("'") ? `"${s}"` : `'${s}'`;
  }, run = !tool ? "gemini-api" : process.platform === "win32" ? "& " + q(tool) : q(tool);
  return { song, command: `${run} music --body ${q(p.body, "@")} -m ${o.model} --out ${q(p.sound)} -o json --no-interactive > ${q(p.answer)} 2> ${q(p.error)}` };
}
function readShell(file) {
  let b;
  try {
    b = fs.readFileSync(file);
  } catch {
    return "";
  }
  return (b[0] === 255 && b[1] === 254 ? b.subarray(2).toString("utf16le") : b.toString("utf8").replace(/^\uFEFF/, "")).trim();
}
var soundKind = (file) => {
  try {
    const f = fs.openSync(file, "r"), b = Buffer.alloc(12);
    fs.readSync(f, b, 0, 12, 0);
    fs.closeSync(f);
    return b.toString("latin1", 0, 3) === "ID3" || b[0] === 255 && (b[1] & 224) === 224 ? "audio/mpeg" : b.toString("latin1", 0, 4) === "RIFF" ? "audio/wav" : "";
  } catch {
    return "";
  }
};
function errorWords(raw) {
  const auth = /authentication_error|ACCESS_DENIED|API key not valid|api[-_ ]?key/i.test(raw) ? "no_key: " : "", from = raw.indexOf("{");
  if (from >= 0) try {
    const e = JSON.parse(raw.slice(from, raw.lastIndexOf("}") + 1));
    const m = String(e?.error?.message || e?.message || "");
    if (m) return (auth || (e.exit_code === 3 ? "no_key: " : "")) + m.slice(0, 400);
  } catch {
  }
  return auth + raw.replace(/\s+/g, " ").slice(0, 400);
}
function shelf(dir) {
  const own = process.env.SUNOFORGE_MUSIC_DIR || path.join(os.homedir(), "Music");
  try {
    if (fs.statSync(own).isDirectory()) return path.join(own, "SunoForge");
  } catch {
  }
  return path.join(workOf(dir), "songs");
}
function nameFor(folder, title, ext) {
  const base = (title.normalize("NFC").replace(/[<>:"/\\|?*\u0000-\u001f]/g, " ").replace(/\s+/g, " ").replace(/[. ]+$/, "").trim() || "Lyria").slice(0, 80).trim(), safe = /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(base) ? base + " song" : base;
  for (let n = 1; ; n++) {
    const f = path.join(folder, safe + (n > 1 ? ` (${n})` : "") + ext);
    if (!fs.existsSync(f)) return f;
  }
}
function settleLyria(dir, store, told) {
  let news = false;
  for (const s of store.songs) {
    if (s.status !== "making" && s.status !== "silent" && !(s.status === "error" && told?.id === s.id && !told.error)) continue;
    const p = parts(dir, s.id), kind2 = soundKind(p.sound);
    let st = null;
    try {
      st = fs.statSync(p.sound);
    } catch {
    }
    if (kind2 && st && st.size > 8e3 && Date.now() - st.mtimeMs > STILL) {
      let a = {};
      try {
        a = JSON.parse(readShell(p.answer));
      } catch {
        if (Date.now() - st.mtimeMs < 2e4 && !told) continue;
      }
      const folder = shelf(dir);
      fs.mkdirSync(folder, { recursive: true });
      const to = nameFor(folder, s.title, kind2 === "audio/wav" ? ".wav" : ".mp3");
      try {
        fs.renameSync(p.sound, to);
      } catch {
        fs.copyFileSync(p.sound, to);
        fs.rmSync(p.sound, { force: true });
      }
      Object.assign(s, { status: "done", file: to, bytes: st.size, mime: kind2, error: void 0, ...typeof a?.response_id === "string" && a.response_id ? { interaction: a.response_id } : {} });
      news = true;
      continue;
    }
    const failed = readShell(p.error), said = told?.id === s.id ? told.error : "";
    if (!st && (said || /"exit_code"|error/i.test(failed))) {
      s.status = "error";
      s.error = failed ? errorWords(failed) : String(said).slice(0, 400);
      news = true;
      continue;
    }
    if (s.status === "making" && Date.now() - s.at > SILENT_AFTER) {
      s.status = "silent";
      news = true;
    }
  }
  return news;
}
var PIECE = 48e4;
function soundPiece(store, id, from) {
  const s = store.songs.find((x) => x.id === id);
  if (!s?.file) return null;
  try {
    const size = fs.statSync(s.file).size, f = fs.openSync(s.file, "r"), b = Buffer.alloc(Math.max(0, Math.min(PIECE, size - from)));
    fs.readSync(f, b, 0, b.length, from);
    fs.closeSync(f);
    return { data: b.toString("base64"), size, mime: s.mime || "audio/mpeg" };
  } catch {
    return null;
  }
}
var forPage = (store) => ({ os: process.platform, tool: Boolean(findTool()), prices: LYRIA_PRICE, prompt: store.prompt || null, songs: store.songs.map((s) => ({ ...s, file: s.file ? slash(s.file) : "", gone: Boolean(s.file && !fs.existsSync(s.file)), interaction: void 0, editable: Boolean(s.interaction) })) });

// src/suno-files.ts
import fs2 from "node:fs";
import os3 from "node:os";
import path3 from "node:path";

// src/data-dir.ts
import os2 from "node:os";
import path2 from "node:path";
var HOST = process.argv.includes("--host=grok") ? "grok" : "antigravity";
function resolveDataDir() {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--data-dir=")) {
      const val = arg.slice("--data-dir=".length).trim();
      if (val && !val.includes("${PLUGIN_DATA}")) return val;
    }
  }
  if (HOST === "grok") return path2.join(os2.homedir(), ".sunoforge", "grok-build");
  if (process.env.PLUGIN_DATA && !process.env.PLUGIN_DATA.includes("${PLUGIN_DATA}")) return process.env.PLUGIN_DATA;
  return path2.join(os2.homedir(), ".gemini", "config", "plugin-data", "sunoforge");
}

// src/suno-files.ts
var MAX_FILE = 8 * 1024 * 1024;
var LOG_LAG = 1e4;
var UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
function keyOf(tool, args = {}) {
  const sort = (v) => Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().filter((k) => v[k] !== void 0).map((k) => [k, sort(v[k])])) : v;
  return tool + " " + JSON.stringify(sort(args || {}));
}
var KEPT = "answers";
function brainDirs(dataDir) {
  if (HOST === "grok") {
    const kept = path3.join(dataDir, KEPT);
    return fs2.existsSync(kept) ? [kept] : [];
  }
  const own = process.env.SUNOFORGE_BRAIN_DIR;
  const list = own ? [own] : [path3.resolve(dataDir, "..", "..", "brain"), path3.join(os3.homedir(), ".gemini", "antigravity", "brain"), path3.join(os3.homedir(), ".gemini", "antigravity-cli", "brain")];
  return [...new Set(list)].filter((d) => {
    try {
      return fs2.statSync(d).isDirectory();
    } catch {
      return false;
    }
  });
}
var SONG_LISTS = ["library-list", "library-search", "library-liked", "playlists-list-clips", "albums-list-clips"];
var LISTS = { "playlists-list": "playlists", "workspaces-list": "workspaces", "voices-list": "voices", "custom-models-list": "custom_models", "albums-list": "albums", "visuals-library": "jobs" };
var ORDERS = ["audio-create", "audio-covers-create", "audio-extensions-create", "speech-create", "sounds-create"];
var SLOW = ["audio-analysis", "audio-lyrics-alignment", "audio-listen", "audio-listen-wait"];
var TOOLS = [...SONG_LISTS, ...Object.keys(LISTS), ...ORDERS, ...SLOW, "account-usage", "audio-costs", "audio-retrieve", "audio-wait"];
var isKnown = (tool) => TOOLS.includes(tool);
var isOrder = (tool) => ORDERS.includes(tool);
var atSuno = (u) => /^https:\/\/([\w-]+\.)*suno\.(com|ai)\//i.test(String(u || ""));
var isSong = (c) => Boolean(c && UUID.test(String(c.id || "")) && [c.song_url, c.audio_url, c.cover_image_url, c.image_url].some(atSuno));
function shapeOf(d, named = false) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return "";
  if (d.suno_account || Array.isArray(d.allowed_models) && Array.isArray(d.features)) return "account-usage";
  if (d.two_stem_split || d.twelve_stem_split || d.midi_transcription) return "audio-costs";
  if (Array.isArray(d.clip_ids)) return "order";
  if (Array.isArray(d.clips) && d.clips.some((c) => named ? c && c.id : isSong(c))) return "clips";
  if (Array.isArray(d.items)) return (named ? d.items.every((i) => i && i.id) : d.items.length && d.items.every(isSong)) ? "songs" : "";
  for (const [tool, k] of Object.entries(LISTS)) if (Array.isArray(d[k])) return tool;
  if (Array.isArray(d.words) && !d.metadata) return "audio-lyrics-alignment";
  if (Array.isArray(d.beats) || Array.isArray(d.sections) || d.bpm != null && d.key != null) return "audio-analysis";
  if (typeof d.answer === "string") return "audio-listen";
  if (UUID.test(String(d.id || "")) && d.metadata && typeof d.metadata === "object" && d.status && (named || isSong(d))) return "clip";
  return "";
}
function refusalOf(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return "";
  const e = d.error;
  if (d.isError !== true && (!e || d.id || ["items", "clips", "clip_ids", ...Object.values(LISTS)].some((k) => Array.isArray(d[k])))) return "";
  const words = [d.status_code, d.statusCode, d.code, ...e && typeof e === "object" ? [e.status, e.code, e.type, e.message] : [e], d.message, ...Array.isArray(d.content) ? d.content.map((c) => c?.text) : []];
  return [...new Set(words.filter((w) => typeof w === "string" && w || typeof w === "number").map(String))].join(": ").slice(0, 1e3) || "error";
}
var orderIds = (d) => [...new Set([].concat(d?.clip_ids || [], (d?.clips || []).map((c) => c?.id), UUID.test(String(d?.id || "")) ? d.id : []).filter((x) => typeof x === "string" && x))];
function hasShape(tool, d, named = true) {
  if (!d || typeof d !== "object" || Array.isArray(d) || refusalOf(d)) return false;
  const s = shapeOf(d, named), as = tool === "audio-listen-wait" ? "audio-listen" : tool;
  if (SONG_LISTS.includes(tool)) return s === "songs";
  if (LISTS[tool]) return s === tool;
  if (ORDERS.includes(tool)) return orderIds(d).length > 0;
  if (tool === "audio-retrieve" || tool === "audio-wait") return s === "clip" || s === "clips";
  return named ? !s || s === as : s === as;
}
function sense(args = {}) {
  const out = {};
  for (const [k, v] of Object.entries(args || {})) if (v != null && v !== false && v !== "" && k !== "limit" && !(k === "collection" && v === "own")) out[k] = typeof v === "object" ? v : String(v).replace(/\s+/g, " ").trim();
  return out;
}
var sameArgs = (a, b) => keyOf("", sense(a)) === keyOf("", sense(b));
var NOBODY = { keys: [], ids: [] };
var keysOf = (r) => r.spend ? r.calls.map((c) => String(c.args?.idempotency_key || "")).filter(Boolean) : [];
var sameOrder = (a, b) => keysOf(a).some((k) => keysOf(b).includes(k));
var pressedBefore = (req, all) => all.filter((r) => r.id !== req.id && sameOrder(r, req));
function othersOf(req, all) {
  const list = all.filter((r) => r.spend && r.id !== req.id && !sameOrder(r, req));
  return { keys: list.flatMap(keysOf), ids: list.flatMap((r) => Object.values(r.done).flatMap(orderIds)) };
}
function isSlip(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length] <= Math.max(a.length, b.length) / 4;
}
var KIN = ["own", "copy", "twin"];
function kinOf(call, said, data, others) {
  if (call.tool !== said.tool) return "";
  const { idempotency_key: asked, ...rest } = call.args || {}, { idempotency_key: given, ...other } = said.args || {};
  if (asked && given && String(asked) === String(given)) return "own";
  if (!sameArgs(rest, other) || others.keys.includes(String(given || "")) || orderIds(data).some((i) => others.ids.includes(i))) return "";
  return !asked || !given ? "own" : isSlip(String(asked), String(given)) ? "copy" : "twin";
}
var sameCall = (call, said, data, others, kin = ["own", "copy"]) => ORDERS.includes(call.tool) ? kin.includes(kinOf(call, said, data, others)) : call.tool === said.tool && sameArgs(call.args, said.args);
function fits(call, data, said, heard = [], others = NOBODY, kin) {
  if (said) {
    if (call.tool === "audio-listen" && said.tool === "audio-listen-wait") return heard.includes(String(said.args?.id ?? data?.id)) && hasShape(said.tool, data);
    if (call.tool === "audio-retrieve" && said.tool === "audio-wait") return hasShape(said.tool, data) && data.id === call.args.id;
    return sameCall(call, said, data, others, kin) && fitsNamed(call, data);
  }
  if (ORDERS.includes(call.tool) || !hasShape(call.tool, data, false)) return false;
  if (call.tool === "audio-listen" && data.question !== void 0) return sameArgs({ q: data.question }, { q: call.args.question });
  return call.tool !== "audio-retrieve" || data.id === call.args.id;
}
var fitsNamed = (call, data) => hasShape(call.tool, data) && (call.tool !== "audio-retrieve" || data.id === call.args.id);
var isFinal = (tool, d) => !(d && typeof d === "object" && d.status === "processing" && SLOW.includes(tool));
var parsed = /* @__PURE__ */ new Map();
function readAnswer(file, at, size) {
  const hit = parsed.get(file);
  if (hit && hit.at === at) return hit.data;
  let data = null;
  if (size > 1 && size < MAX_FILE) {
    try {
      const s = fs2.readFileSync(file, "utf8").trim();
      if (s[0] === "{") data = JSON.parse(s);
    } catch {
      data = null;
    }
  }
  if (parsed.size > 400) parsed.clear();
  parsed.set(file, { at, data });
  return data;
}
var unquote = (v) => {
  if (typeof v !== "string") return v;
  try {
    const x = JSON.parse(v);
    return typeof x === "string" ? unquoteOnce(x) : x;
  } catch {
    return v;
  }
};
var unquoteOnce = (s) => {
  if (!/^[[{"]/.test(s)) return s;
  try {
    return JSON.parse(s);
  } catch {
    return s;
  }
};
function callsOfLog(text2) {
  const out = /* @__PURE__ */ new Map();
  for (const line of text2.split("\n")) {
    if (!line.includes('"tool_calls"')) continue;
    let o;
    try {
      o = JSON.parse(line);
    } catch {
      continue;
    }
    const at = Number(o.step_index);
    if (!Number.isFinite(at) || !Array.isArray(o.tool_calls)) continue;
    o.tool_calls.forEach((c, j) => {
      if (!c?.name) return;
      if (c.name !== "call_mcp_tool") {
        out.set(at + 1 + j, { server: "", tool: "app:" + c.name, args: {} });
        return;
      }
      const a = c.args || c.arguments || {}, args = unquote(a.Arguments);
      out.set(at + 1 + j, { server: String(unquote(a.ServerName) || ""), tool: String(unquote(a.ToolName) || ""), args: args && typeof args === "object" ? args : {} });
    });
  }
  return out;
}
function recentAnswers(dirs, since) {
  if (HOST === "grok") return dirs.flatMap((dir) => keptAnswers(dir, since)).sort((a, b) => b.at - a.at);
  const talks = [];
  for (const root of dirs) for (const name of safeList(root)) {
    const dir = path3.join(root, name, ".system_generated");
    try {
      const at = fs2.statSync(path3.join(dir, "steps")).mtimeMs;
      if (at >= since - 6e4) talks.push({ dir, at });
    } catch {
    }
  }
  const out = [];
  for (const { dir } of talks.sort((a, b) => b.at - a.at).slice(0, 4)) {
    const steps = safeList(path3.join(dir, "steps")).map(Number).filter(Number.isFinite).sort((a, b) => b - a).slice(0, 120);
    let log;
    for (const n of steps) {
      const file = path3.join(dir, "steps", String(n), "output.txt");
      let st;
      try {
        st = fs2.statSync(file);
      } catch {
        continue;
      }
      if (st.mtimeMs < since) continue;
      const data = readAnswer(file, st.mtimeMs, st.size);
      if (!data) continue;
      if (log === void 0) {
        try {
          log = callsOfLog(fs2.readFileSync(path3.join(dir, "logs", "transcript_full.jsonl"), "utf8"));
        } catch {
          log = null;
        }
      }
      const said = log?.get(n);
      if (said ? /pult/i.test(said.server) || !isKnown(said.tool) : !shapeOf(data)) continue;
      out.push({ data, at: st.mtimeMs, file, step: n, said: said ? { tool: said.tool, args: said.args } : void 0, early: !said && log !== null && Date.now() - st.mtimeMs < LOG_LAG });
    }
  }
  return out.sort((a, b) => b.at - a.at);
}
function keptAnswers(dir, since) {
  const names = safeList(dir).filter((f) => f.endsWith(".json") && Number(f.split("-")[0]) >= since).sort().reverse().slice(0, 200), out = [];
  for (const name of names) {
    const file = path3.join(dir, name), at = Number(name.split("-")[0]);
    let size = 0;
    try {
      size = fs2.statSync(file).size;
    } catch {
      continue;
    }
    const x = readAnswer(file, at, size);
    if (x?.data && isKnown(x.tool)) out.push({ data: x.data, at, file, step: at, said: { tool: x.tool, args: x.args || {} }, early: false });
  }
  return out;
}
function safeList(dir) {
  try {
    return fs2.readdirSync(dir);
  } catch {
    return [];
  }
}
var made = (s) => Date.parse(s?.created_at) || 0;
function mergeSong(old, now) {
  if (!old) return now;
  const out = { ...old };
  for (const [k, v] of Object.entries(now)) if (v !== void 0 && k !== "metadata") out[k] = v;
  out.metadata = { ...old.metadata || {}, ...Object.fromEntries(Object.entries(now.metadata || {}).filter(([, v]) => v != null)) };
  return out;
}
var HOUR = 36e5;
var unlisted = (s, at) => Boolean(s.status) && !["complete", "error"].includes(s.status) && at - made(s) < HOUR;
var seenAt = (store, id) => store.seen?.[id] ?? store.at?.songs ?? 0;
function blend(store, known, c, at) {
  store.seen = store.seen || {};
  if (at <= (known ? seenAt(store, c.id) : store.seen[c.id] ?? -1)) return known ? mergeSong(c, known) : c;
  store.seen[c.id] = at;
  return mergeSong(known, c);
}
var GROUPS = { "playlists-list": "playlists", "workspaces-list": "workspaces", "albums-list": "albums", "voices-list": "voices", "custom-models-list": "customModels" };
function putAnswer(store, call, data, at, sure = true) {
  const { tool } = call, a = call.args || {};
  if (!hasShape(tool, data)) return "";
  store.results = store.results || {};
  store.clips = store.clips || {};
  store.at = store.at || {};
  const plain = Object.keys(sense(a)).every((k) => k === "cursor"), mark = String(a.cursor || "");
  let part = "results";
  const older = (k) => (store.at[k] || 0) >= at;
  if (tool === "account-usage") {
    if (older("usage")) return "";
    store.usage = data;
    store.at.usage = at;
    return "usage";
  }
  if (tool === "audio-costs") {
    if (older("costs")) return "";
    store.costs = data;
    store.at.costs = at;
    return "costs";
  }
  if (tool === "library-list" && plain) return putLibrary(store, mark, data, at, sure);
  if (GROUPS[tool] && plain) {
    const field = GROUPS[tool], list = data[LISTS[tool]], had = store[field] || [];
    store.next = store.next || {};
    if (!older(field) && (!mark || mark === String(store.next[field] ?? ""))) {
      store[field] = mark ? had.filter((x) => !list.some((y) => y.id === x.id)).concat(list) : list;
      store.next[field] = data.next_cursor || null;
      store.at[field] = at;
      part = field;
    }
    if (!mark) return part === field ? field : "";
  }
  if (tool === "audio-retrieve" || tool === "audio-wait") return addSongs(store, clipsOf(data), at);
  if (ORDERS.includes(tool) || tool === "audio-listen-wait" || SLOW.includes(tool) && data.status === "error") return "";
  if (Array.isArray(data.items)) for (const c of data.items) keepSong(store, c, at);
  const key = keyOf(tool, a);
  if ((store.results[key]?.at || 0) > at || at < (store.at.sync || 0)) return part === "results" ? "" : part;
  store.results[key] = { at, data };
  const all = Object.entries(store.results);
  if (all.length > 80) for (const [k] of all.sort((x, y) => x[1].at - y[1].at).slice(0, all.length - 80)) delete store.results[k];
  return part;
}
function putLibrary(store, cursor, data, at, sure) {
  const page = data.items, had = store.songs || [], next = data.next_cursor || null;
  if (cursor ? cursor !== String(store.songsCursor) || at <= (store.at.songs || 0) : !sure && had.length) return addSongs(store, page, at);
  if (!cursor && (store.at.songs || 0) >= at) return "";
  const byId = new Map(had.map((s) => [s.id, s])), ids = new Set(page.map((s) => s.id)), days = page.map(made).filter(Boolean), last = days.length ? Math.min(...days) : Infinity;
  let rest = had.filter((s) => !ids.has(s.id)), young = [];
  const now = page.map((s) => blend(store, byId.get(s.id) || store.clips[s.id], s, at));
  if (!cursor) {
    young = rest.filter((s) => (!next || made(s) > last) && (unlisted(s, at) || seenAt(store, s.id) > at));
    rest = next ? rest.filter((s) => made(s) <= last) : [];
    const was = store.newest ?? made(had[0]), meets = page.some((s) => byId.has(s.id) && made(s) <= was);
    if (!rest.length) {
      store.songsCursor = next;
      delete store.songsGap;
    } else if (store.songsCursor === void 0 || !meets) {
      store.songsGap = { at: last, cursor: store.songsGap ? void 0 : store.songsCursor };
      store.songsCursor = next;
    }
    store.newest = Math.max(0, ...days);
    store.at.songs = at;
  } else {
    const gap = store.songsGap;
    if (!next && page.length) rest = rest.filter((s) => made(s) >= last);
    if (gap && gap.cursor !== void 0 && page.some((s) => byId.has(s.id) && made(s) < gap.at)) {
      store.songsCursor = gap.cursor;
      delete store.songsGap;
    } else {
      store.songsCursor = next;
      if (gap) {
        gap.at = Math.min(gap.at, last);
        if (!next) delete store.songsGap;
      }
    }
  }
  store.songs = now.concat(young, rest).sort((x, y) => made(y) - made(x));
  return "songs";
}
var face = (s) => JSON.stringify([s.title, s.status, s.liked, s.visibility, s.metadata?.duration, s.metadata?.style]);
var clipsOf = (d) => Array.isArray(d?.clips) ? d.clips : shapeOf(d, true) === "clip" ? [d] : [];
function keepSong(store, c, at) {
  if (!c || !c.id) return false;
  const songs = store.songs || [], i = songs.findIndex((s) => s.id === c.id);
  if (i < 0) {
    store.clips[c.id] = blend(store, store.clips[c.id], c, at);
    return false;
  }
  const next = blend(store, songs[i], c, at), news = face(next) !== face(songs[i]);
  songs[i] = next;
  return news;
}
function addSongs(store, clips, at, ordered = false) {
  let changed = "results";
  const songs = store.songs || [], me = store.handle || songs.find((s) => s.handle)?.handle;
  store.clips = store.clips || {};
  if (store.songs && store.newest === void 0) store.newest = made(songs[0]);
  const read = store.at?.songs || 0, own = (c) => !me || !c.handle || c.handle === me, fresh = (c) => at > (store.seen?.[c.id] ?? -1) && (unlisted(c, Math.max(at, read)) || at > read && made(c) >= store.newest);
  for (const c of clips) {
    if (!c || !c.id || c.error) continue;
    if (songs.some((s) => s.id === c.id)) {
      if (keepSong(store, c, at)) changed = "songs";
    } else if (store.songs && (ordered || own(c) && fresh(c))) {
      songs.push(blend(store, store.clips[c.id], c, at));
      delete store.clips[c.id];
      changed = "songs";
    } else keepSong(store, c, at);
  }
  songs.sort((x, y) => made(y) - made(x));
  return changed;
}
var callKey = (c) => keyOf(c.tool, c.args);
var missing = (req) => req.calls.filter((c) => !req.done[callKey(c)] && !(req.failed || {})[callKey(c)]);
var isPlaced = (req) => req.spend && req.calls.some((c) => req.done[callKey(c)]);
function settle(req, store, call, data, at, sure = true) {
  req.done[callKey(call)] = data;
  if (req.failed) delete req.failed[callKey(call)];
  if (req.spend && req.error) {
    req.note = req.error;
    req.error = "";
  }
  putAnswer(store, call, data, at, sure);
  if (req.spend) takeClips(req, store, [{ data, at }]);
  if (req.calls.length > 1 && call.tool === "library-list" && !Object.keys(sense(call.args)).length) forgetLists(store, req.at);
}
function refuse(req, words, tool = "") {
  const about = tool ? req.calls.filter((c) => c.tool === tool && !req.done[callKey(c)]) : missing(req);
  if (isPlaced(req)) {
    req.note = words;
    return "placed";
  }
  if (!about.length || req.spend && /audio-(wait|retrieve)/.test(words)) {
    req.note = words;
    return "other";
  }
  if (req.spend) req.error = words;
  else {
    req.failed = req.failed || {};
    for (const c of about) req.failed[callKey(c)] = words;
  }
  return "refused";
}
function takeClips(req, store, answers) {
  const ids = new Set(req.calls.flatMap((c) => orderIds(req.done[callKey(c)]))), now = /* @__PURE__ */ new Map(), told = /* @__PURE__ */ new Map();
  for (const x of answers) for (const c of clipsOf(x.data)) if (c?.status && ids.has(c.id) && !now.has(c.id)) {
    now.set(c.id, c);
    told.set(c.id, x.at);
  }
  const fresh = [...now.values()].filter((c) => !req.clips.some((y) => y.id === c.id && (y.status === c.status || y.status === "complete")));
  if (!fresh.length) return false;
  req.clips = req.clips.filter((y) => !fresh.some((c) => c.id === y.id)).concat(fresh);
  for (const c of fresh) addSongs(store, [c], told.get(c.id), true);
  return true;
}
function collect(req, store, dirs, others = NOBODY, kin) {
  let news = false;
  const ready = recentAnswers(dirs, req.at).filter((x) => !x.early);
  for (const call of req.calls) {
    const key = callKey(call);
    if (req.done[key]) continue;
    const heard = call.tool === "audio-listen" ? ready.filter((x) => x.said && x.data.id && sameCall(call, x.said, x.data, others)).map((x) => String(x.data.id)) : [];
    const mine = ready.filter((x) => fits(call, x.data, x.said, heard, others, kin) && isFinal(call.tool, x.data)), bare = mine.filter((x) => !x.said).sort((x, y) => x.step - y.step), twins = req.calls.filter((c) => c.tool === call.tool);
    const rank = (x) => ORDERS.includes(call.tool) ? KIN.indexOf(kinOf(call, x.said, x.data, others)) : 0, hit = mine.filter((x) => x.said).sort((x, y) => rank(x) - rank(y))[0] || (twins.length < 2 ? mine[0] : bare.length >= twins.length ? bare[twins.indexOf(call)] : void 0);
    if (hit) {
      settle(req, store, call, hit.data, hit.at, Boolean(hit.said));
      news = true;
      continue;
    }
    const no = ready.find((x) => x.said && sameCall(call, x.said, x.data, others) && refusalOf(x.data)), words = no && refusalOf(no.data);
    if (words && !req.error && !(req.failed || {})[key]) {
      if (req.spend) req.error = words;
      else req.failed = { ...req.failed, [key]: words };
      news = true;
    }
  }
  if (req.spend && takeClips(req, store, ready)) news = true;
  return news;
}
function forgetLists(store, at) {
  store.at = store.at || {};
  for (const [k, r] of Object.entries(store.results || {})) {
    const tool = k.split(" ")[0];
    if (r.at < at && (SONG_LISTS.includes(tool) || LISTS[tool])) delete store.results[k];
  }
  store.at.sync = Math.max(store.at.sync || 0, at);
}
function resume(req, all, store, dirs) {
  const before = pressedBefore(req, all), others = othersOf(req, all);
  if (!before.length) return false;
  req.since = Math.min(...before.map((r) => r.since ?? r.at));
  for (const r of before) {
    if (!isPlaced(r)) collect(r, store, dirs, others, KIN);
    if (isPlaced(r)) {
      req.done = { [callKey(req.calls[0])]: Object.values(r.done)[0] };
      req.clips = r.clips;
      return true;
    }
  }
  return false;
}
var mayBePlaced = (req, dirs, others = NOBODY) => req.spend && !isPlaced(req) && recentAnswers(dirs, req.since ?? req.at).some((x) => x.said ? orderIds(x.data).length > 0 && req.calls.some((c) => kinOf(c, x.said, x.data, others)) : shapeOf(x.data) === "order" && !orderIds(x.data).some((i) => others.ids.includes(i)));
var isForeign = (call, data, dirs, since, others = NOBODY) => {
  const ids = orderIds(data), among = (list) => list.some((i) => ids.includes(i));
  return among(others.ids) || recentAnswers(dirs, since).some((x) => x.said && ORDERS.includes(x.said.tool) && among(orderIds(x.data)) && !kinOf(call, x.said, x.data, others));
};
var awaitsLog = (dirs, since) => recentAnswers(dirs, since).some((x) => x.early);
function statusOf(req, dirs, others = NOBODY) {
  if (req.spend) return isPlaced(req) ? "done" : req.error && !mayBePlaced(req, dirs, others) ? "error" : "waiting";
  return missing(req).length ? "waiting" : Object.keys(req.done).length ? "done" : "error";
}
function collectPassing(store, dirs, since, seen) {
  const changed = /* @__PURE__ */ new Set();
  for (const x of recentAnswers(dirs, since).reverse()) {
    const tag = x.file + "@" + x.at;
    if (x.early || seen?.has(tag)) continue;
    seen?.add(tag);
    const shape = shapeOf(x.data, Boolean(x.said)), order = x.said && ORDERS.includes(x.said.tool);
    const call = x.said && !order ? x.said : shape === "clip" || shape === "clips" ? { tool: "audio-wait", args: {} } : !x.said && (shape === "account-usage" || shape === "audio-costs") ? { tool: shape, args: {} } : null;
    if (!call || !isFinal(call.tool, x.data)) continue;
    const part = putAnswer(store, call, x.data, x.at, Boolean(x.said));
    if (part) changed.add(part);
  }
  return [...changed];
}

// src/pult-server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path4.dirname(__filename);
var DATA_DIR = resolveDataDir();
var noPanels = /[\\/]antigravity-(?:cli|ide|acp)[\\/]/i.test(DATA_DIR + path4.sep);
var STATE_FILE = path4.join(DATA_DIR, "pult-state.json");
var STATE_LOCK_FILE = path4.join(DATA_DIR, "pult-state.lock");
var SNAPSHOT_FILE = path4.join(DATA_DIR, "suno-snapshot.json");
var REQUESTS_FILE = path4.join(DATA_DIR, "suno-requests.json");
var PULT_URI = "ui://sunoforge/pult.html";
var TAKE_CARD_URI = "ui://sunoforge/take-card.html";
var PRICE_CARD_URI = "ui://sunoforge/price-card.html";
var SUNO_CSP = {
  resourceDomains: ["https://cdn1.suno.ai", "https://cdn2.suno.ai", "https://*.suno.ai", "https://*.suno.com"],
  frameDomains: ["https://suno.com", "https://*.suno.com"]
};
if (HOST === "grok") SUNO_CSP.resourceDomains.push("data:", "blob:");
var STALE_LOCK_MS = 1e4;
var LOCK_TIMEOUT_MS = 15e3;
var LANGS = ["en", "ru", "uk", "de", "es", "fr"];
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function ensureDataDir() {
  fs3.mkdirSync(DATA_DIR, { recursive: true });
}
function readJsonFile(filePath, fallback) {
  try {
    return JSON.parse(fs3.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}
var writeSeq = 0;
async function writeJsonAtomic(filePath, data, opts) {
  ensureDataDir();
  const tmp = `${filePath}.${process.pid}.${++writeSeq}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  const payload = JSON.stringify(data, null, 2);
  fs3.writeFileSync(tmp, payload, { encoding: "utf8", mode: opts?.mode });
  const maxAttempts = 12;
  try {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        fs3.renameSync(tmp, filePath);
        if (opts?.mode != null) {
          try {
            fs3.chmodSync(filePath, opts.mode);
          } catch {
          }
        }
        return;
      } catch (err) {
        const code = err?.code;
        if ((code === "EPERM" || code === "EBUSY" || code === "EACCES") && attempt < maxAttempts - 1) {
          await sleep(10 * (attempt + 1) + Math.floor(Math.random() * 10));
          continue;
        }
        throw err;
      }
    }
  } finally {
    try {
      if (fs3.existsSync(tmp)) fs3.unlinkSync(tmp);
    } catch {
    }
  }
}
var stateMutex = Promise.resolve();
function isAbandoned(lock) {
  const pid = Number(lock.split("\n")[0]);
  if (!lock.includes("\n") || !Number.isInteger(pid) || pid <= 0) return false;
  if (pid === process.pid) return true;
  try {
    process.kill(pid, 0);
    return false;
  } catch (err) {
    return err?.code === "ESRCH";
  }
}
var readLock = () => {
  try {
    return fs3.readFileSync(STATE_LOCK_FILE, "utf8");
  } catch {
    return "";
  }
};
async function acquireCrossProcessLock() {
  ensureDataDir();
  const deadline = Date.now() + LOCK_TIMEOUT_MS;
  while (true) {
    try {
      const fd = fs3.openSync(STATE_LOCK_FILE, "wx");
      try {
        fs3.writeSync(fd, `${process.pid}
${Date.now()}
`);
      } finally {
        fs3.closeSync(fd);
      }
      return;
    } catch (err) {
      if (err?.code !== "EEXIST") {
        if (Date.now() >= deadline) throw err;
        await sleep(10);
        continue;
      }
      try {
        const stat = fs3.statSync(STATE_LOCK_FILE), lock = readLock();
        if (Date.now() - stat.mtimeMs > STALE_LOCK_MS || isAbandoned(lock) && readLock() === lock) {
          try {
            fs3.unlinkSync(STATE_LOCK_FILE);
            continue;
          } catch {
          }
        }
      } catch {
        continue;
      }
      if (Date.now() >= deadline) {
        throw new Error("Timed out acquiring pult-state.lock");
      }
      await sleep(5 + Math.floor(Math.random() * 20));
    }
  }
}
function releaseCrossProcessLock() {
  try {
    const lock = readLock();
    if (!lock || Number(lock.split("\n")[0]) === process.pid) fs3.unlinkSync(STATE_LOCK_FILE);
  } catch {
  }
}
function withStateLock(fn) {
  const run = stateMutex.then(async () => {
    await acquireCrossProcessLock();
    try {
      return await fn();
    } finally {
      releaseCrossProcessLock();
    }
  });
  stateMutex = run.then(
    () => void 0,
    () => void 0
  );
  return run;
}
function toTimestampMs(val) {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const parsed2 = Date.parse(val);
    if (Number.isFinite(parsed2)) return parsed2;
    const num = Number(val);
    if (Number.isFinite(num)) return num;
  }
  return 0;
}
function mergeDraftCollections(existingRaw, incomingRaw) {
  try {
    const incoming = JSON.parse(incomingRaw);
    const existing = existingRaw ? JSON.parse(existingRaw) : null;
    if (Array.isArray(incoming)) {
      const merged = /* @__PURE__ */ new Map();
      const unkeyed = [];
      if (Array.isArray(existing)) {
        for (const item of existing) {
          if (item && typeof item === "object" && item.id != null) {
            merged.set(String(item.id), item);
          }
        }
      }
      for (const item of incoming) {
        if (item && typeof item === "object" && item.id != null) {
          const id = String(item.id);
          const prev = merged.get(id);
          if (!prev) {
            merged.set(id, item);
          } else {
            const prevTs = toTimestampMs(prev.updatedAt);
            const nextTs = toTimestampMs(item.updatedAt);
            if (nextTs >= prevTs || prevTs === 0 && nextTs === 0) {
              merged.set(id, item);
            }
          }
        } else {
          unkeyed.push(item);
        }
      }
      return JSON.stringify([...merged.values(), ...unkeyed]);
    }
    if (incoming && typeof incoming === "object" && existing && typeof existing === "object" && !Array.isArray(existing)) {
      const mergedObj = { ...existing };
      for (const [k, v] of Object.entries(incoming)) {
        const prev = mergedObj[k];
        if (!prev || typeof prev !== "object" || typeof v !== "object" || v === null) {
          mergedObj[k] = v;
        } else {
          const prevTs = toTimestampMs(prev.updatedAt);
          const nextTs = toTimestampMs(v.updatedAt);
          if (nextTs >= prevTs || prevTs === 0 && nextTs === 0) {
            mergedObj[k] = v;
          }
        }
      }
      return JSON.stringify(mergedObj);
    }
  } catch {
  }
  return incomingRaw;
}
function applyStateUpdates(state, entries) {
  for (const [key, value] of Object.entries(entries)) {
    if (value === null) {
      delete state[key];
    } else if (key === "sf-drafts") {
      state[key] = mergeDraftCollections(state[key], value);
    } else {
      state[key] = value;
    }
  }
}
var uiHtmlCache = /* @__PURE__ */ new Map();
function readUiHtml(filename, envOverride) {
  const custom = envOverride ? process.env[envOverride] : void 0;
  if (custom && fs3.existsSync(custom)) {
    return fs3.readFileSync(custom, "utf8");
  }
  const target = path4.join(__dirname, filename);
  const cached = uiHtmlCache.get(target);
  if (cached !== void 0) return cached;
  const html = fs3.readFileSync(target, "utf8");
  uiHtmlCache.set(target, html);
  return html;
}
function normalizeLang(lang) {
  const l = String(lang || "").toLowerCase().slice(0, 2);
  return LANGS.includes(l) ? l : "en";
}
var shorten = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "").replace(/[\s,;:.]+$/, "") + "…";
function formatTakeCardText(args) {
  const l = normalizeLang(args.lang);
  const prefix = args.takeLabel ? `${args.takeLabel} · ` : "";
  const meta = `#${args.id.slice(0, 8)}${args.duration ? `, ${args.duration}` : ""}`;
  switch (l) {
    case "ru":
      return `Карточка дубля: ${prefix}${args.title} (${meta})`;
    case "uk":
      return `Картка дубля: ${prefix}${args.title} (${meta})`;
    case "de":
      return `Take-Karte: ${prefix}${args.title} (${meta})`;
    case "es":
      return `Tarjeta de toma: ${prefix}${args.title} (${meta})`;
    case "fr":
      return `Carte de prise : ${prefix}${args.title} (${meta})`;
    default:
      return `Take card: ${prefix}${args.title} (${meta})`;
  }
}
var PRICE_KINDS = ["spend", "download", "visuals", "publish"];
var PRICE_WORDS = {
  en: { unit: { spend: "credits", download: "download credits", visuals: "Visuals credits" }, ask: "Confirm credit spend: {a} — ~{n}", left: " (~{l} remaining)", unknown: "Confirm credit spend: {a} — price unknown ({u})", short: 'Insufficient credits for "{a}": needs ~{n}, balance is {h} (short by {s}).', publish: "Confirm publishing: {a}. The song becomes public." },
  ru: { unit: { spend: "кредитов", download: "кредитов скачивания", visuals: "кредитов Visuals" }, ask: "Подтверждение списания: {a} — ~{n}", left: " (останется ~{l})", unknown: "Подтверждение списания: {a} — цена неизвестна ({u})", short: "Недостаточно кредитов для «{a}»: нужно ~{n}, на балансе {h} (не хватает {s}).", publish: "Подтверждение публикации: {a}. Песня станет публичной." },
  uk: { unit: { spend: "кредитів", download: "кредитів завантаження", visuals: "кредитів Visuals" }, ask: "Підтвердження списання: {a} — ~{n}", left: " (залишиться ~{l})", unknown: "Підтвердження списання: {a} — ціна невідома ({u})", short: "Недостатньо кредитів для «{a}»: потрібно ~{n}, на балансі {h} (бракує {s}).", publish: "Підтвердження публікації: {a}. Пісня стане публічною." },
  de: { unit: { spend: "Credits", download: "Download-Credits", visuals: "Visuals-Credits" }, ask: "Ausgaben bestätigen: {a} — ~{n}", left: " (übrig ~{l})", unknown: "Ausgaben bestätigen: {a} — Preis unbekannt ({u})", short: "Nicht genug Credits für „{a}“: benötigt ~{n}, Guthaben {h} (es fehlen {s}).", publish: "Veröffentlichung bestätigen: {a}. Der Song wird öffentlich." },
  es: { unit: { spend: "créditos", download: "créditos de descarga", visuals: "créditos de Visuals" }, ask: "Confirmar gasto: {a} — ~{n}", left: " (quedarán ~{l})", unknown: "Confirmar gasto: {a} — precio desconocido ({u})", short: "Créditos insuficientes para «{a}»: se necesitan ~{n}, saldo {h} (faltan {s}).", publish: "Confirmar publicación: {a}. La canción será pública." },
  fr: { unit: { spend: "crédits", download: "crédits de téléchargement", visuals: "crédits Visuals" }, ask: "Confirmer la dépense : {a} — ~{n}", left: " (restera ~{l})", unknown: "Confirmer la dépense : {a} — prix inconnu ({u})", short: "Crédits insuffisants pour « {a} » : ~{n} requis, solde {h} (il manque {s}).", publish: "Confirmer la publication : {a}. La chanson devient publique." }
};
function formatPriceCardText(args) {
  const w = PRICE_WORDS[normalizeLang(args.lang)], { kind: kind2, credits, remaining, shortBy } = args;
  const fill = (text2, v) => text2.replace(/\{(\w)\}/g, (_, k) => String(v[k] ?? ""));
  if (kind2 === "publish") return fill(w.publish, { a: args.title ? `${args.action} — ${args.title}` : args.action });
  const u = w.unit[kind2], a = args.action, n = `${credits} ${u}`;
  if (credits == null) return fill(w.unknown, { a, u }) + ".";
  if (shortBy) return fill(w.short, { a, n, h: remaining, s: shortBy });
  return fill(w.ask, { a, n }) + (remaining == null ? "" : fill(w.left, { l: remaining - credits })) + ".";
}
var brains = () => brainDirs(DATA_DIR);
var readStore = () => readJsonFile(SNAPSHOT_FILE, {});
var readRequests = () => readJsonFile(REQUESTS_FILE, {});
var stamp = (store) => {
  store.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
};
var passedAt = Date.now() - 10 * 6e4;
var passed = /* @__PURE__ */ new Set();
async function checkRequest(id) {
  return withStateLock(async () => {
    const all = readRequests(), req = all[id] || null, store = readStore(), dirs = brains();
    if (!req) return { req, store, status: "none" };
    const others = othersOf(req, Object.values(all));
    if (collect(req, store, dirs, others)) {
      stamp(store);
      await writeJsonAtomic(SNAPSHOT_FILE, store);
      await writeJsonAtomic(REQUESTS_FILE, all);
    }
    return { req, store, status: statusOf(req, dirs, others) };
  });
}
async function savePassing(store, parts2) {
  if (!parts2.length) return;
  stamp(store);
  await writeJsonAtomic(SNAPSHOT_FILE, store);
}
async function takePassing() {
  return withStateLock(async () => {
    const now = Date.now(), store = readStore();
    if (passed.size > 5e3) passed.clear();
    try {
      await savePassing(store, collectPassing(store, brains(), passedAt, passed));
    } catch (e) {
      passed.clear();
      throw e;
    }
    passedAt = now - 15e3;
    return store;
  });
}
async function logCatchesUp(since) {
  for (let i = 0; i < 4; i++) {
    const at = since();
    if (at === void 0 || !awaitsLog(brains(), at)) return;
    await sleep(700);
  }
}
var LANGUAGE = { en: "English", uk: "Ukrainian", de: "German", ru: "Russian", fr: "French", es: "Spanish" };
var countsOf = (s) => ({ songs: (s.songs || []).length, playlists: (s.playlists || []).length, workspaces: (s.workspaces || []).length, voices: (s.voices || []).length });
var missingNames = (r) => missing(r).map((c) => r.calls.filter((x) => x.tool === c.tool).length > 1 ? `${c.tool} ${JSON.stringify(c.args)}` : c.tool);
var orderReply = (r) => isPlaced(r) ? "Done: the order is placed and its takes go to the Pult. Do NOT make the paid call again." : `No answer of the order was found. Do NOT call ${r.calls[0].tool} again. If it gave clip ids, call pult_import with request, tool "${r.calls[0].tool}" and json = its exact answer. If it gave an error or timed out, call pult_import with request and error = the exact words.`;
var server = new StdioServer({ name: "sunoforge-pult", version: "5.1.0" });
var registerTool = (name, tool, run) => {
  const page = tool._meta?.ui?.resourceUri;
  server.tool(name, page ? { ...tool, _meta: { ...tool._meta, "ui/resourceUri": page } } : tool, run);
};
var panelOnly = /* @__PURE__ */ new Set();
var panelTool = (name, tool, run) => {
  panelOnly.add(name);
  registerTool(name, tool, run);
};
server.hidden = (name) => noPanels && panelOnly.has(name);
var agentsWindow = false;
if (HOST === "grok") server.greeted = (hello) => {
  agentsWindow = hello?.clientInfo?.name === "Cursor";
  noPanels = agentsWindow || !hello?.capabilities?.extensions?.["io.modelcontextprotocol/ui"];
};
var PAGE = "text/html;profile=mcp-app";
var CARD = { "com.google.antigravity/ui": { scrollable: false } };
var pages = {
  [PULT_URI]: { name: "SunoForge Pult", description: "Interactive SunoForge control panel (My Suno, My Lyria, 939 genres).", mimeType: PAGE, _meta: { ui: { prefersBorder: false, csp: SUNO_CSP } }, read: () => readUiHtml("pult-app.html", "SUNOFORGE_PULT_HTML") },
  [TAKE_CARD_URI]: { name: "SunoForge take card", description: "Compact inline action card for a generated audio take.", mimeType: PAGE, _meta: { ui: { prefersBorder: false, csp: SUNO_CSP }, ...CARD }, read: () => readUiHtml("take-card.html") },
  [PRICE_CARD_URI]: { name: "SunoForge price card", description: "Compact inline confirmation card before spending Suno/Lyria credits.", mimeType: PAGE, _meta: { ui: { prefersBorder: false }, ...CARD }, read: () => readUiHtml("price-card.html") }
};
for (const [uri, page] of Object.entries(pages)) server.resource(uri, page);
var SECTIONS = [
  "menu",
  "genres",
  "create",
  "voices",
  "songs",
  "edit",
  "mix",
  "playlists",
  "workspaces",
  "visuals",
  "account",
  "lyria",
  "about"
];
async function chooseLanguage(lang) {
  await withStateLock(async () => {
    const state = readJsonFile(STATE_FILE, {});
    applyStateUpdates(state, { "sf-lang": JSON.stringify(lang) });
    await writeJsonAtomic(STATE_FILE, state);
  });
}
panelTool(
  "pult_language",
  {
    title: "Turn the Pult to a language",
    description: "The chat and the Pult speak one language. Call it once when the user chose another one in the chat: by writing in it, or with set lang.",
    inputSchema: object({ lang: oneOf(LANGS) }, ["lang"]),
    _meta: { ui: { visibility: ["model"] } }
  },
  async ({ lang }) => {
    await chooseLanguage(lang);
    return { content: [{ type: "text", text: `The Pult speaks ${LANGUAGE[lang]} now.` }] };
  }
);
registerTool(
  "open_pult",
  {
    title: "SunoForge Pult",
    description: `Open the SunoForge Pult, the interactive panel ${HOST === "grok" ? "in" : "beside"} the chat: menu, 939 genres, song form, editor, mix, My Lyria, My Suno.`,
    inputSchema: object({ section: oneOf(SECTIONS, "Section to open; menu when absent"), lang: oneOf(LANGS, "Only when the user chose a language in this chat, by their own words or by set lang: the Pult turns to it") }),
    _meta: {
      ui: { resourceUri: PULT_URI },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "aux_pane", title: "SunoForge Pult", hideFloatingComposer: true },
          { type: "global", title: "SunoForge Pult" }
        ]
      }
    }
  },
  async (args) => {
    if (args?.lang) await chooseLanguage(args.lang);
    const section = args?.section ?? "menu", store = readStore(), at = Date.parse(store.updatedAt || ""), state = readJsonFile(STATE_FILE, {});
    if (noPanels) return { content: [{ type: "text", text: "No panel here: this app shows text only. Print the menu, the lists and the links as text; before every spend print the price, the balance and what goes in, and wait for the yes in words." + (agentsWindow ? " If the user asks for the Pult itself: it opens in a chat of the editor window of Grok Build; the Agents Window draws no panels." : "") }], structuredContent: { section, panel: false } };
    const chosen = args?.lang ? LANGUAGE[args.lang] : LANGUAGE[String(state["sf-lang"] || "").replace(/"/g, "")];
    const age = Number.isFinite(at) ? Math.max(0, Math.round((Date.now() - at) / 6e4)) : null, n = countsOf(store);
    return {
      content: [{ type: "text", text: `Pult opened, section ${section}. ` + (age == null ? "It holds no Suno songs yet; the user loads them with a button in the Pult." : `It shows ${n.songs} Suno songs saved ${age} min ago; the user refreshes them in the Pult.`) + ` The language of the Pult: ${chosen ? `${chosen} (chosen by the user)` : "English (nobody has chosen one yet)"}.` }],
      structuredContent: { section, hasSnapshot: age != null, snapshotUpdatedAt: store.updatedAt ?? null, counts: n, ...HOST === "grok" ? { opened: Math.random().toString(36).slice(2, 10) } : {} }
    };
  }
);
panelTool(
  "pult_import",
  {
    title: "Put Suno answers into the Pult",
    description: "Hands the answers of the user's Suno connector to the SunoForge Pult. Call it each time a message of the Pult says so, with the id that message names: the answers are taken from this conversation by themselves, never retype them. Only when the reply asks for it, pass tool and json. When Suno refused or a call failed, pass error with the exact words, and tool when the message named several.",
    inputSchema: object({
      request: text({ description: "Id of the Pult request, e.g. k3f9", maxLength: 40 }),
      tool: text({ description: "The Suno tool the json or the error came from", maxLength: 60 }),
      json: text({ description: "Only when asked: the exact JSON answer", maxLength: 4e5 }),
      error: text({ description: "Suno's refusal or the failure of the call, in its own words", maxLength: 1e3 })
    }),
    _meta: { ui: { visibility: ["model"] } }
  },
  async ({ request, tool, json, error }) => {
    if (request && !readRequests()[request] && readLyria(DATA_DIR).songs.some((s) => s.id === request)) return lyriaSays(request, error);
    await logCatchesUp(() => {
      const req = request ? readRequests()[request] : void 0;
      return req && missing(req).length ? req.at : void 0;
    });
    const text2 = await withStateLock(async () => {
      const all = readRequests(), req = request ? all[request] : void 0, store = readStore(), dirs = brains(), others = req && othersOf(req, Object.values(all));
      let words = error || "", wrong = "";
      if (request && !req) return "No such request in the Pult: it was cancelled or is older than a day. Nothing to do.";
      if (!req && !(tool && json)) {
        await savePassing(store, collectPassing(store, dirs, Date.now() - 10 * 6e4));
        const n2 = countsOf(store);
        return `Done: the Pult shows it (${n2.songs} songs, ${n2.playlists} playlists).`;
      }
      let news = req ? collect(req, store, dirs, others) : false;
      if (tool && json) {
        let data;
        try {
          data = JSON.parse(json);
        } catch {
          data = void 0;
        }
        const mine = req?.calls.filter((c) => c.tool === tool) || [], call = mine.find((c) => !req.done[keyOf(c.tool, c.args)]) || mine[0] || { tool, args: {} };
        if (data === void 0) wrong = "The json does not parse. Pass the answer exactly as Suno gave it. ";
        else if (refusalOf(data)) words = words || refusalOf(data);
        else if (!isKnown(tool) || !fitsNamed(call, data) || isOrder(tool) && (!mine.length || isForeign(call, data, dirs, req.at - 24 * 36e5, others))) wrong = `This is not the answer of ${isKnown(tool) ? tool : "a Suno tool the Pult knows"}${mine.length ? " this request waits for" : ""}. `;
        else if (req && mine.length) {
          if (isFinal(tool, data) && !isPlaced(req)) {
            settle(req, store, call, data, Date.now());
            news = true;
          }
        } else {
          putAnswer(store, call, data, Date.now(), false);
          if (req?.spend) takeClips(req, store, [{ data, at: Date.now() }]);
          news = true;
        }
      }
      const said = req && words ? refuse(req, words, tool) : "";
      if (news) {
        stamp(store);
        await writeJsonAtomic(SNAPSHOT_FILE, store);
      }
      if (req && (news || said)) await writeJsonAtomic(REQUESTS_FILE, all);
      const left = req ? missingNames(req) : [], n = countsOf(store), no = req ? Object.keys(req.failed || {}).map((k) => k.split(" ")[0]) : [];
      if (req?.spend) return said === "refused" ? "The Pult shows it to the user. Do NOT make the paid call again." : said === "placed" ? orderReply(req) + " Only what came after it failed." : wrong + orderReply(req);
      if (wrong) return wrong + "Pass the exact JSON that very call gave.";
      if (left.length) return `Still missing in the Pult: ${left.join(", ")}. If Suno answered "processing", call that tool again and then this one. Otherwise call pult_import again for each with request, tool and json, or with request, tool and error if Suno refused it.`;
      if (req && no.length && !Object.keys(req.done).length) return "The Pult shows the refusal to the user.";
      return `Done: the Pult shows it (${n.songs} songs, ${n.playlists} playlists)${no.length ? `, without ${no.join(", ")}, which Suno refused` : ""}.`;
    });
    return { content: [{ type: "text", text: text2 }], structuredContent: { ok: true } };
  }
);
registerTool(
  "show_take_card",
  {
    title: "SunoForge take card",
    description: "Plays a Suno song in the chat: a card with Suno's own player and buttons (like, extend, cover, edit, stems, download). Pass the full id; the title and the rest are filled in from the Pult when it knows the song. Use it for every wish to listen and after every song finished in the chat; not after a request or an order of the Pult, which shows its songs itself.",
    inputSchema: object({
      id: text({ description: "Full id of the Suno song" }),
      title: text({ description: "Title, when known" }),
      takeLabel: text({ description: 'Label like "Take 1" or "#3"' }),
      model: text({ description: "Model name e.g. v6.1" }),
      duration: text({ description: "Duration string e.g. 5:04" }),
      style: text({ description: "Style summary" }),
      songUrl: text({ description: "Optional suno.com song URL" }),
      lang: oneOf(LANGS)
    }, ["id"]),
    _meta: {
      ui: { resourceUri: TAKE_CARD_URI }
    }
  },
  async (args) => {
    const store = readStore(), all = (store.songs || []).concat(Object.values(store.clips || {})), key = args.id.replace(/^#/, "");
    const song = all.find((x) => x?.id === key) || (key.length >= 8 ? all.find((x) => String(x?.id).startsWith(key)) : null), md = song?.metadata || {}, id = String(song?.id || key);
    const isUuid = /^[0-9a-f-]{36}$/i.test(id), sec = Math.round(Number(md.duration) || 0);
    const a = { ...args, id, title: args.title || song?.title || "", model: args.model || md.model || "", style: args.style || shorten(String(md.style || ""), 200), duration: args.duration || (sec ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` : ""), songUrl: args.songUrl || song?.song_url };
    if (!isUuid) return { isError: true, content: [{ type: "text", text: "The player needs the full id of the song (36 characters). Take it from library-list or library-search." }] };
    return {
      content: [
        {
          type: "text",
          text: formatTakeCardText(a) + (noPanels ? `. No player here: give the link https://suno.com/song/${a.id}` : "")
        }
      ],
      structuredContent: {
        id: a.id,
        shortId: a.id.slice(0, 8),
        title: a.title,
        takeLabel: a.takeLabel ?? "",
        model: a.model ?? "",
        duration: a.duration ?? "",
        style: a.style ?? "",
        songUrl: a.songUrl ?? (isUuid ? `https://suno.com/song/${a.id}` : ""),
        playerUrl: `https://suno.com/embed/${id}`,
        lang: a.lang ?? ""
      }
    };
  }
);
registerTool(
  "show_price_card",
  {
    title: "SunoForge price card",
    description: `The card the user must press before anything that spends or publishes. kind: spend = song credits, download = download credits, visuals = Visuals credits, publish = a song becomes public, no price. Leave credits out when the price is not known; never guess it. key is the idempotency_key the paid call will carry. The button sends the message "[suno] send <key>", for publish "[suno] publish #<first 8 characters of songId>": that message is the user's yes for exactly this one call. Make the call only after it, once, with that key. A key that was used before returns its takes and makes no call.`,
    inputSchema: object({
      kind: oneOf(PRICE_KINDS, "What is spent; spend when absent"),
      action: text({ description: 'Action name, e.g. "New song (2 takes)"' }),
      title: text({ description: "Song title" }),
      credits: orNull({ type: "number", minimum: 0 }, "Estimated cost; absent = the price is unknown"),
      remaining: { description: "Current balance of the same credits", type: ["number", "null"] },
      model: text({ description: "Model e.g. v6.1" }),
      summary: text({ description: "Short prompt/style preview" }),
      key: text({ description: "Required for every kind but publish: the idempotency_key the paid call will carry, 8 to 120 characters without spaces; a new one for every new creation", minLength: 8, maxLength: 120, pattern: "^\\S+$" }),
      songId: text({ description: "Required for publish: full id of the Suno song", pattern: "^[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$" }),
      lang: oneOf(LANGS)
    }, ["action"]),
    hints: { key: "no spaces in the key", songId: "the full id of the song, 36 characters" },
    _meta: {
      ui: { resourceUri: PRICE_CARD_URI }
    }
  },
  async (a) => {
    const kind2 = a.kind ?? "spend", publish = kind2 === "publish";
    if (publish ? !a.songId : !a.key) return { isError: true, content: [{ type: "text", text: publish ? "publish needs songId: the full id of the song. No card was shown." : `${kind2} needs key: the idempotency_key the paid call will carry (8 to 120 characters without spaces). No card was shown.` }] };
    const confirmCommand = publish ? `[suno] publish #${a.songId.slice(0, 8)}` : `[suno] send ${a.key}`;
    const credits = publish ? null : a.credits ?? null, remaining = publish ? null : a.remaining ?? null;
    const insufficient = credits != null && remaining != null && remaining < credits, shortBy = insufficient ? credits - remaining : 0;
    return {
      content: [
        {
          type: "text",
          text: formatPriceCardText({ kind: kind2, action: a.action, title: a.title, credits, remaining, shortBy, lang: a.lang }) + (noPanels ? " No card is drawn here: print this for the user together with what goes in, and wait for their yes in words." : "")
        }
      ],
      structuredContent: {
        kind: kind2,
        action: a.action,
        title: a.title ?? "",
        credits,
        remaining,
        insufficient,
        shortBy,
        model: a.model ?? "",
        summary: a.summary ?? "",
        confirmCommand,
        lang: a.lang ?? ""
      }
    };
  }
);
var snapshotPart = (store) => {
  const has = Boolean(store && store.updatedAt);
  return { hasSnapshot: has, snapshotUpdatedAt: has ? String(store.updatedAt) : null, snapshot: has ? store : null };
};
panelTool(
  "pult_boot",
  { title: "Boot the Pult", description: "Internal app-only hydration call.", inputSchema: object({}), _meta: { ui: { visibility: ["app"] } } },
  async () => {
    const state = await withStateLock(() => readJsonFile(STATE_FILE, {})), store = await takePassing();
    return { content: [{ type: "text", text: "boot" }], structuredContent: { state, ...snapshotPart(store) } };
  }
);
panelTool(
  "pult_get_snapshot",
  { title: "Load the saved Suno data", description: 'Internal app-only reader; answers "same" when nothing changed since the given time.', inputSchema: object({ since: text({ maxLength: 40 }) }), _meta: { ui: { visibility: ["app"] } } },
  async ({ since }) => {
    const store = await takePassing(), same = Boolean(since && store.updatedAt === since);
    return { content: [{ type: "text", text: same ? "same" : "snapshot" }], structuredContent: same ? { hasSnapshot: true, same: true } : snapshotPart(store) };
  }
);
panelTool(
  "pult_request_add",
  {
    title: "Remember a request of the Pult",
    description: "Internal app-only: what the Pult is about to ask the chat for.",
    inputSchema: object({ id: text({ pattern: "^[a-z0-9]{4,12}$" }), calls: { minItems: 1, maxItems: 12, type: "array", items: object({ tool: text({ maxLength: 60 }), args: { type: "object", propertyNames: text(), additionalProperties: {} } }, ["tool", "args"]) }, spend: { type: "boolean" } }, ["id", "calls"]),
    _meta: { ui: { visibility: ["app"] } }
  },
  async ({ id, calls, spend }) => {
    const req = { id, calls, spend: Boolean(spend), at: Date.now() - 1e3, done: {}, failed: {}, clips: [], error: "" };
    await logCatchesUp(() => pressedBefore(req, Object.values(readRequests())).filter((r) => !isPlaced(r))[0]?.at);
    const placed = await withStateLock(async () => {
      const all = readRequests(), old = Date.now() - 24 * 36e5;
      for (const [k, r] of Object.entries(all)) if (r.at < old) delete all[k];
      all[id] = req;
      const store = readStore(), found = resume(req, Object.values(all), store, brains());
      if (found) {
        stamp(store);
        await writeJsonAtomic(SNAPSHOT_FILE, store);
      }
      await writeJsonAtomic(REQUESTS_FILE, all);
      return found;
    });
    return { content: [{ type: "text", text: placed ? "placed" : "ok" }], structuredContent: { ok: true, id, placed } };
  }
);
panelTool(
  "pult_request_get",
  { title: "Has the chat answered", description: "Internal app-only: the answers of a request so far.", inputSchema: object({ id: text({ maxLength: 12 }) }, ["id"]), _meta: { ui: { visibility: ["app"] } } },
  async ({ id }) => {
    const { req, store, status } = await checkRequest(id);
    if (!req) return { content: [{ type: "text", text: "none" }], structuredContent: { status: "none" } };
    const failed = req.failed || {};
    return { content: [{ type: "text", text: status }], structuredContent: { status, error: status === "error" ? req.error || Object.values(failed)[0] || "" : "", note: req.note || "", done: req.done, failed, left: missingNames(req), clips: req.clips, ...status === "done" ? snapshotPart(store) : {} } };
  }
);
panelTool(
  "pult_state_get",
  {
    title: "Load PULT persisted state",
    description: "Internal app-only state reader.",
    inputSchema: object({}),
    _meta: { ui: { visibility: ["app"] } }
  },
  async () => {
    const state = await withStateLock(() => readJsonFile(STATE_FILE, {}));
    return {
      content: [{ type: "text", text: JSON.stringify(state) }],
      structuredContent: { state }
    };
  }
);
panelTool(
  "pult_state_set",
  {
    title: "Persist a PULT state key",
    description: "Internal app-only concurrency-safe state writer.",
    inputSchema: object({
      key: text({ maxLength: 128 }),
      value: orNull(text({ maxLength: 25e4 }))
    }, ["key", "value"]),
    _meta: { ui: { visibility: ["app"] } }
  },
  async ({ key, value }) => {
    await withStateLock(async () => {
      const state = readJsonFile(STATE_FILE, {});
      applyStateUpdates(state, { [key]: value });
      await writeJsonAtomic(STATE_FILE, state);
    });
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: { ok: true, key }
    };
  }
);
panelTool(
  "pult_state_batch_set",
  {
    title: "Persist multiple PULT state keys atomically",
    description: "Internal app-only atomic multi-key state writer.",
    inputSchema: object({
      entries: { type: "object", propertyNames: text({ maxLength: 128 }), additionalProperties: orNull(text({ maxLength: 25e4 })) }
    }, ["entries"]),
    _meta: { ui: { visibility: ["app"] } }
  },
  async ({ entries }) => {
    const keys = Object.keys(entries);
    const totalKeys = await withStateLock(async () => {
      const state = readJsonFile(STATE_FILE, {});
      applyStateUpdates(state, entries);
      await writeJsonAtomic(STATE_FILE, state);
      return Object.keys(state).length;
    });
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: { ok: true, keys, totalKeys }
    };
  }
);
var saveLyria = (store) => writeJsonAtomic(lyriaFile(DATA_DIR), store);
var withLyria = (run, told) => withStateLock(async () => {
  const store = readLyria(DATA_DIR);
  if (settleLyria(DATA_DIR, store, told)) await saveLyria(store);
  return run(store);
});
async function lyriaSays(id, error) {
  let song = await withLyria((s) => s.songs.find((x) => x.id === id), { id, error });
  for (let i = 0; i < 4 && song?.status === "making"; i++) {
    await sleep(700);
    song = await withLyria((s) => s.songs.find((x) => x.id === id), { id, error });
  }
  const text2 = !song ? "No such order in the Pult. Nothing to do." : song.status === "done" ? `Done: the song is in the Pult, My Lyria, Songs, and on the disk: ${song.file}` : song.status === "error" ? "The Pult shows the user what went wrong. Do NOT run the command again." : "No song and no error yet. If the command is still running, wait until it ends and call this once more; if it has ended with an error, call this with error = its exact words. Do NOT run the command again.";
  return { content: [{ type: "text", text: text2 }], structuredContent: { ok: true } };
}
panelTool(
  "lyria_prompt",
  {
    title: "Put a Lyria prompt into the Pult",
    description: "Puts a finished prompt for Google Lyria into the Pult, My Lyria, Create, where the user can change it and make the song. Call it after writing such a prompt when a message of the Pult asks for it, or when the user wants to make the song with Lyria. It costs nothing and orders nothing.",
    inputSchema: object({
      title: text({ description: "Title of the song", maxLength: 200 }),
      prompt: text({ description: "The whole prompt without the lyrics: genre, instruments, voice, tempo, key, length, structure", maxLength: 2e4 }),
      lyrics: text({ description: "The words of the song with section tags; leave out for an instrumental", maxLength: 2e4 }),
      model: oneOf(Object.keys(LYRIA_PRICE), "lyria-4 = a song of up to 5 minutes, lyria-3-clip-preview = 30 seconds")
    }, ["title", "prompt"]),
    _meta: { ui: { visibility: ["model"] } }
  },
  async (a) => {
    await withLyria(async (s) => {
      s.prompt = { title: a.title, prompt: a.prompt, lyrics: a.lyrics || "", model: a.model || "lyria-4", at: Date.now() };
      await saveLyria(s);
    });
    await withStateLock(async () => {
      const state = readJsonFile(STATE_FILE, {});
      applyStateUpdates(state, { "sf-lyria-new": String(Date.now()) });
      await writeJsonAtomic(STATE_FILE, state);
    });
    return { content: [{ type: "text", text: "It stands in the Pult: My Lyria, Create. Tell the user so in one short line; the song itself is made there, after a card with the price." }], structuredContent: { ok: true } };
  }
);
panelTool(
  "lyria_get",
  { title: "My Lyria", description: "Internal app-only: songs, orders and the waiting prompt.", inputSchema: object({}), _meta: { ui: { visibility: ["app"] } } },
  async () => ({ content: [{ type: "text", text: "lyria" }], structuredContent: await withLyria((s) => forPage(s)) })
);
panelTool(
  "lyria_order",
  { title: "Write down an order for Lyria", description: "Internal app-only: the files of an order the user has confirmed, and the command for the chat.", inputSchema: object({ id: text({ pattern: "^ly[a-z0-9]{4,14}$" }), title: text({ maxLength: 200 }), model: oneOf(Object.keys(LYRIA_PRICE)), prompt: text({ minLength: 1, maxLength: 6e4 }), parent: text({ maxLength: 20 }) }, ["id", "title", "model", "prompt"]), _meta: { ui: { visibility: ["app"] } } },
  async (a) => withLyria(async (s) => {
    const { command } = newOrder(DATA_DIR, s, a);
    await saveLyria(s);
    return { content: [{ type: "text", text: "ok" }], structuredContent: { command } };
  })
);
panelTool(
  "lyria_cancel",
  { title: "An order that did not reach the chat", description: "Internal app-only.", inputSchema: object({ id: text({ maxLength: 20 }) }, ["id"]), _meta: { ui: { visibility: ["app"] } } },
  async (a) => withLyria(async (s) => {
    s.songs = s.songs.filter((x) => x.id !== a.id);
    await saveLyria(s);
    return { content: [{ type: "text", text: "ok" }], structuredContent: { ok: true } };
  })
);
panelTool(
  "lyria_sound",
  { title: "A piece of a song", description: "Internal app-only.", inputSchema: object({ id: text({ maxLength: 20 }), from: { type: "number", minimum: 0 } }, ["id", "from"]), _meta: { ui: { visibility: ["app"] } } },
  async (a) => {
    const p = soundPiece(readLyria(DATA_DIR), a.id, Math.floor(a.from));
    return p ? { content: [{ type: "text", text: "piece" }], structuredContent: p } : { content: [{ type: "text", text: "The file is not there any more." }], isError: true };
  }
);
server.start();
