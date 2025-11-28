const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Photo = db.define('photo', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    bannerid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'banner',
            key: 'id',
        }
    },
    eventid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'event',
            key: 'id',
        }
    },
    postid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'post',
            key: 'id',
        }
    },
    photo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    state: {
        type: DataTypes.STRING,
        allowNull: true
    },
},
{
    freezeTableName: true,
});

module.exports = Photo;