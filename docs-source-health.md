# Mathematical source health

Run the manual GitHub Actions workflow **Review mathematical source health** to produce a downloadable JSON report, or run `npm run build` then `node scripts/audit-sources.mjs docs/data source-health.json`. Tests: `node --test scripts/audit-sources.test.mjs`.

The audit deduplicates the public graph, universe and library URLs while preserving references back to all entries. It reports HTTP status, redirects without following them, potential missing resources, restrictions and inconclusive network failures. An accessible URL does not validate its mathematical claims or license. A failed request is not grounds for automatic deletion. Review publisher redirects and archival access manually before editing source metadata. The external network audit is deliberately separate from the deterministic PR gate; tests run without any network access. No account data or private learner material is collected.
