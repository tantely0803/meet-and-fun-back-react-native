const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');
const { DataTypes } = Sequelize;

const User = db.define('users', {
    firstName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: 'email',
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.INTEGER
    }
},
    {
        freezeTableName: true,
    });

module.exports = User;
