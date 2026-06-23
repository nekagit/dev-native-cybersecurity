---
title: "Metasploit (Lab Only)"
sidebar_position: 1
source: TOOLS_AND_STACK.md#metasploit
completed: false
---

# Metasploit (Lab Only)

## Learning objectives

- Install and run Metasploit (Lab Only)
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#metasploit`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### Metasploit Framework

| Field | Detail |
|-------|--------|
| **What it does** | Penetration testing framework — exploits, payloads, post-exploitation modules |
| **Install** | Via TryHackMe rooms (recommended) or `curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && chmod 755 msfinstall && ./msfinstall` |
| **Verify** | `msfconsole` → `help` |
| **Beginner resource** | [TryHackMe — Metasploit Intro](https://tryhackme.com/room/rpmetasploit) |
| **Use in services** | Limited pentest only — **lab use and validated techniques only; never on client production without explicit written authorization** |

---

## Try it yourself

Install Metasploit (Lab Only) and run verify command from docs.



## Checkpoint

Metasploit (Lab Only) installed or scheduled for correct week.


---

**Next:** [Semgrep](../tools/semgrep)

