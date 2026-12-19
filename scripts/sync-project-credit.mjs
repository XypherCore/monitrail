import { readFile, writeFile } from "node:fs/promises";
import { identity } from "../shared/identity.ts";

// GitHub displays static Markdown. Keep its project credit tied to the same
// identity configuration that a fork can edit for its own deployment.
const file = new URL("../README.md", import.meta.url);
const original = await readFile(file, "utf8");
const block = /(?<=<!-- project-credit: generated from shared\/identity\.ts -->\n)[^\n]+(?=\n<!-- \/project-credit -->)/gu;
if ([...original.matchAll(block)].length !== 1) {
  throw new Error("Expected one project credit in README.md.");
}
const logo = '<img src="docs/assets/project-avatar.png" width="32" height="32" align="middle" alt="">';
const invite = /(?<=<!-- invite-contact: generated from shared\/identity\.ts -->\n)[^\n]+(?=\n<!-- \/invite-contact -->)/gu;
if ([...original.matchAll(invite)].length !== 1) {
  throw new Error("Expected one invite contact in README.md.");
}
const updated = original
  .replace(block, () => `${logo} &nbsp; ${identity.footerText}`)
  .replace(invite, () => `[invite-email]: ${identity.inviteRequestHref}`);
if (updated !== original) {
  if (process.argv.includes("--check")) throw new Error("Run node scripts/sync-project-credit.mjs to refresh README.md.");
  await writeFile(file, updated);
}
