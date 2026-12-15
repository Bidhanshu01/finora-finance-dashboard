# Authentication and authorization

Human users authenticate at `POST /api/auth/login`. Passwords are bcrypt hashes; a JWT carries user ID, email, name and role. Protected routes verify the bearer token. Role middleware enforces admin, inventory-manager and analyst capabilities on the backend.

Agents use a separate `x-api-key` header. The backend resolves an active Agent record and checks permission strings such as `products:read`, `inventory:read`, `products:write` and `inventory:write`. MCP calls this same agent API. Never expose write tools to a read-only key. Production deployment should hash agent keys at rest, support rotation/revocation, use TLS, and audit every request.
