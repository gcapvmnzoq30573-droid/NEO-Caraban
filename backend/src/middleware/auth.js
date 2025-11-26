const { verifyToken } = require('../utils/jwt');
const { executeQuery } = require('../config/database');

const authenticateJWT = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        const token = authHeader.split(' ')[1]; // Bearer TOKEN

        const decoded = verifyToken(token);

        if (!decoded) {
            return res.sendStatus(403); // Forbidden (invalid token)
        }

        try {
            const users = await executeQuery('SELECT id, email, role FROM users WHERE id = ? AND is_active = TRUE', [decoded.id]);
            req.user = users[0]; // Attach user info to request
            if (!req.user) {
                return res.sendStatus(403); // User not found or inactive
            }
            next();
        } catch (error) {
            console.error('Error fetching user for authentication:', error);
            res.sendStatus(500);
        }
    } else {
        res.sendStatus(401); // Unauthorized (no token provided)
    }
};

const authorizeRoles = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
        }
        next();
    };
};

module.exports = {
    authenticateJWT,
    authorizeRoles
};
