# Security notes

This demo app intentionally pins outdated dependency versions so the ADI agents
have a concrete security patch to perform.

## Known issues in current dependencies

### lodash 4.17.4 (primary)

- **CVE-2021-23337** — Command injection via `_.template`.
- **CVE-2020-8203** — Prototype pollution in `_.merge` / `_.set` (this app calls
  `_.merge` on untrusted request bodies in `POST /widgets`).
- **CVE-2019-10744** — Prototype pollution in `defaultsDeep`.

**Fix:** upgrade `lodash` to `4.17.21`.

### axios 0.21.1 (secondary)

- **CVE-2021-3749** — Inefficient regular expression complexity (ReDoS).
- **CVE-2023-45857** — Cross-site request forgery / credential leakage on
  redirects.

**Fix:** upgrade `axios` to `^1.7.0` (or at minimum `0.21.2`).

## Verifying

```bash
npm install
npm audit
npm test
```
