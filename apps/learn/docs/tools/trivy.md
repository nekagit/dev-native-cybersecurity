---
title: "Trivy"
sidebar_position: 1
source: TOOLS_AND_STACK.md#trivy
completed: false
---

# Trivy

## Learning objectives

- Install and run Trivy
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#trivy`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### Trivy

| Field | Detail |
|-------|--------|
| **What it does** | Comprehensive security scanner — container images, filesystems, git repos, IaC |
| **Install** | `sudo apt install wget apt-transport-https gnupg lsb-release` → see https://aquasecurity.github.io/trivy/latest/getting-started/installation/ |
| **Verify** | `trivy image nginx:latest` |
| **Beginner resource** | [Trivy docs](https://aquasecurity.github.io/trivy/) |
| **Use in services** | Dependency audit, Docker hardening, DevSecOps pipeline |

## Try it yourself

Install Trivy and run verify command from docs.



## Checkpoint

Trivy installed or scheduled for correct week.


---

**Next:** [truffleHog / git-secrets](../tools/trufflehog)

