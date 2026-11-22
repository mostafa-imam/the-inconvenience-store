const express = require('express');
const path = require('node:path');
const { indexRouter } = require('./routes/index-router.js')
const { categoriesRouter } = require('./routes/categories-router.js')
const { productsRouter } = require('./routes/products-router.js')

const app = express();
const PORT = 3000;
const localhost = '0.0.0.0';

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/categories', categoriesRouter);
app.use('/products', productsRouter);
app.use('/', indexRouter);

app.use('/', (err, req, res, next) => {
    console.error(err.message);
    res.status(500).send('check the console');
});

app.listen(PORT, localhost, (error) => {
    if (error) {
        console.error(error);
        throw error;
    }
    console.log(`server is running at http://${localhost}:${PORT}`);
});