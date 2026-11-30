const {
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
} = require('../db/queries.js');

const {
    matchedData,
    validationResult,
    body } = require('express-validator');

/* ----------------------------- categories -----------------------------  */

async function categoryGet(req, res) {
    const id = req.params.id;
    const category = await getCategoryById(id);

    if (!category) {
        res.redirect('/');
        return;
    }

    const products = await getAllProductsInACategoryByTheirCategoryId(id);

    res.render('products.ejs', {
        category: category,
        products: products,
    });
};

async function newCategoryGet(req, res) {
    res.render("add-category-form.ejs");
};

async function newCategoryPost(req, res) {
    const categoryName = req.body.categoryName;
    const categoryDescription = req.body.categoryDescription;

    await createCategory(categoryName, categoryDescription);

    const category = await getCategoryByName(categoryName);

    res.redirect(`/categories/${category.id}`);
};

async function deleteCategoryPost(req, res) {
    const categoryId = req.params.categoryId;

    await deleteCategoryID(categoryId);

    res.redirect('/');
};

async function updateCategoryGet(req, res) {
    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    res.render('update_category_form.ejs', {
        category: category,
    })
};

async function updateCategoryPost(req, res) {
    const categoryId = req.params.categoryId;
    const categoryName = req.body.categoryName;
    const categoryDescription = req.body.categoryDescription;

    await updateCategory(categoryId, categoryName, categoryDescription);

    res.redirect(`/categories/${categoryId}`);

};

/* ----------------------------- products -----------------------------  */

async function productGet(req, res) {
    const productId = req.params.productId;
    const product = await getProductByID(productId);


    if (!product) {
        res.redirect('/');
        return;
    }

    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    res.render('product.ejs', {
        product: product,
        category: category,
    });
};

async function newProductGet(req, res) {
    const categoryId = req.params.id;
    const category = await getCategoryById(categoryId);

    res.render('add-product-form.ejs', {
        category: category,
    });
};

async function newProductPost(req, res) {
    const categoryId = req.params.id;

    const title = req.body.productTitle;
    const quantity = req.body.productQuantity;
    const price = req.body.productPrice;
    const weight_g = req.body.productWeight;
    const manufacturer = req.body.productManufacturer;
    const description = req.body.productDescription;

    await addProduct(title, quantity, price, weight_g, categoryId, manufacturer, description);

    res.redirect(`/categories/${categoryId}`);
};

async function deleteProductPost(req, res) {
    const productId = req.params.productId;
    const categoryId = req.params.categoryId;

    await deleteProductByID(productId);

    res.redirect(`/categories/${categoryId}`);
};

async function updateProductGet(req, res) {
    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    const productId = req.params.productId;
    const product = await getProductByID(productId);

    res.render('update_product_form.ejs', {
        category: category,
        product: product,
    })
};

async function updateProductPost(req, res) {
    const categoryId = req.params.categoryId;

    const productId = req.params.productId;

    const title = req.body.productTitle;
    const quantity = req.body.productQuantity;
    const price = req.body.productPrice;
    const weight_g = req.body.productWeight;
    const manufacturer = req.body.productManufacturer;
    const description = req.body.productDescription;

    await updateProductByID(productId, title, quantity, price, weight_g, categoryId, manufacturer, description);

    res.redirect(`/categories/${categoryId}`);

};

module.exports = {
    categoryGet,
    newCategoryGet,
    newCategoryPost,
    updateCategoryGet,
    updateCategoryPost,
    deleteCategoryPost,
    productGet,
    newProductGet,
    newProductPost,
    updateProductGet,
    updateProductPost,
    deleteProductPost,
};