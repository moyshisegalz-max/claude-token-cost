# token-cost

A Claude Code mod that shows, in every session, how many tokens the session has used and its estimated cost. A line above the prompt and in the status line reads:

```
💰 ~$0.412 · in 85.3k · out 6.2k · cache read 71.0k · 4 turns (estimate)
```

- **Cost** is the same figure `/cost` shows: a client-side estimate, not the bill. On a subscription, usage inside the plan is not billed in dollars.
- **in / out** are input tokens (cache reads and writes included) and output tokens, subagents included, counted from when the mod loaded.

## Install

At the prompt of a terminal session:

```
/plugin install token-cost --marketplace moyshisegalz-max/claude-token-cost
```

From a shell:

```bash
claude plugin install token-cost --marketplace moyshisegalz-max/claude-token-cost
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `moyshisegalz-max/claude-token-cost`, then Add plugin.

This repository is private: it installs only for people who can read it on GitHub and whose machine already holds a git credential for github.com (an SSH key, or `gh auth login` then `gh auth setup-git`).
