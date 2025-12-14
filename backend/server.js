// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoutes = require('./routes/products'); // assure-toi que le fichier existe
const authRoutes = require('./routes/auth');        // idem

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;
// Force IPv4 to avoid ::1 IPv6 issues on Windows
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/myshop';

async function start() {
  try {
    console.log('Connecting to MongoDB:', MONGO);
    // Mongoose v6+ does not require useNewUrlParser/useUnifiedTopology options.
    await mongoose.connect(MONGO);
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err && err.message ? err.message : err);
    // don't exit so nodemon can try again if you fix .env / Docker
    // process.exit(1);
  }
}

start();
