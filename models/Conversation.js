const  { Sequelize } = require ('sequelize');
const  db = require ('../config/Database.js');
const { DataTypes } = Sequelize;

const Conversation = db.define('conversations', {
    name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    participants: {
        type: DataTypes.STRING,
        allowNull: true
    }
},
    {
        freezeTableName: true,
    });

module.exports = Conversation;
