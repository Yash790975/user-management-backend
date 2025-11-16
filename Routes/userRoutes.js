const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');
const { validateUser, validateUserUpdate, validateUserId } = require('../Validations/userValidation');


//Create User
router.post('/create', validateUser, userController.createUser);
router.get('/getAll', userController.getAllUsers);
router.get('/getById/:id', validateUserId, userController.getUserById);
router.put('/update/:id', validateUserUpdate, userController.updateUser);
router.delete('/delete/:id', userController.deleteUser);


module.exports = router;