# Test plan

| Test | Steps | Expected result |
|---|---|---|
| Health | GET `/api/health` | 200 and service status |
| Login | POST valid seeded admin credentials | JWT returned |
| Invalid login | POST wrong password | 401 |
| Product read | JWT GET `/api/products` | Product list |
| Create product | Manager JWT POST `/api/products` | 201 |
| Delete as manager | Manager JWT DELETE `/api/products/:id` | 403 |
| Delete as admin | Admin JWT DELETE `/api/products/:id` | Deleted |
| Inventory update | Manager JWT PATCH `/api/inventory/:id` | Quantity updated and movement recorded |
| Analyst write | Analyst JWT POST `/api/products` | 403 |
| Agent read | Valid read-only key GET `/api/agent/inventory` | 200 |
| Agent write | Read-only key PATCH agent inventory | 403 |
| Prompt low stock | POST `/api/assistant` with low-stock prompt | Filtered records |
| UI demo | Login using demo mode | Dashboard and sample navigation render |

Run manually with curl/Postman after seeding. These tests are a plan; no automated test runner is included yet.
