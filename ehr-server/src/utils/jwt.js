const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'changeme';

exports.signToken = (payload, opts = { expiresIn: '7d' }) => jwt.sign(payload, secret, opts);
exports.verifyToken = (token) => jwt.verify(token, secret);
