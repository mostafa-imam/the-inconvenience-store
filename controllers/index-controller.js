async function getIndexPage(req, res) {
    res.render('index.ejs');
};

async function get404Page(req, res) {
    res.render('404.ejs')
};

module.exports = {
    getIndexPage,
    get404Page,
};