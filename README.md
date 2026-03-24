# FreshCart BD

FreshCart BD is a small ecommerce starter with:

- A React + Vite storefront frontend
- A FastAPI backend with OAuth2 auth, admin APIs, and SQLite persistence

The codebase is organized into pages, components, services, routing, and backend modules so it is easier to extend than the original single-file setup.

## Stack

- React
- React Router
- Vite
- FastAPI
- SQLite
- JWT bearer auth

## Frontend Structure

```text
src/
├── app/
│   └── router.jsx
├── components/
│   ├── admin/
│   ├── auth/
│   ├── layout/
│   └── storefront/
├── context/
│   └── AuthContext.jsx
├── hooks/
│   └── useAuth.js
├── lib/
│   ├── http.js
│   └── session.js
├── pages/
│   ├── AdminPage.jsx
│   ├── AuthPage.jsx
│   └── StorefrontPage.jsx
├── services/
│   ├── adminService.js
│   ├── authService.js
│   └── catalogService.js
├── utils/
│   └── format.js
├── App.jsx
├── data.js
├── main.jsx
└── styles.css
```

## Backend Structure

```text
backend/
├── routers/
│   ├── admin.py
│   ├── auth.py
│   └── catalog.py
├── auth.py
├── config.py
├── database.py
├── main.py
├── repository.py
├── schemas.py
├── serializers.py
├── requirements.txt
└── freshcart.db
```

## Routes

- `/` storefront
- `/signin` sign in
- `/signup` sign up
- `/admin` admin dashboard

## Backend API

- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/token`
- `GET /api/auth/me`
- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/{product_id}`
- `DELETE /api/products/{product_id}`
- `GET /api/orders`
- `PUT /api/orders/{order_id}`
- `GET /api/dashboard`

## Auth

- OAuth2 password flow is used for signin
- JWT bearer tokens are stored in local storage on the frontend
- Admin-only APIs are protected by role checks
- Default admin: `admin@freshcart.local` / `admin12345`

## Database

- All runtime data is stored in `backend/freshcart.db`
- The backend creates tables automatically on startup
- If the `users` table is empty, the default admin account is seeded

## Run

1. Install frontend packages:

```bash
npm.cmd install
```

2. Create and activate a virtual environment:

```bash
python -m venv .venv
.venv\Scripts\activate
```

3. Install backend packages:

```bash
pip install -r backend/requirements.txt
```

4. Start FastAPI:

```bash
uvicorn backend.main:app --reload
```

5. Start Vite:

```bash
npm.cmd run dev
```
