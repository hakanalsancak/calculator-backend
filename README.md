# Calculator Backend API

A simple calculator backend API built with Express.js.

## Deployment on Render

### Steps to Deploy:

1. **Push to GitHub**
   - Create a new repository on GitHub
   - Push the `backend` folder contents to the repository

2. **Connect to Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" and select "Web Service"
   - Connect your GitHub repository
   - Configure the service:

### Render Configuration:

- **Name**: calculator-backend (or your preferred name)
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: Free

### Environment Variables:

Add these environment variables in Render:

- `NODE_ENV`: `production`
- `FRONTEND_URL`: `https://your-cloudflare-site.pages.dev` (add after deploying frontend)

### API Endpoints:

- `GET /health` - Health check endpoint
- `POST /api/calculate` - Perform calculation
- `GET /api/history` - Get calculation history
- `DELETE /api/history` - Clear calculation history

### Local Development:

```bash
npm install
npm run dev
```

The server will run on http://localhost:3000

### Notes:

- The health check endpoint `/health` is used by Render to monitor service status
- CORS is configured to accept requests from your frontend
- The server uses the PORT environment variable provided by Render
