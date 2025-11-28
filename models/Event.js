const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Event = db.define('event', {
    isValidated: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    label: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
    longitude: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    latitude: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    date_begin: {
        type: DataTypes.DATE,
        allowNull: false
    },
    date_end: {
        type: DataTypes.DATE,
        allowNull: false
    },
    createdBy: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    groupid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'group',
            key: 'id',
        }
    },
},
{
    freezeTableName: true,
});

module.exports = Event;