const { pool } = require('./pool.js');

/* ----------------------------- categories ----------------------------- */
async function createCategory(name, description) {
    await pool.query('INSERT INTO categories (category, description) VALUES ($1, $2);', [name, description]);
};

async function getCategoryById(id) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE id=$1;', [id]);
    return rows[0];
};

async function getCategoryByName(name) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE category=$1;', [name]);
    return rows[0];
};

async function getAllProductsInACategoryByTheirCategoryId(id) {
    const { rows } = await pool.query('SELECT * FROM products WHERE category_id=$1;', [id]);
    return rows;
};

async function getCategoriesAndNumberOfProductsInThem() {
    const { rows } = await pool.query("SELECT categories.id, categories.category, COUNT(products.id) AS number_of_products, categories.description AS description FROM categories LEFT JOIN products ON products.category_id=categories.id GROUP BY categories.category, categories.description, categories.id;");
    return rows;
}

async function updateCategory(id, name, description) {
    await pool.query('UPDATE categories SET category=$2, description=$3 WHERE id=$1;', [id, name, description])
};

async function deleteCategoryID(id) {
    await pool.query('DELETE FROM categories WHERE id=$1;', [id]);
};

async function doesCategoryExists(name, excludeId = null) {
    const { rowCount } = await pool.query(
        'SELECT 1 FROM categories WHERE category=$1 AND ($2::int IS NULL OR id <> $2) LIMIT 1;',
        [name, excludeId]
    );
    return rowCount > 0;
}
/* ----------------------------- products ----------------------------- */
async function addProduct(title, quantity, price, weight_g, category_id, manufacturer, description) {
    await pool.query("INSERT INTO products (title, quantity, price, weight_g, category_id, manufacturer, description) VALUES($1, $2, $3, $4, $5, $6, $7);", [title, quantity, price, weight_g, category_id, manufacturer, description]);
};

async function getProductByID(id) {
    const { rows } = await pool.query('SELECT * FROM products WHERE id=$1;', [id])
    return rows[0];
}

async function updateProductByID(id, title, quantity, price, weight_g, category_id, manufacturer, description) {
    await pool.query("UPDATE products SET title=$2, quantity=$3, price=$4, weight_g=$5, category_id=$6, manufacturer=$7, description=$8 WHERE id=$1;", [id, title, quantity, price, weight_g, category_id, manufacturer, description])
};

async function deleteProductByID(id) {
    await pool.query('DELETE FROM products WHERE id=$1;', [id]);
};

async function doesProductExists(name, excludeId = null) {
    const { rowCount } = await pool.query(
        'SELECT 1 FROM products WHERE title=$1 AND ($2::int IS NULL OR id <> $2) LIMIT 1;',
        [name, excludeId]
    );
    return rowCount > 0;
}

module.exports = {
    getCategoryById,
    getAllProductsInACategoryByTheirCategoryId,
    getCategoryByName,
    createCategory,
    getProductByID,
    addProduct,
    updateProductByID,
    deleteProductByID,
    deleteCategoryID,
    updateCategory,
    getCategoriesAndNumberOfProductsInThem,
    doesCategoryExists,
    doesProductExists,
}