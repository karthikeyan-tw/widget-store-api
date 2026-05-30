# Zendesk ticket draft — copy/paste this

Use this when filing the ticket the ADI agents will pick up.

---

**Subject:** Security patch: upgrade vulnerable `lodash` dependency in widget-store-api

**Type:** Incident / Task
**Priority:** High

**Description:**

Our dependency scan flagged the `widget-store-api` service as running `lodash@4.17.4`,
which has multiple known high-severity vulnerabilities:

- CVE-2021-23337 — command injection via `_.template`
- CVE-2020-8203 — prototype pollution in `_.merge` (we call `_.merge` on untrusted
  request bodies in `POST /widgets`, so this is directly exploitable)
- CVE-2019-10744 — prototype pollution in `defaultsDeep`

**Requested change:**

Upgrade `lodash` to `4.17.21` in `package.json` and refresh the lockfile.
`npm audit` should report 0 lodash vulnerabilities and `npm test` should still pass.

**Repository:** <your-github-username>/widget-store-api
**Acceptance criteria:**
- `package.json` pins `lodash` at `4.17.21` (or `^4.17.21`)
- `npm audit` is clean for lodash
- `npm test` passes
- A pull request is opened with the change

---

> Tip: keep the `axios@0.21.1` bump (see SECURITY.md) for a second ticket if you
> want to test the agents on more than one task.
