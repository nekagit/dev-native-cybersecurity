---
title: "Wireshark"
sidebar_position: 1
source: TOOLS_AND_STACK.md#wireshark
completed: false
---

# Wireshark

## Learning objectives

- Install and run Wireshark
- Know which service uses this tool

## Source reference

Canonical: [`TOOLS_AND_STACK.md#wireshark`](../../../../cybersec-startup/TOOLS_AND_STACK.md)

## Concept

### Wireshark

| Field | Detail |
|-------|--------|
| **What it does** | Network protocol analyzer — captures and inspects network traffic in real time |
| **Install** | `sudo apt install wireshark` (add user to wireshark group: `sudo usermod -aG wireshark $USER`) |
| **Verify** | Launch Wireshark → capture on loopback → browse to http://localhost |
| **Beginner resource** | [Wireshark User Guide](https://www.wireshark.org/docs/wsug_html_chunked/) |
| **Use in services** | API security review, mobile app testing, infrastructure audit |

## Try it yourself

Install Wireshark and run verify command from docs.



## Checkpoint

Wireshark installed or scheduled for correct week.


---

**Next:** [Nessus Essentials](../tools/nessus)

