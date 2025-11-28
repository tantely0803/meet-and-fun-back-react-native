const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');
const { DataTypes } = Sequelize;

const Messages = db.define('messages', {
    conversationId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'conversations',
            key: 'id',
        }
    },
    uid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'users',
            key: 'id',
        }
    },
    message: {
        type: DataTypes.TEXT,
        allowNull: true
    }
},
    {
        freezeTableName: true,
    });

module.exports = Messages;
