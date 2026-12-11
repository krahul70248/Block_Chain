# SimpleStorage wallet frontend

Run `npm ci`, copy `.env.example` to `.env.local`, and configure the chain ID and address of a SimpleStorage contract you deployed on a local development chain. Run `npm run dev`.

Reads and writes are blocked if the wallet is on the wrong chain, the address is invalid, or the address has no deployed bytecode. The checks are safety guards, not verification of contract identity or an audit. Use only a known local deployment for coursework. Refresh the displayed value with Read Value after external changes.

Run `npm run lint`, `npm test`, and `npm run build` to verify the frontend.
