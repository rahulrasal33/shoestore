# Shoe Store E-commerce Monorepo

This is a full-stack e-commerce application for selling shoes, built as a monorepo with a React frontend (`/client`) and a Node.js/Express backend (`/server`). It uses MongoDB Atlas for the database and implements various features including user authentication (password & OTP), product management, cart functionality, order processing, and Stripe payments.

## Features

**Backend (Node.js + Express):**
- **Authentication:** User registration, login (password/OTP), email verification.
- **Data Models:** User, OTP, Product, Cart, Order (Mongoose schemas).
- **API Endpoints:** Auth, Products (public & admin CRUD), Cart, Orders, Stripe payment intent.
- **Email:** Nodemailer for OTP and order confirmations.
- **Payments:** Stripe PaymentIntents.
- **Admin:** CRUD operations for products.

**Frontend (React + Tailwind CSS):**
- **Pages:** Home, Product Detail, Cart, Checkout, Login, OTP Login, Register, Profile, My Orders.
- **Components:** Navbar, ProductCard, CartList, CheckoutForm.
- **State Management:** Local storage for cart (synced on login), API calls using Axios.
- **Styling:** Tailwind CSS for a modern and responsive UI.
- **Animations:** Framer Motion for smooth transitions.
- **Notifications:** React Hot Toast for success/error messages.
- **Payments:** Integrated Stripe card payment flow.

## Project Structure

```  
.
├── client/                 # React Frontend
│   ├── public/             # Public assets (e.g., hero-banner.jpg)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── constants/      # API endpoints definitions
│   │   ├── pages/          # Individual page components
│   │   ├── App.jsx         # Main application component & routing
│   │   ├── index.css       # Tailwind CSS imports
│   │   └── main.jsx        # React entry point
│   ├── index.html          # HTML entry file
│   ├── package.json        # Client dependencies and scripts
│   ├── postcss.config.js   # PostCSS configuration for Tailwind
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   └── vite.config.js      # Vite build configuration
├── server/                 # Node.js/Express Backend
│   ├── config/             # Database connection, JWT configuration etc.
│   ├── controllers/        # Logic for handling API requests
│   ├── middleware/         # Authentication middleware
│   ├── models/             # Mongoose schemas for data
│   ├── routes/             # API routes
│   ├── utils/              # Utility functions (token, email)
│   ├── .env.example        # Example environment variables
│   ├── package.json        # Server dependencies and scripts
│   ├── seed.js             # Script to seed database with sample data
│   └── server.js           # Main Express server application
├── package.json            # Root dependencies and scripts for monorepo
└── README.md               # This file
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd shoe-store-monorepo # or whatever the cloned directory is named
```

### 2. Install Dependencies

Install dependencies for the root, server, and client:

```bash
npm install # Installs concurrently in root
npm run install-server
npm run install-client
```

Alternatively, run the combined command:

```bash
npm run install-all
```

### 3. Environment Variables (`/server/.env`)

Create a `.env` file in the `/server` directory based on `server/.env.example`.

```ini
# server/.env
PORT=5000
NODE_ENV=development

# MongoDB Atlas Connection String
MONGO_URI=your_mongodb_atlas_connection_string

# JSON Web Token Secret
JWT_SECRET=your_jwt_secret_key

# Stripe Secret Key (for server-side payment intent creation)
STRIPE_SECRET_KEY=your_stripe_secret_key
# Stripe Publishable Key (for client-side integration, needs to be exposed)
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Nodemailer (Gmail SMTP Example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587 # Use 465 for SSL, 587 for TLS
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_app_password # Use an App Password for Gmail

# Frontend URL (for CORS and email links)
CLIENT_URL=http://localhost:5173

# OTP Expiry in Minutes
OTP_EXPIRE_MINUTES=5
```

#### How to set MongoDB Atlas:
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/) and create a free cluster.
2. Create a new database user with a strong password.
3. Whitelist your IP address (or allow access from anywhere for development).
4. Get your connection string (usually looks like `mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/`).
5. Replace `<username>`, `<password>`, and `<cluster-name>` with your credentials. Add your database name (e.g., `/shoestore_db?retryWrites=true&w=majority`) before `?retryWrites`.

#### How to set Gmail SMTP:
1. Go to your Google Account security settings.
2. Enable 2-Step Verification if not already enabled.
3. Go to "App passwords" (under "How you sign in to Google").
4. Generate a new app password for "Mail" and "Other" device.
5. Use this generated 16-character password for `SMTP_PASS`.
6. Set `SMTP_USER` to your Gmail address.

#### How to set Stripe keys:
1. Go to your [Stripe Dashboard](https://dashboard.stripe.com/).
2. Navigate to "Developers" -> "API keys".
3. Copy your "Publishable key" (starts with `pk_test_`) and set it as `STRIPE_PUBLISHABLE_KEY`.
4. Copy your "Secret key" (starts with `sk_test_`) and set it as `STRIPE_SECRET_KEY`.

### 4. Seed the Database (Optional)

To populate your database with sample products and an admin user:

```bash
cd server
npm run seed
```
**Admin User Credentials after seeding:**
- **Email:** `admin@example.com`
- **Password:** `123456`

To destroy all data (products, users, orders, carts):

```bash
cd server
npm run seed -d
```

### 5. Run the Development Server

From the root directory, run both frontend and backend concurrently:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend API at `http://localhost:5000`.

## Deployment

### Deploy Backend (Render)
1. Commit your code to a Git repository (e.g., GitHub).
2. Go to [Render](https://render.com/) and create a new Web Service.
3. Connect your Git repository.
4. **Build Command:** `npm install && cd server && npm install`
5. **Start Command:** `cd server && npm start`
6. **Environment Variables:** Add all variables from your `server/.env` file to Render's environment variables. Ensure `NODE_ENV` is set to `production` and `CLIENT_URL` points to your deployed frontend URL.

### Deploy Frontend (Vercel)
1. Commit your code to a Git repository (e.g., GitHub).
2. Go to [Vercel](https://vercel.com/) and import your project.
3. Configure the **Root Directory** to `client/`.
4. **Build Command:** `npm install && npm run build` (Vercel typically detects Vite automatically)
5. **Output Directory:** `dist`
6. **Environment Variables:** Add any client-side environment variables if necessary (though for this setup, Stripe publishable key is fetched from backend, so few needed directly). Ensure `VITE_API_URL` (if you were not using proxy) or relevant proxy settings are correct, though the current Vite proxy setup works best locally. For deployment, you might need to adjust API calls in the client to point to your deployed backend URL directly or via Vercel's proxy configurations.

---

**Note:** This project is a prototype. For a production-ready application, consider adding more robust error handling, validation, logging, comprehensive testing, and advanced state management.
# shoestore
