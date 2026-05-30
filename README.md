# widget-store-api

A small demo Express API for a fictional widget store. This repository exists as
a **target repo** for the ADI agent ecosystem — agents pick up a ticket and open
a pull request against this code.

## Run

```bash
npm install
npm start          # listens on :3000
npm test           # smoke test
```

## Endpoints

| Method | Path           | Description            |
|--------|----------------|------------------------|
| GET    | `/health`      | Health check           |
| GET    | `/widgets`     | List widgets           |
| GET    | `/widgets/:id` | Get one widget         |
| POST   | `/widgets`     | Create a widget        |

## Dependencies

| Package | Version  |
|---------|----------|
| express | 4.18.2   |
| lodash  | 4.17.4   |
| axios   | 0.21.1   |

> **Note:** Some dependency versions are intentionally outdated so the ecosystem
> agents have a realistic security patch to apply. See [`SECURITY.md`](./SECURITY.md).
