const {
    matchedData,
    validationResult,
    body } = require('express-validator');

async function getAllItemsInCategory(req, res) {
    res.render('products.ejs');
}

async function getNewCategoryForm(req, res) {
    res.render("add-category-form.ejs");
}

async function createNewCategory(req, res) {

}

module.exports = {
    getAllItemsInCategory,
    getNewCategoryForm,
    createNewCategory,
}