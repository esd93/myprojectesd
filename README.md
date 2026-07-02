# Network Role Lookup

A website that takes a network ID as input and looks up the company and
roles associated with it via an API.

## Structure

- `client/` — React (Vite) frontend with a search form for network IDs.
- `server/` — Express backend exposing `GET /api/networks/:networkId/roles`.

The backend currently returns data from an in-memory mock (see
`server/src/data/mockNetworks.js`) via a single service function,
`server/src/services/networkRoleService.js`. To connect the real company
API, replace the body of `getRolesByNetworkId` in that file with a call to
the real endpoint (using an `API_BASE_URL` / `API_KEY` from environment
variables) while keeping the same return shape — no other code needs to
change.

Try network IDs `NET-1001`, `NET-1002`, or `NET-1003` against the mock data.

## Getting started

```bash
npm install
npm run dev
```

This starts the Express API on `http://localhost:4000` and the Vite dev
server on `http://localhost:5173` (with `/api` requests proxied to the
backend). Open the Vite URL in your browser.

Run each side independently with `npm run dev:server` or `npm run dev:client`.

## Tests

```bash
npm test
```

Runs the backend's Node test suite (`server/test/`).

## Build

```bash
npm run build
```

Builds the production frontend bundle into `client/dist/`.
