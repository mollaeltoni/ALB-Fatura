# ALB-Fatura

A cloud-ready TypeScript/Node.js starter for integrating with Albania's fiscalization DataService. It exposes an Express API to validate invoice payloads and forward them to the fiscalization endpoint.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set environment variables:
   - `PORT` (optional, defaults to 3000)
   - `DATASERVICE_BASE_URL` (e.g., test endpoint)
   - `DATASERVICE_TOKEN` (access token for DataService)
3. Run in development mode:
   ```bash
   npm run dev
   ```
4. Build and start production bundle:
   ```bash
   npm run build
   npm start
   ```

## API

### Health check
- `GET /health` → `{ "status": "ok" }`

### Submit invoice
- `POST /invoices` with a JSON body matching the schema in `src/types/invoice.ts`.
- Responds with a placeholder fiscalization result. Replace the implementation in `FiscalizationClient` with the official signing, schema mapping, and QR rules from the tax authority.

## Next steps
- Implement XML/JSON mapping to the official DataService schema.
- Add digital signature creation and certificate handling.
- Enrich logging, auditing, and persistence for submissions.
- Add integration tests against the official test environment.
