# Quick Start Guide

## Starting the Backend

### Option 1: Using the start script
```bash
cd backend
./start.sh
```

### Option 2: Manual start
```bash
cd backend
source venv/bin/activate
python main.py
```

The backend will start on **http://localhost:8000**

## Starting the Frontend

```bash
cd frontend
npm run dev
```

The frontend will start on **http://localhost:3000**

## Verify Backend is Running

```bash
# Check health
curl http://localhost:8000/health

# Should return: {"status":"healthy","service":"minimind-api"}
```

## Troubleshooting

### Backend not responding?
1. Check if port 8000 is in use: `lsof -i :8000` or `netstat -tlnp | grep 8000`
2. Make sure virtual environment is activated: `source backend/venv/bin/activate`
3. Check for errors in the terminal where backend is running

### Network Error in Frontend?
1. Make sure backend is running first (check http://localhost:8000/health)
2. Check browser console for specific error messages
3. Verify CORS is working: Backend allows `http://localhost:3000` and `http://localhost:3001`
4. Try hard refresh in browser (Ctrl+Shift+R or Cmd+Shift+R)

### Port Already in Use?
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Or find and kill manually
ps aux | grep "python main.py"
kill <PID>
```

## API Endpoints

- Health: http://localhost:8000/health
- API Docs: http://localhost:8000/docs
- Integration: http://localhost:8000/api/integration
- Models Info: http://localhost:8000/api/models/info

