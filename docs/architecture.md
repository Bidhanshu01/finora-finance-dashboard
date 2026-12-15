# Architecture

```mermaid
flowchart TD
  UI[React + Vite Admin] --> API[Express REST API]
  API --> AUTH[JWT + RBAC]
  API --> DB[(MongoDB / Mongoose)]
  API --> AI[Prompt intent service]
  EXT[External AI Agent] --> AGENT[Agent API + API key scopes]
  AGENT --> API
  MCP[MCP stdio server] --> AGENT
  AI --> DB
```

The frontend is a presentation client. The backend is the security boundary and validates roles, payloads and agent scopes. The MCP server calls authenticated agent HTTP endpoints; it never connects directly to MongoDB. Sample demo mode runs in the browser and is not a substitute for persistence.
