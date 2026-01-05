const express = require('express');
const router = express.Router();

const usersModel = require('../data/users');
const { validateRequest, registerValidation, loginValidation } = require('../middleware/validationMiddleware');
const { sanitizeInput, preventNoSQLInjection } = require('../middleware/xssFilter');

router.post(
    '/register',
    sanitizeInput,
    preventNoSQLInjection,
    validateRequest(registerValidation),
    (req, res) => {
        const { username, email, password } = req.body;

        const existing = usersModel.findByEmail(email);
        if (existing) {
            return res.status(409).json({ success: false, message: 'Email already exists' });
        }

        const user = usersModel.create({ username, email, password });
        res.status(201).json({ success: true, user });
    }
);

router.post(
    '/login',
    sanitizeInput,
    preventNoSQLInjection,
    validateRequest(loginValidation),
    (req, res) => {
        const { email, password } = req.body;

        const user = usersModel.findByEmail(email);
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        if (user.password !== password) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({
            success: true,
            message: 'Login successful',
            user: { id: user.id, username: user.username, email: user.email }
        });
    }
);

module.exports = router;
