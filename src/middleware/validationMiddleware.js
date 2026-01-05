const { body, validationResult } = require('express-validator');

const validateRequest = (rules) => [
    ...rules,
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: errors.array().map((e) => ({ field: e.path, message: e.msg }))
            });
        }
        next();
    }
];

const registerValidation = [
    body('username').isString().isLength({ min: 3, max: 30 }).trim(),
    body('email').isEmail().normalizeEmail(),
    body('password')
        .isString()
        .isLength({ min: 6, max: 64 })
];

const loginValidation = [
    body('email').isEmail().normalizeEmail(),
    body('password').isString().isLength({ min: 6, max: 64 })
];

const productValidation = [
    body('name').isString().isLength({ min: 2, max: 60 }).trim(),
    body('description').isString().isLength({ min: 2, max: 200 }).trim(),
    body('price').isFloat({ min: 0 }),
    body('category').isString().isLength({ min: 2, max: 40 }).trim(),
    body('quantity').isInt({ min: 0 })
];

module.exports = {
    validateRequest,
    registerValidation,
    loginValidation,
    productValidation
};
