const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Post = db.define('post', {
    memberid: {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    text: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING,
        allowNull: true
    },
    imoji: {
        type: DataTypes.STRING,
        allowNull: true
    },
},
{
    freezeTableName: true,
});

module.exports = Post;