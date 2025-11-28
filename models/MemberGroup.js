const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const MemberGroup = db.define('memberGroup', {
    groupid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'group',
            key: 'id',
        }
    },
    memberid: {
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

module.exports = MemberGroup;