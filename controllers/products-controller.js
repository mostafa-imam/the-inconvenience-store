const {
    matchedData,
    validationResult,
    body } = require('express-validator');

async function getAllProducts(req, res) {
    res.render('products.ejs');
};

async function getNewProductForm(req, res) {
    res.render('add-product-form.ejs');
};

async function getProductPage(req, res) {
    res.render('product.ejs');
};

async function createNewProduct(req, res) {

};

module.exports = {
    getAllProducts,
    getNewProductForm,
    getProductPage,
    createNewProduct,
}