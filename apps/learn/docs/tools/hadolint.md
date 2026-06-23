---
title: "Hadolint"
sidebar_position: 1
source: TOOLS_AND_STACK.md#hadolint
completed: false
---

# Hadolint

## Learning objectives

- Install and run Hadolint
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#hadolint`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### Hadolint

| Field | Detail |
|-------|--------|
| **What it does** | Dockerfile linter — checks for best practices and security issues |
| **Install** | `wget -O hadolint https://github.com/hadolint/hadolint/releases/latest/download/hadolint-Linux-x86_64 && chmod +x hadolint && sudo mv hadolint /usr/local/bin/` |
| **Verify** | `hadolint Dockerfile` |
| **Beginner resource** | [Hadolint GitHub](https://github.com/hadolint/hadolint) |
| **Use in services** | Docker hardening |

## Try it yourself

Install Hadolint and run verify command from docs.



## Checkpoint

Hadolint installed or scheduled for correct week.


---

**Next:** [Docker Bench Security](../tools/docker-bench)

