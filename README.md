# sandbox

Pi coding agent running inside a Docker sandbox, orchestrated by Sandcastle.

## Setup

```bash
# Build the Docker image (pi + Node 22 + git/gh)
docker build -t sandcastle:sandbox -f .sandcastle/Dockerfile .
```

## Interactive (TUI)

Launches pi's TUI inside the container with your dotfiles mounted:

```bash
npx tsx .sandcastle/interactive-pi.mts
```

## Batch (AFK)

Runs pi non-interactively against `.sandcastle/prompt.md`:

```bash
npx tsx .sandcastle/main.mts
```
