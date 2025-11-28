const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Group = db.define('group', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    createdBy: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
},
{
    freezeTableName: true,
});

module.exports = Group;