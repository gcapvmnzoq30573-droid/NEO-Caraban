const { body, validationResult } = require('express-validator');

const validateProduct = [
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required.')
        .isLength({ min: 3, max: 255 }).withMessage('Product name must be between 3 and 255 characters.'),
    body('description')
        .trim()
        .isLength({ max: 1000 }).withMessage('Product description cannot exceed 1000 characters.')
        .optional(),
    body('price')
        .isFloat({ gt: 0 }).withMessage('Price must be a positive number.'),
    body('stock_quantity')
        .isInt({ min: 0 }).withMessage('Stock quantity must be a non-negative integer.')
        .optional(),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = {
    validateProduct
};
