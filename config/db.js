const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || '10.192.50.24',
    port: process.env.DB_PORT || 3308,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'DB_Hp_center@nmcd6',
    database: process.env.DB_NAME || 'hsm_sync_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Chuyển sang dạng Promise để dùng async/await
const promisePool = pool.promise();

console.log(`Connected to MySQL DB: ${process.env.DB_NAME} at ${process.env.DB_HOST}`);

module.exports = promisePool;