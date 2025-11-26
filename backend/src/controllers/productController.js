const Product = require('../models/Product');

const getProducts = async (req, res) => {
    const { page, limit, sort, order, name, minPrice, maxPrice } = req.query;

    const filter = {};
    if (name) filter.name = name;
    if (minPrice) filter.minPrice = parseFloat(minPrice);
    if (maxPrice) filter.maxPrice = parseFloat(maxPrice);

    try {
        const { products, total, page: currentPage, limit: currentLimit } = await Product.findAll({
            page: parseInt(page) || 1,
            limit: parseInt(limit) || 10,
            sort: sort || 'id',
            order: order || 'ASC',
            filter
        });
        res.status(200).json({
            data: products,
            meta: {
                total,
                page: currentPage,
                limit: currentLimit,
                totalPages: Math.ceil(total / currentLimit)
            }
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Internal server error fetching products.' });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }
        res.status(200).json(product);
    } catch (error) {
        console.error('Error fetching product by ID:', error);
        res.status(500).json({ message: 'Internal server error fetching product.' });
    }
};

const createProduct = async (req, res) => {
    const { name, description, price, stock_quantity } = req.body;
    try {
        const newProduct = await Product.create({ name, description, price, stock_quantity });
        res.status(201).json({ message: 'Product created successfully.', product: newProduct });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Internal server error creating product.' });
    }
};

const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, stock_quantity } = req.body;
    try {
        const updated = await Product.update(id, { name, description, price, stock_quantity });
        if (!updated) {
            return res.status(404).json({ message: 'Product not found or no changes made.' });
        }
        res.status(200).json({ message: 'Product updated successfully.' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error updating product.' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const deleted = await Product.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Product not found.' });
        }
        res.status(200).json({ message: 'Product deleted successfully.' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal server error deleting product.' });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
