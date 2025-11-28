const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const ShareVideo = db.define('shareVideo', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    videoid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'video',
            key: 'id',
        }
    },
},
{
    freezeTableName: true,
});

module.exports = ShareVideo;