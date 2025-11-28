const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const LikeMember = db.define('likeMember', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },

    memberlinkedid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id'
        }
    },
},
{
    freezeTableName: true,
});

module.exports = LikeMember;