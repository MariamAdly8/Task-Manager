const User=require('../models/userModel');
const Task=require('../models/taskModel');
const sanitizeHtml = require('sanitize-html');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login=async (req,res)=>{
try {
        const email = sanitizeHtml(req.body.email?.trim().toLowerCase());
        const password = sanitizeHtml(req.body.password);
 
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email: email}).select('+password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
    
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Incorrect password' });
        }
        
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
            }
        });
    } catch (err) {
        res.status(500).json({
            message: 'Login failed',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

//sign up user
exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const sanitizedData = {
            name: sanitizeHtml(name.trim()),
            email: sanitizeHtml(email.trim().toLowerCase()),
            password: hashedPassword,
        };

        const newUser = await User.create(sanitizedData);

        const token = jwt.sign(
            { userId: newUser._id, email: newUser.email },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });

    } catch (err) {
        res.status(500).json({
            message: 'Signup failed',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name && !email && !password) {
            return res.status(400).json({ message: 'At least one field (name, email, password) is required to update' });
        }

        // Get current user data first
        const currentUser = await User.findById(req.user._id);
        if (!currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const updates = {};
        if (name) updates.name = sanitizeHtml(name.trim());
        if (email) {
            const lowerEmail = email.trim().toLowerCase();
            const existingUser = await User.findOne({ email: lowerEmail, _id: { $ne: req.user._id } });
            if (existingUser) {
                return res.status(400).json({ message: 'Email already in use by another account' });
            }
            updates.email = sanitizeHtml(lowerEmail);
        }
        if (password) {
            updates.password = await bcrypt.hash(password, 10);
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            updates,
            { new: true, runValidators: true }
        ).select('-password -__v');

        // Use old email if email was not updated
        const emailForToken = updates.email || currentUser.email;

        const token = jwt.sign(
            { userId: updatedUser._id, email: emailForToken },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        );

        res.json({
            message: 'User updated successfully',
            token,
            user: updatedUser
        });

    } catch (err) {
        res.status(500).json({
            message: 'Update failed',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};



// Delete current user
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.user._id;
        // Then delete the user and his tasks
        await Task.deleteMany({ userId: userId });
        const user = await User.findByIdAndDelete(userId);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ 
            message: 'Failed to delete user',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password -__v');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Failed to get user profile', error: err.message });
    }
};
