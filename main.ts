import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const LF = 0x0a;
const inputDir = "/input";
const outputDir = "/output";

function findInputName(names: string[]): string {
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    if (name.endsWith(".in")) return name;
  }
  throw new Error("no .in file in /input");
}

function reverseLines(buf: Buffer): Buffer {
  const n = buf.length;
  // Empty input produces empty output; still write the 0-byte file.
  if (n === 0) return buf;

  const endsWithLf = buf[n - 1] === LF;
  // A missing trailing LF still yields a final LF, so the answer is one byte longer.
  const out = Buffer.allocUnsafe(endsWithLf ? n : n + 1);
  let writePos = 0;
  let lineEnd = endsWithLf ? n - 1 : n;

  for (;;) {
    const lineStart = lineEnd === 0 ? 0 : buf.lastIndexOf(LF, lineEnd - 1) + 1;
    const len = lineEnd - lineStart;
    if (len !== 0) {
      buf.copy(out, writePos, lineStart, lineEnd);
      writePos += len;
    }
    out[writePos++] = LF;
    if (lineStart === 0) break;
    lineEnd = lineStart - 1;
  }

  return out;
}

const inName = findInputName(readdirSync(inputDir));
const id = inName.slice(0, -3);
const buf = readFileSync(`${inputDir}/${inName}`);
writeFileSync(`${outputDir}/${id}.out`, reverseLines(buf));
