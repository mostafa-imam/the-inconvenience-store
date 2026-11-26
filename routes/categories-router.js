const { Router } = require('express');
const {
    getAllItemsInCategory,
    getNewCategoryForm,
    createNewCategory
} = require('../controllers/categories-controller.js')

const categoriesRouter = Router();

categoriesRouter.get('/new', getNewCategoryForm);
categoriesRouter.post('/new', createNewCategory);
categoriesRouter.get('/:id', getAllItemsInCategory);

module.exports = {
    categoriesRouter,
}