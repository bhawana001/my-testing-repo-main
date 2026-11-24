#!/usr/bin/env node
// ============================================================
// Bare Playwright MCP client for the terminal — no AI in the loop.
//
//   node demo/pw-mcp.mjs                 # headed Chrome
//   node demo/pw-mcp.mjs --headless      # extra args go to @playwright/mcp
//
// Starts `npx @playwright/mcp@latest` over stdio and keeps ONE session open,
// so snapshot refs (e12, e50…) stay valid between commands. You type exactly
// what an AI agent would send:
//
//   mcp> tools                                   list tool names
//   mcp> navigate url=http://localhost:3000/bank-clone-app/open-account
//   mcp> snapshot
//   mcp> click target=e50
//   mcp> type target=e72 text="Alex"
//   mcp> take_screenshot filename=shot.png
//   mcp> exit
//
// The "browser_" prefix is optional. Values may be quoted; a value that
// starts with [ or { is parsed as JSON; true/false become booleans.
// ============================================================

import { spawn } from "node:child_process";
import readline from "node:readline";

const server = spawn("npx", ["-y", "@playwright/mcp@latest", ...process.argv.slice(2)], {
  stdio: ["pipe", "pipe", "inherit"],
});

let nextId = 1;
const pending = new Map();
readline.createInterface({ input: server.stdout }).on("line", (line) => {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});

function rpc(method, params = {}) {
  const id = nextId++;
  server.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve) => pending.set(id, resolve));
}

// key=value pairs; a value is "quoted", 'quoted', a balanced [..]/{..} JSON
// blob (spaces allowed inside), or a bare word.
function parseArgs(text) {
  const args = {};
  let i = 0;
  while (i < text.length) {
    const m = /^\s*(\w+)=/.exec(text.slice(i));
    if (!m) break;
    const key = m[1];
    i += m[0].length;
    let raw;
    if (text[i] === "[" || text[i] === "{") {
      let depth = 0, inStr = false, j = i;
      for (; j < text.length; j++) {
        const ch = text[j];
        if (inStr) { if (ch === "\\") j++; else if (ch === '"') inStr = false; continue; }
        if (ch === '"') inStr = true;
        else if (ch === "[" || ch === "{") depth++;
        else if ((ch === "]" || ch === "}") && --depth === 0) break;
      }
      raw = text.slice(i, j + 1);
      i = j + 1;
      args[key] = JSON.parse(raw);
      continue;
    }
    const q = /^("(?:[^"\\]|\\.)*"|'[^']*'|\S+)/.exec(text.slice(i));
    raw = q[1];
    i += raw.length;
    let v = raw;
    if (/^["']/.test(v)) v = v.slice(1, -1).replace(/\\"/g, '"');
    else if (v === "true" || v === "false") v = v === "true";
    else if (/^-?\d+(\.\d+)?$/.test(v) && key !== "text" && key !== "value") v = Number(v);
    args[key] = v;
  }
  return args;
}

await rpc("initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "pw-mcp-terminal", version: "1.0.0" },
});
server.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
const { result: { tools } } = await rpc("tools/list");
const names = new Set(tools.map((t) => t.name));
console.log(`Connected to Playwright MCP — ${tools.length} tools. Type "tools", or "exit".`);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: "mcp> " });
rl.prompt();
rl.on("line", async (line) => {
  const input = line.trim();
  if (!input) return rl.prompt();
  if (input === "exit" || input === "quit") return rl.close();
  if (input === "tools") {
    console.log(tools.map((t) => "  " + t.name.replace(/^browser_/, "")).join("\n"));
    return rl.prompt();
  }
  const [cmd] = input.split(/\s+/, 1);
  const name = names.has(cmd) ? cmd : "browser_" + cmd;
  if (!names.has(name)) {
    console.log(`Unknown tool "${cmd}". Type "tools" to list them.`);
    return rl.prompt();
  }
  rl.pause();
  const res = await rpc("tools/call", { name, arguments: parseArgs(input.slice(cmd.length)) });
  if (res.error) console.log("Error:", res.error.message);
  for (const c of res.result?.content ?? []) {
    console.log(c.type === "text" ? c.text : `[${c.type} returned]`);
  }
  rl.resume();
  rl.prompt();
});
rl.on("close", () => { server.kill(); process.exit(0); });
