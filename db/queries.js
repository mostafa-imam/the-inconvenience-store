const { pool } = require('./pool.js');

/* ----------------------------- categories ----------------------------- */
async function createCategory(name) {
    await pool.query('INSERT INTO categories (category) VALUES ($1);', [name]);
};

async function getCategoryById(id) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE id=$1;', [id]);
    return rows;
};

async function getCategoryByName(name) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE category=$1;', [name]);
    return rows;
};

async function getAllCategories() {
    const { rows } = await pool.query('SELECT * FROM categories;');
    return rows;
}

async function getAllProductsByCategoryID(id) {
    const { rows } = await pool.query('SELECT * FROM products WHERE category_id=$1;', [id]);
    return rows;
};

async function updateCategory(id, name) {
    await pool.query('UPDATE categories SET category=$2 WHERE id=$1;', [id, name])
};

async function deleteCategoryID(id) {
    await pool.query('DELETE FROM categories WHERE id=$1;', [id]);
};

/* ----------------------------- products ----------------------------- */
async function addProduct(title, quantity, price, weight_g, category_id, manufacturer) {
    await pool.query("INSERT INTO products (title, quantity, price, weight_g, category_id, manufacturer) VALUES($1, $2, $3, $4, $5, $6);", [title, quantity, price, weight_g, category_id, manufacturer]);
};

async function getProductByID(id) {
    const { rows } = await pool.query('SELECT * FROM products WHERE id=$1;', [id])
    return rows;
}

async function getAllProducts() {
    const { rows } = await pool.query('SELECT * FROM products;');
    return rows;
};

async function updateProductByID(id, title, quantity, price, weight_g, category_id, manufacturer) {
    await pool.query("UPDATE products SET title=$2, quantity=$3, price=$4, weight_g=$5, category_id=$6, manufacturer=$7 WHERE id=$1;", [id, title, quantity, price, weight_g, category_id, manufacturer])
};

async function deleteProductByID(id) {
    await pool.query('DELETE FROM products WHERE id=$1;', [id]);
};

module.exports = {
    createCategory,
    getCategoryById,
    getCategoryByName,
    getAllCategories,
    getAllProductsByCategoryID,
    updateCategory,
    deleteCategoryID,
    addProduct,
    getProductByID,
    getAllProducts,
    updateProductByID,
    deleteProductByID,
}