const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization') || '';
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ msg: 'No token, acceso denegado' });
    }

    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // cargar usuario sin password
    const user = await User.findById(payload.id).select('-password');
    if (!user) return res.status(401).json({ msg: 'Token inválido' });

    req.user = user;
    next();
  } catch (err) {
    console.error('auth.middleware error:', err.message || err);
    return res.status(401).json({ msg: 'Token inválido o expirado' });
  }
};
