const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from header
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ message: 'No authentication token, access denied' });
        }
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        // Get user from database
        const user = await User.findById(decoded.userId).select('-password -__v');
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Authorization checks can be added here if needed

        // Add user to request object
        req.user = user;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is invalid or expired' });
    }
};

exports.authMiddleware=authMiddleware;