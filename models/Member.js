const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const Member = db.define('member', {
   // photoid: {
   //     type: DataTypes.INTEGER,
   //     references: {
   //         model: 'photo',
   //         key: 'id',
   //     }
   // },
   // videoid: {
   //     type: DataTypes.INTEGER,
   //     references: {
   //         model: 'video',
   //         key: 'id',
   //     }
   // },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pseudo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    firstname: {
        type: DataTypes.STRING,
        allowNull: true
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    phoneNumber: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    sexe: {
        type: DataTypes.STRING,
        allowNull: true
    },
    societe: {
        type: DataTypes.STRING,
        allowNull: true
    },
    bio: {
        type: DataTypes.STRING,
        allowNull: true
    },
    country: {
        type: DataTypes.STRING,
        allowNull: true
    },
    langue: {
        type: DataTypes.STRING,
        allowNull: true
    },
    isActived: {
        type: DataTypes.BOOLEAN,
        allowNull: true
    },
    number_seen: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
},
{
    freezeTableName: true,
});

module.exports = Member;