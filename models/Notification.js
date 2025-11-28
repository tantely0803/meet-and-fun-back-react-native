const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Notification = db.define('notification', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },

    likeEvent: {
        type: DataTypes.INTEGER,
        references: {
            model: 'likeEvent',
            key: 'id',
        }
    },

    sharePhoto: {
        type: DataTypes.INTEGER,
        references: {
            model: 'sharePhoto',
            key: 'id',
        }
    },

    shareVideo: {
        type: DataTypes.INTEGER,
        references: {
            model: 'shareVideo',
            key: 'id',
        }
    },
  
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
    isSeen: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
},
{
    freezeTableName: true,
});

module.exports = Notification;