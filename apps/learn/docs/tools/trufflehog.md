---
title: "truffleHog / git-secrets"
sidebar_position: 1
source: TOOLS_AND_STACK.md#trufflehog
completed: false
---

# truffleHog / git-secrets

## Learning objectives

- Install and run truffleHog / git-secrets
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#trufflehog`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### truffleHog / git-secrets

| Field | Detail |
|-------|--------|
| **What it does** | Scans git repos for accidentally committed secrets (API keys, passwords, tokens) |
| **Install** | `pip install truffleHog` or `git clone https://github.com/awslabs/git-secrets && cd git-secrets && sudo make install` |
| **Verify** | `trufflehog filesystem /path/to/repo` |
| **Beginner resource** | [truffleHog docs](https://github.com/trufflesecurity/trufflehog) |
| **Use in services** | DevSecOps pipeline, code review, pre-launch audit |

---

## Try it yourself

Install truffleHog / git-secrets and run verify command from docs.



## Checkpoint

truffleHog / git-secrets installed or scheduled for correct week.


---

**Next:** [Hadolint](../tools/hadolint)

