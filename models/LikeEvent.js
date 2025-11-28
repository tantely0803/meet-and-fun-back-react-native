const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const LikeEvent = db.define('likeEvent', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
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
},
{
    freezeTableName: true,
});

module.exports = LikeEvent;