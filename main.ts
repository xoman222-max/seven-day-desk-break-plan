// Seven-Day Desk-Break Plan — make.fun entry (program/v1).
// Writes the plan text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Five minutes a day, no equipment, at your desk: seven small resets that undo a week of sitting. Move gently, never bounce or force anything; stop if it hurts.
Day 1, Neck, 10:30. Chin tucks, 8 reps of 5 sec. Ear-to-shoulder tilts, 10 sec a side, twice.
Day 2, Shoulders, 10:30. Ten slow backward shoulder rolls. Blade squeezes, 8 reps of 5 sec.
Day 3, Eyes, 15:00. 20-20-20: gaze 20 feet away for 20 sec, five times, blink slowly 5 times. Palms over closed eyes, 30 sec.
Day 4, Lower back, 15:00. Seated, feet flat, twist each way, 15 sec. Standing back bend, hands on hips, 10 sec, twice.
Day 5, Breathing, 11:00. In 4 sec, out 6 sec, six rounds, shoulders down. Three slow sighs to finish.
Day 6, Posture, 09:30. Sit tall, feet flat, screen at eye level. Chin tuck and blade squeeze, 10 reps of 5 sec. Arms overhead, 15 sec.
Day 7, Wrists, 16:00. Prayer stretch 15 sec, reverse prayer 15 sec. Ten slow fists, shake loose 10 sec.
Repeat next week, adding one round to the day that helped most.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters; the gate needs 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
