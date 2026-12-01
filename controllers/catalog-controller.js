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

/* ----------------------------- data validation -----------------------------  */
const validateProducts = [
    body("productTitle")
        .trim()
        .notEmpty()
        .withMessage(`Product name cannot be empty.`)
        .bail()
        .isLength({ min: 1, max: 255 })
        .withMessage("Product name must be at least 1 character long and not exceed 255 characters.")
        .bail()
        .matches(/^[\p{L}\p{N}\s.,'&()\/-]+$/u)
        .withMessage("Product name contains invalid characters."),
    body("productManufacturer")
        .trim()
        .notEmpty()
        .withMessage(`Manufacturer name cannot be empty.`)
        .bail()
        .isLength({ min: 1, max: 255 })
        .withMessage("Manufacturer name must be at least 1 character long and not exceed 255 characters.")
        .bail()
        .matches(/^[\p{L}\p{N}\s.,'&()\/-]+$/u)
        .withMessage("Manufacturer name contains invalid characters."),
    body("productDescription")
        .trim()
        .notEmpty()
        .withMessage(`Product description cannot be empty.`)
        .bail()
        .isLength({ min: 1, max: 1000 })
        .withMessage("Product description must be at least 1 character long and not exceed 1000 characters.")
        .bail()
        .matches(/^[\p{L}\p{N}\s.,'&()\/-]+$/u)
        .withMessage("Product description contains invalid characters."),
    body("productQuantity")
        .notEmpty()
        .withMessage("Product quantity cannot be empty.")
        .bail()
        .isInt({ min: 1 })
        .withMessage("Product quantity can only contain numbers.")
        .bail()
        .toInt(),
    body("productPrice")
        .notEmpty()
        .withMessage("Product price cannot be empty.")
        .bail()
        .isFloat({ min: 0 })
        .withMessage("Product price can only contain numbers.")
        .bail()
        .toFloat(),
    body("productWeight")
        .notEmpty()
        .withMessage("Product weight cannot be empty.")
        .bail()
        .isFloat({ min: 0 })
        .withMessage("Product weight can only contain numbers.")
        .bail()
        .toFloat(),
];

const validateCategories = [
    body("categoryName")
        .trim()
        .notEmpty()
        .withMessage(`Category name cannot be empty.`)
        .bail()
        .isLength({ min: 1, max: 255 })
        .withMessage("Category name must be at least 1 character long and not exceed 255 characters.")
        .bail()
        .matches(/^[\p{L}\p{N}\s.,'&()\/-]+$/u)
        .withMessage("Category name contains invalid characters."),
    body("categoryDescription")
        .trim()
        .notEmpty()
        .withMessage(`Category description cannot be empty.`)
        .bail()
        .isLength({ min: 1, max: 1000 })
        .withMessage("Category description must be at least 1 character long and not exceed 1000 characters.")
        .bail()
        .matches(/^[\p{L}\p{N}\s.,'&()\/-]+$/u)
        .withMessage("Category description contains invalid characters."),
];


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
    res.render("add-category-form.ejs", {
        errors: [],
        values: {},
    });
};

const newCategoryPost = [
    validateCategories,
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const values = {
                categoryName: req.body.categoryName,
                categoryDescription: req.body.categoryDescription,
            };

            res.status(400).render('add-category-form.ejs', {
                errors: errors.array(),
                values: values,
            });

            return;
        }

        const { categoryName, categoryDescription } = matchedData(req);

        await createCategory(categoryName, categoryDescription);

        const category = await getCategoryByName(categoryName);

        res.redirect(`/categories/${category.id}`);
    }
]

async function deleteCategoryPost(req, res) {
    const categoryId = req.params.categoryId;

    await deleteCategoryID(categoryId);

    res.redirect('/');
};

async function updateCategoryGet(req, res) {
    const categoryId = req.params.categoryId;
    const category = await getCategoryById(categoryId);

    if (!category) {
        res.redirect('/');
        return;
    }

    const values = {
        categoryName: category.category,
        categoryDescription: category.description,
    };

    res.render('update_category_form.ejs', {
        categoryId: categoryId,
        errors: [],
        values: values,
    })
};

const updateCategoryPost = [
    validateCategories,
    async (req, res) => {
        const categoryId = req.params.categoryId;
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const values = {
                categoryName: req.body.categoryName,
                categoryDescription: req.body.categoryDescription,
            }

            res.status(400).render("update_category_form.ejs", {
                categoryId: categoryId,
                errors: errors.array(),
                values: values,
            });

            return;
        }

        const { categoryName, categoryDescription } = matchedData(req);
        await updateCategory(categoryId, categoryName, categoryDescription);
        res.redirect(`/categories/${categoryId}`);
    }
]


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