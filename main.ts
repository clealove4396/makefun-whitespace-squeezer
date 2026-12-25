import { readFileSync, writeSync } from "node:fs";

// Byte-level whitespace normalizer.
// Only 0x20 (space), 0x09 (tab) and 0x0A (newline) are special; every
// other byte (including all bytes of multi-byte UTF-8 sequences, which
// are >= 0x80) passes through unchanged, so UTF-8 text is preserved
// exactly. Normalization happens in place in the input buffer: the
// output is never longer than the input, so a single read, one pass
// and one write are all that is needed.
//
// State: 0 = at line start (nothing but whitespace seen yet),
//        1 = in content, 2 = a space/tab run followed content.
// In state 2 the collapsed single space is emitted only if more
// content arrives before the newline, which trims trailing
// whitespace for free; leading whitespace never leaves state 0.
if (process.argv[2] === undefined) {
  writeSync(2, "usage: node main.ts <input.txt>\n");
  process.exit(2);
}
const buf = readFileSync(process.argv[2]);
const a = new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
const n = a.length;
let w = 0;
let state = 0;
for (let r = 0; r < n; r++) {
  const b = a[r];
  if (b === 32 || b === 9) {
    if (state === 1) state = 2;
  } else if (b === 10) {
    a[w++] = 10;
    state = 0;
  } else {
    if (state === 2) a[w++] = 32;
    a[w++] = b;
    state = 1;
  }
}
// writeSync may accept fewer bytes than requested (e.g. a pipe);
// loop until everything is out. Normally one iteration.
let off = 0;
while (off < w) off += writeSync(1, buf, off, w - off);
