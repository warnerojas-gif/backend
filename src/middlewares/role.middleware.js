module.exports = (roles = []) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ msg: 'No autenticado' });
  if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ msg: 'Acceso prohibido' });
  next();
};
