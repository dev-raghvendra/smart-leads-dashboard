# Smart Leads Dashboard — API Documentation

Base URL: `http://localhost:5000/api` (development)

All protected routes require header: `Authorization: Bearer <token>`

---

## Health Check

### `GET /health`

**Response 200**
```json
{ "success": true, "message": "API is running" }
```

---

## Authentication

### `POST /auth/register`

Register a new user.

**Body**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "sales"
}
```

| Field    | Type   | Required | Notes                    |
|----------|--------|----------|--------------------------|
| name     | string | yes      |                          |
| email    | string | yes      | Valid email              |
| password | string | yes      | Min 6 characters         |
| role     | string | no       | `admin` or `sales` (default: sales) |

**Response 201**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": { "id": "...", "name": "...", "email": "...", "role": "sales" },
    "token": "jwt_token_here"
  }
}
```

---

### `POST /auth/login`

**Body**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response 200** — Same shape as register.

**Errors:** `401` Invalid credentials

---

### `GET /auth/me` 🔒

Get current authenticated user.

**Response 200**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
}
```

---

## Leads

### `GET /leads` 🔒

List leads with filtering, search, sort, and pagination.

**Query Parameters**

| Param  | Type   | Description                              |
|--------|--------|------------------------------------------|
| page   | number | Page number (default: 1)                 |
| status | string | `New`, `Contacted`, `Qualified`, `Lost`  |
| source | string | `Website`, `Instagram`, `Referral`       |
| search | string | Search by name or email (case-insensitive) |
| sort   | string | `latest` (default) or `oldest`           |

**Response 200**
```json
{
  "success": true,
  "data": [ /* lead objects */ ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

**RBAC:** Sales users only see leads they created. Admins see all leads.

---

### `GET /leads/export` 🔒

Export filtered leads as CSV. Same query params as list (no pagination).

**Response 200** — `text/csv` file download

---

### `GET /leads/:id` 🔒

Get single lead details.

**Response 200**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "status": "Qualified",
    "source": "Instagram",
    "createdBy": { "_id": "...", "name": "...", "email": "..." },
    "createdAt": "2026-05-19T...",
    "updatedAt": "2026-05-19T..."
  }
}
```

---

### `POST /leads` 🔒

Create a new lead.

**Body**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "New",
  "source": "Instagram"
}
```

**Response 201**

---

### `PUT /leads/:id` 🔒

Update a lead. All body fields optional.

**Response 200**

**RBAC:** Sales can only update their own leads.

---

### `DELETE /leads/:id` 🔒

Delete a lead.

**Response 200**
```json
{ "success": true, "message": "Lead deleted" }
```

---

## Error Response Format

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "email", "message": "Valid email is required" }
  ]
}
```

| Status | Meaning              |
|--------|----------------------|
| 400    | Validation error     |
| 401    | Unauthorized         |
| 403    | Forbidden (RBAC)     |
| 404    | Not found            |
| 409    | Conflict (duplicate) |
| 500    | Server error         |
