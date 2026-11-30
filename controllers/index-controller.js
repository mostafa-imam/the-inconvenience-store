const {
    getCategoriesAndNumberOfProductsInThem
} = require('../db/queries.js');

async function getIndexPage(req, res) {
    const categories = await getCategoriesAndNumberOfProductsInThem()

    res.render('index.ejs', {
        categories: categories,
    });
};

async function get404Page(req, res) {
    res.status(200).render('404.ejs')
};

module.exports = {
    getIndexPage,
    get404Page,
};