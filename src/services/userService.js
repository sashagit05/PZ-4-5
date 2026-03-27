const users = require('../data/users');

const userService = {
    getAllUsers: () => {
        return users;
    },
    
    getUserById: (id) => {
        return users.find(user => user.id === id);
    },
    
    createUser: (userData) => {
        const newUser = {
            id: users.length + 1,
            ...userData
        };
        users.push(newUser);
        return newUser;
    }
};

module.exports = userService;
