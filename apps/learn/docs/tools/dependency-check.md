---
title: "OWASP Dependency-Check"
sidebar_position: 1
source: TOOLS_AND_STACK.md#owasp-dependency-check
completed: false
---

# OWASP Dependency-Check

## Learning objectives

- Install and run OWASP Dependency-Check
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#owasp-dependency-check`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### OWASP Dependency-Check

| Field | Detail |
|-------|--------|
| **What it does** | Scans project dependencies for known CVEs across multiple languages |
| **Install** | Download from https://owasp.org/www-project-dependency-check/ or `sudo apt install dependency-check` |
| **Verify** | `dependency-check --scan /path/to/project --format HTML` |
| **Beginner resource** | [OWASP Dependency-Check docs](https://jeremylong.github.io/DependencyCheck/) |
| **Use in services** | Dependency audit, SBOM generation |

## Try it yourself

Install OWASP Dependency-Check and run verify command from docs.



## Checkpoint

OWASP Dependency-Check installed or scheduled for correct week.


---

**Next:** [Trivy](../tools/trivy)

