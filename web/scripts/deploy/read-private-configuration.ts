import { constants } from "node:fs";
import { open } from "node:fs/promises";

/** Read only a bounded owner-only regular file without following symlinks. */
export async function readOnlyPrivateConfiguration(file: URL): Promise<{ content: string }> {
  try {
    const handle = await open(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
      const info = await handle.stat();
      const wrongOwner = process.getuid && info.uid !== process.getuid();
      if (!info.isFile() || info.size > 262_144 || (info.mode & 0o077) !== 0 || wrongOwner) {
        throw new Error();
      }
      return { content: await handle.readFile("utf8") };
    } finally {
      await handle.close();
    }
  } catch {
    throw new Error("Private configuration unavailable.");
  }
}
