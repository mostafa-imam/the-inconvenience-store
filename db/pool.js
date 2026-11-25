const { Pool } = require('pg');
const { loadEnvFile } = require('node:process');
loadEnvFile();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

module.exports = {
    pool,
}