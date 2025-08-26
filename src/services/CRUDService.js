
const bcrypt = require('bcrypt');
const User = require('../models/user');

const salt = bcrypt.genSaltSync(10);
const createNewUser = async (data) => {
    try {
        let hashPasswordFromBcrypt = await hashUserPassword(data.password);
        await User.create({
            email: data.email,
            password: hashPasswordFromBcrypt,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender==='1' ? true : false,
            roleId: data.roleId,
        });
    } catch (error) {
        throw error;
    }
};

const hashUserPassword = (password) => {
    return new Promise((resolve, reject) => {
        bcrypt.hash(password, salt, (err, hash) => {
            if (err) reject(err);
            resolve(hash);
        });
    });
};

const getAllUsers = async () => {
    return new Promise(async (resolve, reject) => {
        try {
            let users = await User.find ({}).lean();
            resolve(users);
        } catch (error) {
            reject(error);
        }
    });
};
const getUserInfoById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            let user = await User.findOne({ _id: userId }).lean();
            resolve(user);
        } catch (error) {
            reject(error);
        }
    });
};

const updateUser = async (data) => {
    let userId = data.id;
    console.log("User mongodb: ", await User.findById(userId));
    let user = await User.findById(userId).lean();
    console.log("User: ", user);
    if (!user) throw new Error('User not found');

    await User.updateOne(
        { _id: userId },
        {
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
        }
    );

    let allUsers = await User.find({}).lean();
    return allUsers; // resolved tự động
};


const deleteUser = async (userId) => {
    const result = await User.findByIdAndDelete(userId);
    if (!result) {
        throw new Error('User not found');
    }
    return 'User deleted successfully';
};


module.exports = {
    createNewUser,
    getAllUsers,
    getUserInfoById,
    updateUser,
    deleteUser
};