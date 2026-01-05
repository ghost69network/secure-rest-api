const products = [];
let idCounter = 1;

const getAll = () => products;

const create = ({ name, description, price, category, quantity }) => {
    const product = {
        id: idCounter++,
        name,
        description,
        price: Number(price),
        category,
        quantity: Number(quantity)
    };

    products.push(product);
    return product;
};

module.exports = {
    getAll,
    create
};
