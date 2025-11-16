const User = require('../Models/userModel');

const createUser = async (userData) => {
    try {
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser){
            throw new Error('User with this email already exists');
        }

        const user = new User(userData);
        await user.save();
        return user;
    } catch (error) {
        throw error;
    }
};

const getAllUsers = async () => {
    try {
        const users = await User.find({ isActive: true }).sort({ createdAt: -1 });
        return users;
    } catch (error) {
        throw error;
    }
}


const getUserById = async (userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User Not Found')
        }
        return user;
    } catch (error) {
        throw error;
    }
}


const updateUser = async (userId, updateData) => {
    try {
        if(updateData.email) {
            const existingUser = await User.findOne({
                email: updateData.email,
                _id: { $ne: userId }
            });
            if(existingUser) {
                throw new Error('Email already in use by another user')
            }
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if(!user) {
            throw new Error('User Not Found')
        }

        return user

    } catch (error) {
        throw error;
    }
}


const deleteUser = async (userId) => {
    try {
        const user = await User.findByIdAndDelete(userId);
        if(!user){
            throw new Error('User Not Found');
        }
        return user;
    } catch (error) {
        throw error
    }
}





module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}