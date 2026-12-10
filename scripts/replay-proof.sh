#!/usr/bin/env bash
# Replay only the checked-in theorem, never uploaded notebook code.
set -euo pipefail
cd "$(dirname "$0")/.."
source_file=formal/CantorDiagonal.lean
out="$1"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
archive="$tmp/lean.tar.zst"
curl --fail --location --retry 3 --max-time 240 \
  https://github.com/leanprover/lean4/releases/download/v4.19.0/lean-4.19.0-linux.tar.zst -o "$archive"
archive_hash="$(sha256sum "$archive" | cut -d ' ' -f1)"
tar --zstd -xf "$archive" -C "$tmp"
lean="$tmp/lean-4.19.0-linux/bin/lean"
lean_version="$("$lean" --version)"
[[ "$lean_version" == *"version 4.19.0,"* ]] || { echo "Unexpected Lean version"; exit 1; }
mkdir -p "$(dirname "$out")"
rm -f "$out"
timeout 60 "$lean" "$source_file" >"$tmp/trace.txt" 2>&1 || { cat "$tmp/trace.txt"; exit 1; }
cat "$tmp/trace.txt"
python3 - "$source_file" "$out" "$tmp/trace.txt" "$lean_version" "$archive_hash" <<'PY'
import hashlib, json, os, pathlib, re, subprocess, sys
source, out, trace_file, version, archive_hash = sys.argv[1:]
trace = pathlib.Path(trace_file).read_text()
name = "GeekToMe.cantor_diagonal"
if not any(line.startswith(name + " ") for line in trace.splitlines()):
    raise SystemExit("Missing theorem type trace")
match = re.search(r"'" + re.escape(name) + r"' depends on axioms: \[([^\]]*)\]", trace)
if match:
    axioms = [a.strip() for a in match.group(1).split(",") if a.strip()]
elif "'" + name + "' does not depend on any axioms" in trace:
    axioms = []
else:
    raise SystemExit("Missing axiom audit")
if not set(axioms) <= {"propext", "Quot.sound", "Classical.choice"} or "sorryAx" in trace:
    raise SystemExit("Unapproved axiom or admitted proof")
record = {
    "schemaVersion": 1, "proofId": "cantor-diagonal-v1", "status": "passed",
    "theorem": name, "sourcePath": source, "sourceSha256": hashlib.sha256(pathlib.Path(source).read_bytes()).hexdigest(),
    "sourceCommit": subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip(),
    "leanVersion": version, "toolchain": "leanprover/lean4:v4.19.0",
    "archiveSha256": archive_hash, "axioms": axioms, "trace": trace,
    "runId": os.environ.get("GITHUB_RUN_ID"), "repository": os.environ.get("GITHUB_REPOSITORY"),
}
pathlib.Path(out).write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
PY
