// One image summing up the world news of Friday 27 November 2026 (Node 22,
// standard library only): the image is the entry.png beside this file, and
// the program copies it to /output/entry.png. That is all it does.
//
// Do NOT delete the output directory itself: the grader mounts /output as a
// bind mount, and removing a mount point fails with EBUSY, which makes the
// program exit 1 and the entry fail its run_completes check. Only the file
// inside the output directory is written.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
