import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line of advice for someone starting over: warm, specific, and
// actionable today. Written fresh in this session, not copied from
// any other entry. The line names three tiny, finishable acts so the
// reader can do one of them immediately, then repeat it tomorrow.
const LINE =
  "Pick one small debt to your future self and pay it today \u2014 a call, a walk, a page \u2014 then do it again tomorrow.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
