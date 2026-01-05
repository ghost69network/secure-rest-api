const users = [];
let idCounter = 1;

const getAll = () => users;

const findByEmail = (email) => users.find((u) => u.email === email);

const create = ({ username, email, password }) => {
    const user = {
        id: idCounter++,
        username,
        email,
        password
    };

    users.push(user);
    return user;
};

module.exports = {
    getAll,
    findByEmail,
    create
};
