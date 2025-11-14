# Build Instructions for MERN E-Commerce Store

## Prerequisites

Before building this project, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## Step 1: Set Up MongoDB

### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows (if installed as service, it should start automatically)
   # Or run: mongod
   
   # macOS/Linux
   sudo systemctl start mongod
   # or
   mongod
   ```

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get your connection string
3. Update the `MONGO_URI` in your `.env` file (see Step 2)

## Step 2: Configure Environment Variables

1. Navigate to the `backend` directory
2. Create a `.env` file (copy from `example-env.env` in the root):
   ```bash
   cd backend
   copy ..\example-env.env .env
   ```
   
   Or manually create `.env` with:
   ```env
   PORT=5000
   MONGO_URI='mongodb://127.0.0.1:27017/huxnStore'
   JWT_SECRET=your-secret-key-here
   PAYPAL_CLIENT_ID=your-paypal-client-id
   ```

   **Note:** 
   - For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string
   - Generate a secure `JWT_SECRET` (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - Add your PayPal Client ID if you want to use PayPal payments

## Step 3: Install Backend Dependencies

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Step 4: Install Frontend Dependencies

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Step 5: Create Uploads Directory

Create the uploads directory for storing product images:

```bash
# From project root
mkdir backend\uploads
```

Or manually create a folder named `uploads` in the `backend` directory.

## Step 6: Run the Application

### Development Mode

You'll need to run both the backend and frontend servers:

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
# or for auto-reload: npm run dev
```

The backend should start on `http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```

The frontend should start on `http://localhost:5173` (or another port if 5173 is busy)

### Production Build

**Build Frontend:**
```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/dist/`

**Run Backend (Production):**
```bash
cd backend
npm start
```

## Step 7: Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:5173 (or the port shown in terminal)
- **Backend API:** http://localhost:5000/api

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (check with `mongosh` or MongoDB Compass)
- Verify your `MONGO_URI` in `.env` is correct
- For Atlas, ensure your IP is whitelisted and connection string includes credentials

### Port Already in Use
- Change the `PORT` in `backend/.env` if 5000 is taken
- Update `frontend/vite.config.js` proxy settings if you change the backend port

### Missing Dependencies
- Delete `node_modules` and `package-lock.json` in both directories
- Run `npm install` again in both `backend` and `frontend` directories

### CORS Issues
- The frontend proxy in `vite.config.js` should handle this in development
- For production, you may need to configure CORS in the backend

## Project Structure

```
MERN-E-Commerce-Store-main/
├── backend/           # Express.js API server
│   ├── config/        # Database configuration
│   ├── controllers/   # Route controllers
│   ├── middlewares/   # Auth and validation middleware
│   ├── models/        # MongoDB models
│   ├── routes/        # API routes
│   ├── utils/         # Utility functions
│   └── uploads/       # Product image uploads (create this)
├── frontend/          # React + Vite application
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── redux/       # State management
│       └── Utils/       # Utility functions
└── example-env.env     # Environment variables template
```

## Additional Notes

- The frontend uses Vite as the build tool
- Redux Toolkit is used for state management
- Tailwind CSS is used for styling
- PayPal integration is optional (configure `PAYPAL_CLIENT_ID` in `.env`)

