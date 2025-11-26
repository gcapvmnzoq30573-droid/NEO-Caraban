const { executeQuery, transaction } = require('../config/database');

class Product {
    static async create({ name, description, price, stock_quantity }) {
        const sql = 'INSERT INTO products (name, description, price, stock_quantity) VALUES (?, ?, ?, ?)';
        const result = await executeQuery(sql, [name, description, price, stock_quantity]);
        return { id: result.insertId, name, description, price, stock_quantity };
    }

    static async findAll({ page = 1, limit = 10, sort = 'id', order = 'ASC', filter = {} }) {
        let sql = 'SELECT * FROM products';
        let countSql = 'SELECT COUNT(*) AS total FROM products';
        const params = [];
        const countParams = [];
        const conditions = [];

        // Apply filters
        if (filter.name) {
            conditions.push('name LIKE ?');
            params.push(`%${filter.name}%`);
            countParams.push(`%${filter.name}%`);
        }
        if (filter.minPrice) {
            conditions.push('price >= ?');
            params.push(filter.minPrice);
            countParams.push(filter.minPrice);
        }
        if (filter.maxPrice) {
            conditions.push('price <= ?');
            params.push(filter.maxPrice);
            countParams.push(filter.maxPrice);
        }

        if (conditions.length > 0) {
            sql += ' WHERE ' + conditions.join(' AND ');
            countSql += ' WHERE ' + conditions.join(' AND ');
        }

        sql += ` ORDER BY ${sort} ${order}`;

        const offset = (page - 1) * limit;
        sql += ' LIMIT ?, ?';
        params.push(offset, limit);

        const products = await executeQuery(sql, params);
        const totalResult = await executeQuery(countSql, countParams);
        const total = totalResult[0].total;

        return {
            products,
            total,
            page,
            limit
        };
    }

    static async findById(id) {
        const sql = 'SELECT * FROM products WHERE id = ?';
        const products = await executeQuery(sql, [id]);
        return products[0];
    }

    static async update(id, { name, description, price, stock_quantity }) {
        const fields = [];
        const params = [];

        if (name !== undefined) {
            fields.push('name = ?');
            params.push(name);
        }
        if (description !== undefined) {
            fields.push('description = ?');
            params.push(description);
        }
        if (price !== undefined) {
            fields.push('price = ?');
            params.push(price);
        }
        if (stock_quantity !== undefined) {
            fields.push('stock_quantity = ?');
            params.push(stock_quantity);
        }

        if (fields.length === 0) {
            return null; // Nothing to update
        }

        params.push(id);
        const sql = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
        const result = await executeQuery(sql, params);
        return result.affectedRows > 0;
    }

    static async delete(id) {
        // Soft delete example
        const sql = 'UPDATE products SET is_active = FALSE WHERE id = ?';
        const result = await executeQuery(sql, [id]);
        return result.affectedRows > 0;
        
        // Hard delete example
        // const sql = 'DELETE FROM products WHERE id = ?';
        // const result = await executeQuery(sql, [id]);
        // return result.affectedRows > 0;
    }
}

module.exports = Product;
