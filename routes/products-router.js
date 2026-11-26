const { Router } = require('express');
const {
    getAllProducts,
    getNewProductForm,
    getProductPage,
    createNewProduct,
} = require('../controllers/products-controller.js');

const productsRouter = Router();

productsRouter.get('/', getAllProducts);
productsRouter.get('/new', getNewProductForm);
productsRouter.post('/new', createNewProduct);
productsRouter.get('/:id', getProductPage);

module.exports = {
    productsRouter,
}