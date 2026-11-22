const { Router } = require('express');
const { getIndexPage, get404Page } = require('../controllers/index-controller.js')

const indexRouter = Router();

indexRouter.get('/', getIndexPage);
indexRouter.get('/{*splat}', get404Page);

module.exports = {
    indexRouter,
}