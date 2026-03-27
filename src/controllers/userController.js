const userService = require('../services/userService');

const userController = {
    getUsers: (req, res) => {
        const users = userService.getAllUsers();
        res.json(users);
    },
    
    getUser: (req, res) => {
        const user = userService.getUserById(req.params.userId);
        res.json(user);
    },
    
    createUser: (req, res) => {
        const newUser = userService.createUser(req.body);
        res.status(201).json(newUser);
    }
};

module.exports = userController;
