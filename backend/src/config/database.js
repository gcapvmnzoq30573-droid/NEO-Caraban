const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST || 'mariadb',
    user: process.env.DB_USER || 'caraban_user',
    password: process.env.DB_PASSWORD || 'caraban_password',
    database: process.env.DB_NAME || 'caraban_db',
    port: process.env.DB_PORT || 3306,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
    waitForConnections: true,
    queueLimit: 0
};

let pool;

async function initializePool() {
    try {
        pool = mysql.createPool(dbConfig);
        console.log('MariaDB connection pool created.');
    } catch (error) {
        console.error('Failed to create MariaDB connection pool:', error);
        // Exit process or implement a retry mechanism
        process.exit(1); 
    }
}

async function getConnection() {
    if (!pool) {
        await initializePool();
    }
    return await pool.getConnection();
}

async function executeQuery(sql, params = []) {
    let connection;
    try {
        connection = await getConnection();
        const [rows] = await connection.execute(sql, params);
        return rows;
    } catch (error) {
        console.error('Error executing query:', error);
        throw error;
    } finally {
        if (connection) connection.release();
    }
}

async function transaction(callback) {
    let connection;
    try {
        connection = await getConnection();
        await connection.beginTransaction();
        const result = await callback(connection);
        await connection.commit();
        return result;
    } catch (error) {
        if (connection) {
            await connection.rollback();
            console.error('Transaction rolled back due to error:', error);
        }
        throw error;
    } finally {
        if (connection) connection.release();
    }
}

// Initialize the pool when the module is loaded
initializePool();

module.exports = {
    executeQuery,
    transaction,
    getConnection
};