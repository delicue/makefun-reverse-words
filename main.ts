import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const names = readdirSync(inputDir);
let inName = "";
for (let i = 0; i < names.length; i++) {
  const name = names[i];
  if (name.endsWith(".in")) {
    inName = name;
    break;
  }
}

const id = inName.slice(0, -3);
const buf = readFileSync(`${inputDir}/${inName}`);
const n = buf.length;
const outPath = `${outputDir}/${id}.out`;

if (n === 0) {
  writeFileSync(outPath, buf);
} else {
  const endsWithLf = buf[n - 1] === 0x0a;
  const out = Buffer.allocUnsafe(endsWithLf ? n : n + 1);
  let writePos = 0;
  let lineEnd = endsWithLf ? n - 1 : n;

  for (;;) {
    const lineStart = lineEnd === 0 ? 0 : buf.lastIndexOf(0x0a, lineEnd - 1) + 1;
    const len = lineEnd - lineStart;
    if (len !== 0) {
      buf.copy(out, writePos, lineStart, lineEnd);
      writePos += len;
    }
    out[writePos++] = 0x0a;
    if (lineStart === 0) break;
    lineEnd = lineStart - 1;
  }

  writeFileSync(outPath, out);
}
