const { Client } = require('pg');

const SQL = `
    CREATE TABLE IF NOT EXISTS categories (
        id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        category VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
        id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        title VARCHAR(255) NOT NULL,
        quantity integer NOT NULL,
        price numeric(10, 2) NOT NULL,
        weight_g integer NOT NULL,
        availability VARCHAR(255) NOT NULL DEFAULT 'out of stock',
        category_id integer NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        manufacturer VARCHAR(255) NOT NULL DEFAULT 'Generic'
    );

    CREATE INDEX IF NOT EXISTS products_category_id_idx ON products(category_id);

    INSERT INTO categories
        (category)
        VALUES ('fruit'),
                ('vegetables'),
                ('snacks');

    INSERT INTO products
        (title, quantity, price, weight_g, category_id, manufacturer)
        VALUES ('banana', 100, 5, 1000, 1, DEFAULT),
                ('tomato', 100, 3, 1000, 2, DEFAULT),
                ('gummy', 100, 5, 1000, 3, 'Adidas');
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