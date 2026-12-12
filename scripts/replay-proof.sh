#!/usr/bin/env bash
# Replay only the checked-in catalogue, never uploaded notebook code.
set -euo pipefail
cd "$(dirname "$0")/.."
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
python3 - "$lean" "$out" "$lean_version" "$archive_hash" <<'PY'
import hashlib, json, os, pathlib, re, subprocess, sys, tempfile
lean, out, version, archive_hash = sys.argv[1:]
out = pathlib.Path(out)
bundle = out.with_name("proof-catalogue-v1.json")
bundle.unlink(missing_ok=True)
specs = json.loads(pathlib.Path("formal/catalogue.json").read_text())
records = []
commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
for spec in specs:
    source = spec["sourcePath"]
    name = spec["theorem"]
    # Independently elaborate the exact public catalogue statement against the theorem.
    # The source itself is unchanged; the generated check is part of the replay trace.
    source_text = pathlib.Path(source).read_text()
    statement = spec["statement"]
    with tempfile.TemporaryDirectory(dir="formal", prefix="replay-") as check_dir:
        checked = pathlib.Path(check_dir) / "ReplayCheck.lean"
        checked.write_text(source_text + "\nexample : " + statement + " := " + name + "\n")
        proc = subprocess.run([lean, str(checked)], capture_output=True, text=True, timeout=60)
    trace = proc.stdout + proc.stderr
    print(trace, flush=True)
    if proc.returncode or not any(line.startswith(name + " ") for line in trace.splitlines()):
        raise SystemExit("Replay failed: " + name)
    match = re.search(r"'" + re.escape(name) + r"' depends on axioms: \[([^\]]*)\]", trace)
    if match:
        axioms = [a.strip() for a in match.group(1).split(",") if a.strip()]
    elif "'" + name + "' does not depend on any axioms" in trace:
        axioms = []
    else:
        raise SystemExit("Missing axiom audit: " + name)
    if not set(axioms) <= {"propext", "Quot.sound", "Classical.choice"} or "sorryAx" in trace:
        raise SystemExit("Unapproved axiom or admitted proof: " + name)
    records.append({
        "schemaVersion": 1, "proofId": spec["id"], "status": "passed",
        "theorem": name, "statement": statement, "sourcePath": source, "sourceSha256": hashlib.sha256(pathlib.Path(source).read_bytes()).hexdigest(),
        "sourceCommit": commit, "leanVersion": version, "toolchain": "leanprover/lean4:v4.19.0",
        "archiveSha256": archive_hash, "axioms": axioms, "trace": trace,
        "runId": os.environ.get("GITHUB_RUN_ID"), "repository": os.environ.get("GITHUB_REPOSITORY"),
    })
assert len({r["proofId"] for r in records}) == len(records)
# Preserve the original Cantor record URL and publish the complete catalogue only after all pass.
def write(path, data):
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    temp.replace(path)
write(out, next(r for r in records if r["proofId"] == "cantor-diagonal-v1"))
write(bundle, {"schemaVersion": 1, "records": records})
print("Replayed", len(records), "exact theorems and independently checked catalogue statements.")
PY
