const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const generateToken = (id) => {
    // Fallback secret if env var is missing
    const secret = process.env.JWT_SECRET || 'super_secret_key_biwashd_portfolio';
    return jwt.sign({ id }, secret, {
        expiresIn: '30d',
    });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (user) {
            console.log(`User found: ${user.username}`);
            if (await user.matchPassword(password)) {
                console.log('Password match success');
                res.json({
                    _id: user._id,
                    username: user.username,
                    role: user.role,
                    token: generateToken(user._id),
                });
            } else {
                console.log('Password match failed');
                res.status(401).json({ message: 'Invalid username or password' });
            }
        } else {
            console.log(`User not found: ${username}`);
            res.status(401).json({ message: 'Invalid username or password' });
        }
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Login Failed', error: error.message });
    }
};

// @desc    Register a new user (admin only or initial setup)
// @route   POST /api/auth/register
// @access  Public (Should be protected or removed after setup)
const registerUser = async (req, res) => {
    const { username, password } = req.body;

    const userExists = await User.findOne({ username });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        username,
        password,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            username: user.username,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

module.exports = { loginUser, registerUser };
