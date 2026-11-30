const { Router } = require('express');
const {
    categoryGet,
    newCategoryGet,
    newCategoryPost,
    newProductGet,
    updateProductGet,
    newProductPost,
    productGet,
    updateProductPost,
    deleteProductPost,
    deleteCategoryPost,
    updateCategoryGet,
    updateCategoryPost,
} = require('../controllers/catalog-controller.js')

const catalogRouter = Router();

catalogRouter.get('/', (req, res) => {
    res.redirect('/');
});

catalogRouter.get('/new', newCategoryGet);
catalogRouter.post('/new', newCategoryPost);

catalogRouter.get('/:id/new', newProductGet);
catalogRouter.post('/:id/new', newProductPost);

catalogRouter.get('/:categoryId/:productId/update', updateProductGet);
catalogRouter.post('/:categoryId/:productId/update', updateProductPost);
catalogRouter.post('/:categoryId/:productId/delete', deleteProductPost);

catalogRouter.get('/:categoryId/update', updateCategoryGet);
catalogRouter.post('/:categoryId/update', updateCategoryPost);
catalogRouter.post('/:categoryId/delete', deleteCategoryPost);

catalogRouter.get('/:categoryId/:productId', productGet);
catalogRouter.get('/:id', categoryGet);

module.exports = {
    catalogRouter,
}