# Quick Fix: Get Your App Running

## The Problem
MongoDB is not installed/running, so your backend can't connect to the database.

## Easiest Solution: MongoDB Atlas (5 minutes)

### Step 1: Create Free MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (it's free)
3. Create a free cluster (M0 - Free tier)

### Step 2: Get Your Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 3: Update Your .env File
1. Open `backend/.env`
2. Replace the MONGO_URI line with your Atlas connection string:
   ```env
   MONGO_URI='mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/huxnStore?retryWrites=true&w=majority'
   ```
   - Replace `yourusername` and `yourpassword` with your Atlas credentials
   - Keep `/huxnStore` at the end (this is your database name)

### Step 4: Whitelist Your IP
1. In Atlas, go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your current IP

### Step 5: Restart Backend
```powershell
cd backend
node index.js
```

You should see: "Successfully connnected to mongoDB 👍"

### Step 6: Refresh Your Browser
Go to http://localhost:5173/shop - it should work now!

---

## Alternative: Install Local MongoDB

If you prefer local MongoDB:

1. Download: https://www.mongodb.com/try/download/community
2. Install (choose "Install as a Service")
3. MongoDB will start automatically
4. Restart your backend server

---

## Still Having Issues?

Check:
- Backend server is running: `netstat -ano | findstr ":5000"`
- MongoDB connection: Look for "Successfully connnected" message
- Frontend is running: `netstat -ano | findstr ":5173"`



