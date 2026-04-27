/**
 * Interactive pi session inside a Docker sandbox.
 *
 * Launches pi's TUI inside a container with your dotfiles mounted in.
 * This is your primary pi environment — pi runs in isolation, not on the host.
 *
 * Usage:
 *   npx tsx .sandcastle/interactive-pi.mts
 *
 * Prerequisites:
 *   1. Docker daemon running
 *   2. Build the image first:  docker build -t sandcastle:sandbox -f .sandcastle/Dockerfile .
 *   3. DEEPSEEK_API_KEY set in your environment (sandcastle resolves from process.env)
 */

import { interactive, pi } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";

const { commits, branch, exitCode, preservedWorktreePath } = await interactive({
  name: "pi-deepseek",

  agent: pi("deepseek-v4-pro"),

  sandbox: docker({
    // Mount your dotfiles into the container's home directory
    mounts: [
      // Shell config
      { hostPath: "~/.shrc", sandboxPath: "/home/agent/.shrc", readonly: true },
      { hostPath: "~/.zshrc", sandboxPath: "/home/agent/.zshrc", readonly: true },
      { hostPath: "~/.bashrc", sandboxPath: "/home/agent/.bashrc", readonly: true },

      // Git config omitted — Sandcastle handles safe.directory itself.
      // Set name/email via env vars if needed: GIT_AUTHOR_NAME, GIT_AUTHOR_EMAIL, etc.

      // SSH keys for git push/pull
      { hostPath: "~/.ssh", sandboxPath: "/home/agent/.ssh", readonly: true },

      // GPG for signed commits
      { hostPath: "~/.gnupg", sandboxPath: "/home/agent/.gnupg" },

      // Pi config (models.json, themes, etc.) — writable so pi can save sessions
      { hostPath: "~/.pi", sandboxPath: "/home/agent/.pi" },
    ],
  }),

  // pi's TUI doesn't need a prompt — you'll type one interactively.
  // Or uncomment this to start with a pre-filled prompt:
  // prompt: "Explore this codebase and understand how it works.",
});

console.log(`\n--- Session ended ---`);
console.log(`Commits: ${commits.length} (${commits.map(c => c.sha).join(", ") || "none"})`);
console.log(`Branch: ${branch}`);
console.log(`Exit code: ${exitCode}`);
if (preservedWorktreePath) {
  console.log(`Preserved worktree: ${preservedWorktreePath}`);
}
