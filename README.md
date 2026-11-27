# Atlas Shop (React + Node + MongoDB Atlas)

A small full-stack shopping demo with React/Vite frontend, Express API, MongoDB Atlas, JWT authentication, product catalog and cart.

## Requirements
- Node.js 18+ (20+ recommended)
- MongoDB Atlas account and a database connection string

## 1. Configure the backend
1. Open a terminal in `backend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` to your MongoDB Atlas connection string, `JWT_SECRET` to a long random string, and `CLIENT_URL` to `http://localhost:5173`.
5. (Optional) Set `SEED_DEMO=true` to seed sample products on first start.
6. Run `npm run dev`.

API runs at `http://localhost:5000`.

## 2. Configure frontend
1. In another terminal, open `frontend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_API_URL=http://localhost:5000/api`.
5. Run `npm run dev`.

Open the URL shown by Vite (usually `http://localhost:5173`).

## 3. MongoDB Atlas setup
- Create a cluster and database user.
- In Network Access, allow your current IP (avoid `0.0.0.0/0` for a production database unless you understand the implications).
- Copy the driver connection string, replace `<password>` and include a database name, e.g. `atlas-shop`.
- Paste it into `backend/.env`.

## 4. Deployment
### Backend on Render
- Create a new Web Service from your repository; root directory `backend`.
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL), `NODE_ENV=production`.
- Deploy and copy the backend URL.

### Frontend on Vercel
- Import the repository; root directory `frontend`.
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_API_URL=https://YOUR-RENDER-URL/api`.
- Deploy.

If frontend and backend are in separate repositories, upload the folders separately. This project uses a monorepo layout, so configure the root directory for each platform.

## Demo features
- Registration/login with bcrypt password hashing and JWT
- Product listing (seed data included)
- Add/remove items in a browser cart
- Cart is client-side demo functionality; orders/payment processing are not implemented.

## Security notes
- Do not commit `.env` files.
- Replace the sample JWT secret with a strong secret.
- Configure Atlas network access and CORS for the exact deployed frontend origin.
- This is a learning project, not production-ready payment/order infrastructure.
