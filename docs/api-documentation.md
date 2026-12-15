# API documentation

Base URL: `http://localhost:5000/api`.

## Login
`POST /auth/login`
```json
{"email":"admin@urbancart.demo","password":"UrbanCart123!"}
```
Returns a JWT and a user summary.

## Products
`GET /products?q=shoe&category=Footwear`
`POST /products` with a product JSON body.
`PATCH /products/:id` with fields to update.
`DELETE /products/:id` (admin only).

## Inventory
`GET /inventory`
`GET /inventory/movements`
`PATCH /inventory/:id` body: `{"quantity":25,"reason":"Cycle count"}`.

## Sales
`GET /sales`
`GET /sales/summary`.

## Agent API
All requests require `x-api-key`.
`GET /agent/products`, `/agent/inventory`, `/agent/sales`.
`POST /agent/products` requires `products:write`.
`PATCH /agent/inventory/:id` requires `inventory:write`.

## Prompt assistant
`POST /assistant` body: `{"prompt":"Show total inventory value"}`. Supported intents are documented in the root README. The service does not permit free-form database queries.
