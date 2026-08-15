#!/usr/bin/env bash
# Run practice workflow for a mock customer ID
# Usage: ./run-mock-practice.sh MOCK-4.1

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORTFOLIO_DIR="$(dirname "$SCRIPT_DIR")"
REPORTS_DIR="$PORTFOLIO_DIR/sample-reports"
MOCK_ID="${1:?Usage: run-mock-practice.sh MOCK-4.1}"

mkdir -p "$REPORTS_DIR"

case "$MOCK_ID" in
  MOCK-4.1)
    echo "=== MOCK-4.1 Werkzeug Online Shop — Dependency Audit ==="
  "$SCRIPT_DIR/dependency-audit.sh" "${2:-.}" "$REPORTS_DIR/MOCK-4.1-dependency-audit.md"
    ;;
  MOCK-1.1)
    echo "=== MOCK-1.1 RheinLog — Web App Headers Check ==="
    URL="${2:-https://example.com}"
    "$SCRIPT_DIR/security-headers-check.sh" "$URL" "$REPORTS_DIR/MOCK-1.1-headers-report.md"
    echo "Next: Run SecureScan at http://localhost:3003 on $URL"
    ;;
  MOCK-1.4)
    echo "=== MOCK-1.4 GreenCart — Pre-launch quick audit ==="
    URL="${2:-https://example.com}"
    "$SCRIPT_DIR/security-headers-check.sh" "$URL" "$REPORTS_DIR/MOCK-1.4-prelaunch-headers.md"
    "$SCRIPT_DIR/dependency-audit.sh" "${3:-.}" "$REPORTS_DIR/MOCK-1.4-prelaunch-deps.md"
    ;;
  *)
    echo "Unknown mock ID: $MOCK_ID"
    echo "Supported: MOCK-4.1, MOCK-1.1, MOCK-1.4"
    echo "See .cursor/sales/mock-customers/ for all 19 scenarios"
    exit 1
    ;;
esac

echo "Done. Reports in $REPORTS_DIR"
