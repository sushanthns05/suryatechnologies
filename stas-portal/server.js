import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 10000; // Render automatically assigns the PORT environment variable

// Middleware to parse JSON bodies
app.use(express.json());

// ==========================================
// BACKEND API ROUTES
// Add all your custom backend services here
// ==========================================

app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'online', 
    service: 'stas-portal-backend',
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// FRONTEND SERVING
// Serves the React Application
// ==========================================

// Serve static assets from the dist directory (Vite build output)
app.use(express.static(path.join(__dirname, 'dist')));

// Catch-all route to hand off routing to React Router
// This ensures direct navigation to paths like /offers doesn't return a 404
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
