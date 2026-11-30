/**
 * The Funniest Deadline Excuse
 * ============================
 *
 * A one-line entry for the "funniest deadline excuse" bounty. The entry is
 * written to /output/entry.txt so the grader can read it as a plain file.
 *
 * Why this line works as a joke:
 *   - It opens on a small victory ("I finished it") and then yanks it away.
 *   - The saboteur is a toddler — blameless, unpredictable, and very real
 *     for anyone who has ever shared a keyboard with one.
 *   - The new password is a word nobody can report to IT with a straight
 *     face, which turns a boring "locked out" excuse into a punchline.
 *
 * The program does exactly one thing: it composes the line and persists it
 * to disk with world-readable permissions, because the grader runs as a
 * different user and still has to be able to read the file.
 */

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

/** Directory the grader reads the entry from. */
const OUTPUT_DIRECTORY = "/output";

/** Name of the single file holding the excuse. */
const ENTRY_FILENAME = "entry.txt";

/**
 * The excuse, kept as two fragments so the setup and the twist stay
 * visually separate. Joined with no separator, they form one sentence:
 * "I finished it, then my toddler changed the password to 'poop' and
 * locked us all out." — exactly 84 characters, no trailing newline.
 */
const EXCUSE_FRAGMENTS: readonly string[] = [
  "I finished it, then my toddler changed the password to 'poop' ",
  "and locked us all out.",
];

/** Compose the single-line excuse from its fragments. */
function composeExcuse(fragments: readonly string[]): string {
  const line = fragments.join("");
  if (line.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  return line;
}

/** Make sure the output directory exists, creating parents as needed. */
function ensureDirectoryExists(directory: string): void {
  mkdirSync(directory, { recursive: true });
}

/**
 * Write the excuse to `directory/filename` and pin its permissions to
 * 0644. writeFileSync's `mode` option is masked by the process umask, so
 * the explicit chmodSync afterwards is what guarantees readability.
 */
function persistEntry(
  directory: string,
  filename: string,
  line: string,
): string {
  const destination = `${directory}/${filename}`;
  writeFileSync(destination, line, { encoding: "utf8", mode: 0o644 });
  chmodSync(destination, 0o644);
  return destination;
}

/** Entry point: build the line, then write it out. */
function run(): void {
  const excuse = composeExcuse(EXCUSE_FRAGMENTS);
  ensureDirectoryExists(OUTPUT_DIRECTORY);
  persistEntry(OUTPUT_DIRECTORY, ENTRY_FILENAME, excuse);
}

run();
