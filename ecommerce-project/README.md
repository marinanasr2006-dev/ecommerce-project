# Forma — Frontend E-Commerce

A React + React Bootstrap-style frontend e-commerce project with a customer storefront and a separate admin dashboard. It uses DummyJSON for demo product, user, cart, and customer-authentication API calls.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open the folder in VS Code.
4. Open the terminal in the folder (the folder containing `package.json`).
5. Run:

```bash
npm install
npm run dev
```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Demo access

**Customer**
- Username: `emilys`
- Password: `emilyspass`

**Admin (local demo account)**
- Email: `admin@forma.com`
- Password: `Admin123`

The admin account is a frontend demo credential. It is not a secure production authentication system.

## Features

- Customer storefront, product details, search, category filtering, sorting, pagination
- Local cart and favorites
- Customer login using DummyJSON authentication
- Local demo registration
- Separate admin dashboard
- Product add, edit, delete
- User list and remove action
- Cart list and delete action
- Responsive layouts

## Important API note

DummyJSON is a mock API. Its add/update/delete endpoints return simulated responses; they do not permanently change the remote database. Product/cart/user changes are reflected in the current app session where implemented. The customer cart and favorites are saved in browser Local Storage. Registration and admin login are local frontend demonstrations.

For a real production store, connect a backend with secure role-based authentication, persistent database writes, authorization checks, and a real payment provider.

## Tech stack

- React 18
- Vite
- React Router
- Bootstrap 5
- Axios
- DummyJSON API
