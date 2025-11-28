const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const SharePhoto = db.define('sharePhoto', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    photoid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'photo',
            key: 'id',
        }
    },
},
{
    freezeTableName: true,
});

module.exports = SharePhoto;