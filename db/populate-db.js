const { Client } = require('pg');

const SQL = `
    CREATE TABLE IF NOT EXISTS categories (
        id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        category VARCHAR(255) NOT NULL,
        description VARCHAR(1000) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
        id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        title VARCHAR(255) NOT NULL,
        quantity integer NOT NULL,
        price numeric(10, 2) NOT NULL,
        weight_g integer NOT NULL,
        availability VARCHAR(255) NOT NULL DEFAULT 'out of stock',
        category_id integer NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        manufacturer VARCHAR(255) NOT NULL DEFAULT 'Generic',
        description VARCHAR(1000) NOT NULL DEFAULT 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
    );

    CREATE INDEX IF NOT EXISTS products_category_id_idx ON products(category_id);

    INSERT INTO categories
        (category, description)
        VALUES ('Fruits', 'Expires in 2 hours'),
                ('Vegetables', 'Only broccolis are in stock'),
                ('Snacks', 'I have a toothache'),
                ('Clothes', 'We only accept Dogecoin'),
                ('Tech', 'Everything is broken');

    INSERT INTO products
        (title, quantity, price, weight_g, category_id, manufacturer, description)
        VALUES ('Banana', 100, 5, 1000, 1, DEFAULT, DEFAULT),
                ('Apple', 34, 7, 1000, 1, DEFAULT, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Orange', 44, 10, 1000, 1, DEFAULT, DEFAULT),
                ('Tomato', 100, 3, 1000, 2, 'Organic Nation', DEFAULT),
                ('Cucumber', 2, 20, 1000, 2, 'Organic Nation', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Eggplant', 200, 8, 1000, 2, 'Organic Nation', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Gummy Candy', 90, 9, 1000, 3, 'Abu Auf', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('eCola', 90, 9, 1000, 3, 'Popsi', DEFAULT),
                ('Twinkies', 90, 9, 1000, 3, 'Edita', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Short-sleeve shirt', 50, 50, 100, 4, 'Pull&Bear', 'Lorem ipsum dolor sit amet\, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Nasty-green sneakers', 70, 20, 100, 4, 'Nike', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.'),
                ('Overall', 200, 200, 100, 4, 'Nike', DEFAULT),
                ('iphone 13', 100, 1000, 200, 5, 'Apple', DEFAULT),
                ('Galaxy tab S Ultra Pro Max Supreme Grande Latte', 100, 1000, 200, 5, 'Samsung', DEFAULT),
                ('Smart Watch 7', 100, 1000, 200, 5, 'OnePlus', DEFAULT);

    INSERT INTO products
        (title, quantity, price, weight_g, availability, category_id, manufacturer, description)
        VALUES ('Broccolis', 1000, 2, 1000, 'in stock', 2, 'Super Premium Quality', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eget mauris mattis orci sagittis iaculis ut eu sem. Suspendisse bibendum elit a enim vulputate, quis ultricies dui sollicitudin.');
                `;



async function main() {

    if (!process.argv[2]) {
        console.error('please pass a database URL as argument');
        process.exit(1);
    };

    const client = new Client({
        connectionString: process.argv[2]
    });

    try {
        await client.connect();
        await client.query(SQL);
    } catch (error) {
        console.error(error);
        process.exit(1);
    } finally {
        await client.end();
        console.log('done');
    };

};

main();