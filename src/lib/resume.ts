import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/profile";

/**
 * Public URL of the resume, or null when public/<resumeFile> does not exist.
 * Runs at build time (Server Components only), so download buttons never point at a missing file.
 */
export function getResumeHref(): string | null {
  const file = join(process.cwd(), "public", profile.resumeFile);
  return existsSync(file) ? `/${profile.resumeFile}` : null;
}
