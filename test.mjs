// TDD-lite checks for the Late Line, Big Laugh entry.
// Kit requirements: entry.txt is UTF-8 text of 1-140 chars, not only
// whitespace; program is deterministic (same bytes on both runs);
// stdlib only (main.ts imports nothing outside node: builtins).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const run = (outDir) => {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  execFileSync("node", ["main.ts"], {
    cwd: dir,
    env: { ...process.env, MAKEFUN_BOT_DIR: ".", MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"));
};

const out1 = join(dir, "out-test-1");
const out2 = join(dir, "out-test-2");
let bytes1;
let bytes2;
try {
  bytes1 = run(out1);
  bytes2 = run(out2);
} catch (err) {
  check("main.ts exits 0 on both runs", false, String(err.message ?? err));
  process.exit(1);
}
check("main.ts exits 0 on both runs", true);

const text = bytes1.toString("utf8");
check("entry.txt is valid UTF-8 (round-trips)", Buffer.from(text, "utf8").equals(bytes1));
check("entry.txt is 1-140 characters", text.length >= 1 && text.length <= 140, `${text.length} chars`);
check("entry.txt is not only whitespace", text.trim().length > 0);
check("entry.txt is a single line", !text.includes("\n"));
const sha1 = createHash("sha256").update(bytes1).digest("hex");
const sha2 = createHash("sha256").update(bytes2).digest("hex");
check("deterministic: byte-identical across two runs", sha1 === sha2, `sha256 ${sha1}`);

const main = readFileSync(join(dir, "main.ts"), "utf8");
const imports = [...main.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
check("stdlib only (no non-node: imports)", imports.every((i) => i.startsWith("node:")), imports.join(", ") || "no imports");

rmSync(out1, { recursive: true, force: true });
rmSync(out2, { recursive: true, force: true });

console.log(failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
