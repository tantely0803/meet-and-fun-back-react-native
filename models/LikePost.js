const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const LikePost = db.define('likePost', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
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
},
{
    freezeTableName: true,
});

module.exports = LikePost;