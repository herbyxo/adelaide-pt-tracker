// backend/server.js
import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());

// DEMO DATA for now 
app.get('/api/vehicles', (req, res) => {
  const data = [
    { id: 1, lat: -34.9285, lng: 138.6007, route: 'T1' },
    { id: 2, lat: -34.94,   lng: 138.62,   route: 'B10' }
  ];
  res.json(data);
});

app.get('/health', (_, res) => res.send('OK'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
