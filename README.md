# UrbanCart — Agentic E-Commerce Admin & Inventory Management

UrbanCart is a college-project implementation of an admin-side commerce operations platform. It includes a React dashboard, Express/MongoDB API, role-based human authentication, a separate agent API, and an MCP stdio server.

> **Implementation honesty:** The dashboard has a local demo mode with sample UI data. Database-backed login, catalog CRUD, inventory adjustment, sales reads, agent API reads/writes, seed data and basic prompt operations are implemented in the backend. Gemini integration, true Excel preview/import, fully dynamic prompt-generated charts, complete agent CRUD/permissions UI, and production-grade MCP transport/auth lifecycle are extension items—not represented as completed. The AI assistant currently uses safe predefined server-side intent handlers; it does not call an LLM.

## Stack
- Frontend: React 18, Vite, Tailwind CSS, Lucide React, Recharts, Axios
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- Agent interface: API key protected JSON routes
- MCP: official `@modelcontextprotocol/sdk` with stdio transport
- Imports: sample CSVs included; XLSX dependency included for the next import workflow

## Architecture
React UI → Express REST API → Mongoose models → MongoDB. Human users authenticate with JWT and role checks. External agents authenticate separately with `x-api-key` and permission scopes. The MCP server exposes read tools and calls the agent API rather than connecting directly to MongoDB.

## Requirements
Node.js 20+, npm, MongoDB Community or MongoDB Atlas.

## Run locally
1. Copy `.env.example` to `backend/.env` (or set the variables in your shell). Set a strong `JWT_SECRET`, MongoDB URI and agent key.
2. Start MongoDB.
3. Install dependencies:
   ```bash
   npm install
   npm run install:all
   ```
4. Seed demo data:
   ```bash
   npm run seed
   ```
5. Start frontend and backend:
   ```bash
   npm run dev
   ```
6. Open http://localhost:5173. Backend health: http://localhost:5000/api/health.
7. Start MCP in another terminal after configuring its environment:
   ```bash
   npm run mcp
   ```

Frontend demo mode is available from the login screen without starting the backend. For database-backed sign-in, seed first.

## Demo human credentials
All seeded accounts use password `UrbanCart123!`:
- Admin: `admin@urbancart.demo`
- Inventory manager: `manager@urbancart.demo`
- Analyst / viewer: `analyst@urbancart.demo`

Demo agent key: `demo-agent-key-change-me` (read-only scopes). Change it before any deployment.

## Human roles
- `admin`: full catalog access, user management
- `inventory_manager`: catalog create/update and stock adjustments; no product deletion or user management
- `analyst`: read-only dashboard/product/inventory/sales views

Backend middleware is the authority; frontend visibility is not treated as security.

## API overview
Human JWT:
- `POST /api/auth/login` — `{ "email": "...", "password": "..." }`
- `GET /api/auth/me`
- `GET /api/auth/users` — admin only
- `POST /api/auth/users` — admin only
- `GET /api/products`
- `POST /api/products` — admin / inventory manager
- `PATCH /api/products/:id` — admin / inventory manager
- `DELETE /api/products/:id` — admin only
- `GET /api/inventory`
- `GET /api/inventory/movements`
- `PATCH /api/inventory/:id` — `{ "quantity": 24, "reason": "Cycle count" }`
- `GET /api/sales`
- `GET /api/sales/summary`
- `POST /api/assistant` — safe predefined prompt intents

Agent API: send `x-api-key: <key>`:
- `GET /api/agent/products`
- `GET /api/agent/products/:id`
- `GET /api/agent/inventory`
- `GET /api/agent/sales`
- `POST /api/agent/products` — requires `products:write`
- `PATCH /api/agent/inventory/:id` — requires `inventory:write`

Consistent JSON error shape: `{ "message": "..." }`. Successful agent read responses are wrapped as `{ "data": ... }`.

## MCP tools
- `get_products`
- `get_inventory`
- `get_sales`
- `get_product_by_id`

The MCP server uses `BACKEND_URL` and `MCP_AGENT_API_KEY`. The configured demo agent is read-only, so MCP read tools work; write tools are deliberately not exposed until a separately permissioned write agent is configured. Example client config:
```json
{
  "mcpServers": {
    "urbancart": {
      "command": "node",
      "args": ["/absolute/path/to/urban-cart/mcp-server/src/index.js"],
      "env": {
        "BACKEND_URL": "http://localhost:5000/api",
        "MCP_AGENT_API_KEY": "your-agent-key"
      }
    }
  }
}
```

## Sample prompts
- `Show all products with stock below 10.`
- `Show total inventory value.`
- `Show the top 5 selling products.`
- `Show a sales summary.`

The prompt endpoint only supports explicit, predefined intents. Unknown prompts return help text. Product add and stock update requests return review/confirmation payloads and do not silently mutate data.

## Sample data
`frontend/public/sample-inventory.csv` and `frontend/public/sample-sales.csv` are provided. Seed script generates 10 products and 28 sample sales.

## Deployment notes
Deploy frontend and backend separately. Configure `VITE_API_URL` at frontend build time. Use managed MongoDB, HTTPS, strong secrets, restricted CORS, API-key rotation, rate limiting, monitoring and backups. Never deploy the demo agent key or demo passwords. Configure a proper secret manager. The MCP stdio process should run in a trusted agent host.

## Five-minute demo script
1. **0:00–0:35** — Introduce UrbanCart as an admin-side commerce operations system.
2. **0:35–1:20** — Sign in as admin; tour overview cards, revenue chart, stock health and low-stock list.
3. **1:20–2:00** — Open Products; search SKUs; add a sample product; show inventory quantities and adjust stock.
4. **2:00–2:40** — Open Sales and Analytics; explain sample transactions and trend charts.
5. **2:40–3:25** — Open AI Assistant; ask for low-stock products and inventory value; explain permission checks and confirmation-first write design.
6. **3:25–4:15** — Show agent endpoints and API-key permission model; make a read-only inventory request.
7. **4:15–4:45** — Show MCP tools and client configuration.
8. **4:45–5:00** — Summarize security, architecture, sample data and future integration work.

## Before submission
Run the test cases in `docs/testing.md`, capture your own screenshots, replace demo secrets, and verify every claimed feature on the machine you will present from.
