const express = require('express');
const router = express.Router();

const productModel = require('../data/products');
const { validateRequest, productValidation } = require('../middleware/validationMiddleware');
const { sanitizeInput, preventNoSQLInjection } = require('../middleware/xssFilter');

router.get('/', (req, res) => {
    res.json({ success: true, products: productModel.getAll() });
});

router.post(
    '/',
    sanitizeInput,
    preventNoSQLInjection,
    validateRequest(productValidation),
    (req, res) => {
        const product = productModel.create(req.body);
        res.status(201).json({ success: true, product });
    }
);

module.exports = router;
