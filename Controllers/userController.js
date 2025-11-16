const userService = require('../Services/userService');


const createUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json({
            success: true,
            message: 'User Created Successfully',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create user',
            error: error.message
        });
    }
};


const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json({
            success: true,
            message: 'Users Fetched Successfully',
            data: users
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch users',
            error: error.message
        })
    }
};


const getUserById = async (req, res) => {
    try {
        const user = await userService.getUserById(req.params.id);
        res.status(200).json({
            success: true,
            message: 'User Fetched Successfully',
            data: user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch this user',
            error: error.message
        })
    }
};


const updateUser  = async (req, res) => {
    try {
        const user =  await userService.updateUser(req.params.id, req.body);
        res.status(200).json({
            success: true,
            message: 'User Updated Successfully',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to Update the user',
            error: error.message
        })
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await userService.deleteUser(req.params.id);
        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to delete user',
            error: error.message
        })
    }
}




module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
    
}