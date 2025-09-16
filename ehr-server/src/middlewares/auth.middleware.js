const jwtUtil = require('../utils/jwt');

exports.authenticate = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ success: false, message: 'Missing Authorization' });

    const token = auth.split(' ')[1];
    try {
        const payload = jwtUtil.verifyToken(token);
        req.user = payload;
        next();
    } catch (e) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};
