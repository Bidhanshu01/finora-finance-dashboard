# Database design

- **User**: name, unique lowercase email, bcrypt password hash, role, timestamps.
- **Product**: unique SKU, name, category, price, stock, size, color, description, reorder level, timestamps.
- **StockMovement**: product reference, SKU snapshot, signed quantity change, reason, actor, timestamps.
- **Sale**: unique order ID, optional product reference, SKU/product name snapshot, quantity, unit price, total, status, soldAt.
- **Agent**: name, unique API key, permission strings, active state.
- **ActivityLog**: actor, action, details, source, timestamps.

Product to StockMovement and Product to Sale are one-to-many relationships. Sale keeps product name/SKU snapshots so historical reports remain readable if a product changes.
