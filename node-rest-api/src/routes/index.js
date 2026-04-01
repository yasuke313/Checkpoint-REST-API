const express = require('express');
const { getAllUsers, addUser, editUserById, deleteUserById } = require('../controllers');

const router = express.Router();

const setRoutes = () => {
    router.get('/users', getAllUsers);
    router.post('/users', addUser);
    router.put('/users/:id', editUserById);
    router.delete('/users/:id', deleteUserById);

    return router;
};

module.exports = setRoutes;