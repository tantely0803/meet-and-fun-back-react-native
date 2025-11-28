const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Video = db.define('video', {
    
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

    video: {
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

module.exports = Video;