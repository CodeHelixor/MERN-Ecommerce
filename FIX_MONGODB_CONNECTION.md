# Fix MongoDB Connection Issue

## Problem
The application is stuck in loading state because MongoDB is not running or not connected.

## Solution Options

### Option 1: Install and Start Local MongoDB (Recommended for Development)

1. **Download MongoDB Community Edition:**
   - Visit: https://www.mongodb.com/try/download/community
   - Download the Windows installer
   - Install MongoDB (choose "Install MongoDB as a Service" during installation)

2. **Start MongoDB Service:**
   ```powershell
   # Check if MongoDB service exists
   Get-Service -Name MongoDB
   
   # Start MongoDB service
   Start-Service -Name MongoDB
   ```

3. **Or Start MongoDB Manually:**
   ```powershell
   # Navigate to MongoDB bin directory (usually)
   cd "C:\Program Files\MongoDB\Server\7.0\bin"
   
   # Start MongoDB
   .\mongod.exe
   ```

4. **Verify MongoDB is Running:**
   ```powershell
   Test-NetConnection -ComputerName localhost -Port 27017
   ```

### Option 2: Use MongoDB Atlas (Cloud - Free Tier Available)

1. **Create MongoDB Atlas Account:**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for free
   - Create a free cluster (M0)

2. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

3. **Update .env File:**
   - Open `backend/.env`
   - Replace `MONGO_URI` with your Atlas connection string:
   ```env
   MONGO_URI='mongodb+srv://username:password@cluster.mongodb.net/huxnStore?retryWrites=true&w=majority'
   ```
   - Replace `username` and `password` with your Atlas credentials
   - Make sure to whitelist your IP address in Atlas (Network Access)

### Option 3: Use Docker (If you have Docker installed)

```powershell
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## After MongoDB is Running

1. **Restart Backend Server:**
   ```powershell
   cd backend
   node index.js
   ```

2. **Verify Connection:**
   - You should see: "Successfully connnected to mongoDB 👍"
   - If you see an error, check your `MONGO_URI` in `backend/.env`

3. **Test API:**
   ```powershell
   Invoke-WebRequest -Uri "http://localhost:5000/api/products" -UseBasicParsing
   ```

4. **Refresh Frontend:**
   - Go to http://localhost:5173
   - The loading should stop and data should appear

## Quick Check Commands

```powershell
# Check if MongoDB port is open
Test-NetConnection -ComputerName localhost -Port 27017

# Check if backend is running
netstat -ano | findstr ":5000"

# Check backend .env file
Get-Content backend\.env
```



