// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ msg: 'Not authorized' });
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded; // { id, isAdmin, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Token invalid' });
  }
};

exports.admin = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) return res.status(403).json({ msg: 'Admin only' });
  next();
};
