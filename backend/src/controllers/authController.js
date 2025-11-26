const bcrypt = require('bcrypt');
const { executeQuery } = require('../config/database');
const { generateAccessToken, generateRefreshToken, verifyToken } = require('../utils/jwt');

const register = async (req, res) => {
    const { email, password, username } = req.body;

    try {
        // Check if email already exists
        const existingUser = await executeQuery('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ message: 'Email already registered.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        const result = await executeQuery(
            'INSERT INTO users (email, password_hash, username, role) VALUES (?, ?, ?, ?)',
            [email, hashedPassword, username, 'user']
        );

        res.status(201).json({ message: 'User registered successfully.', userId: result.insertId });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Internal server error during registration.' });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email
        const users = await executeQuery('SELECT id, email, password_hash, role, is_active FROM users WHERE email = ?', [email]);
        const user = users[0];

        if (!user || !user.is_active) {
            return res.status(401).json({ message: 'Invalid credentials or inactive user.' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Generate tokens
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        // Update last login time
        await executeQuery('UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?', [user.id]);

        res.status(200).json({ accessToken, refreshToken });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error during login.' });
    }
};

const refreshToken = async (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(403).json({ message: 'Refresh Token required.' });
    }

    const decoded = verifyToken(refreshToken);

    if (!decoded || !decoded.id) {
        return res.status(403).json({ message: 'Invalid or expired Refresh Token.' });
    }

    try {
        // Check if user exists and is active (optional: check if refresh token is in a valid store)
        const users = await executeQuery('SELECT id, email, role FROM users WHERE id = ? AND is_active = TRUE', [decoded.id]);
        const user = users[0];

        if (!user) {
            return res.status(403).json({ message: 'User not found or inactive.' });
        }

        const newAccessToken = generateAccessToken(user);
        res.status(200).json({ accessToken: newAccessToken });
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(500).json({ message: 'Internal server error during token refresh.' });
    }
};

const logout = async (req, res) => {
    // For JWT, logout often means simply discarding the token client-side.
    // If refresh tokens are stored server-side (e.g., in DB or Redis),
    // you would invalidate them here. For this basic setup, we'll
    // just send a success message.
    res.status(200).json({ message: 'Logged out successfully.' });
};


module.exports = {
    register,
    login,
    refreshToken,
    logout
};
