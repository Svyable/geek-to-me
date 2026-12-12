# Formal replay, v1

The first exact theorem is the binary-sequence form of Cantor diagonalization. Lean 4.19.0 checks the theorem and explicit required statement; warnings are errors and axioms are audited. Run bash scripts/replay-proof.sh /tmp/proof-replay-v1.json. The official versioned release archive's actual SHA-256 is recorded, not independently pinned. The website publishes the record only after successful replay in Pages CI. The browser compares the bundled source hash; this is not a signed attestation or live Lean execution. Notebook references cannot set certified status, and no other graph assertion or notebook cell inherits proof status. Only checked-in code is executed.

## Catalogue expansion

`formal/catalogue.json` registers exact theorem identities, source paths, displayed statements and scoped Atlas associations. A single pinned compiler replays every registered source with an independent required-type check and axiom audit. Only a successful full run publishes `data/proof-catalogue-v1.json`; the original Cantor JSON remains compatible. Notebook cells choose a known theorem, never an imported certification claim. The Euclidean algorithm records establish a gcd invariant, strict decrease for a positive divisor, and the universal divisibility characterization; they do not verify the browser implementation. Lean core theorem reuse is explicit in the source.

## Exact catalogue statement checking

Every replay additionally generates a separate Lean example from the public catalogue statement and checks it against the named declaration. The record stores that exact string, and the browser rejects a mismatched statement. The Euclidean correctness theorem verifies a total fuel-based Lean implementation, not the browser implementation. The formal library is a directory of registered statements; a matching published CI record is required to display successful replay evidence.
