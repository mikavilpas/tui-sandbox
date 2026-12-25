import { execFileSync } from "child_process"
import path from "path"

// `bob which` is slow (~250ms), so only run it once per server process.
// Restart the server after switching versions with `bob use`.
let bobNeovim: string | undefined

/**
 * bob's `nvim` is a proxy that finds the active version using `$HOME`, which
 * the sandbox overrides. Put the real executable first on `$PATH` instead.
 */
export const prependBobNeovimToPath = (env: Record<string, string>): Record<string, string> => {
  try {
    // uses the real environment, not the isolated one
    bobNeovim ??= execFileSync("bob", ["which"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
    return { ...env, PATH: [path.dirname(bobNeovim), env["PATH"]].join(path.delimiter) }
  } catch {
    return env // bob is not in use
  }
}
