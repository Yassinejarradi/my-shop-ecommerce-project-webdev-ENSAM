// backend/seed/createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/myshop';

async function run() {
  await mongoose.connect(MONGO);
  const email = 'admin@local';
  const password = 'admin123';
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin exists:', email);
    process.exit(0);
  }
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const u = await User.create({ name: 'Admin', email, password: hash, isAdmin: true });
  console.log('Admin created:', u.email, 'password:', password);
  process.exit(0);
}
run().catch(e => { console.error(e); process.exit(1); });
