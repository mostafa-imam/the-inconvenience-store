const { Router } = require('express');
const {
    getAllItemsInCategory,
    getNewCategoryForm,
    createNewCategory
} = require('../controllers/categories-controller.js')

const categoriesRouter = Router();

categoriesRouter.get('/:id', getAllItemsInCategory);
categoriesRouter.get('/new', getNewCategoryForm);
categoriesRouter.post('/new', createNewCategory);

module.exports = {
    categoriesRouter,
}