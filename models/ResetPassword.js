const { Sequelize } = require ('sequelize');
const db = require ('../config/Database.js');

const { DataTypes } = Sequelize;

const ResetPassword = db.define('resetPassword', {
    memberId  : {
        type: DataTypes.INTEGER,
        references: {
            model: 'member',
            key: 'id',
        }
    },
    status : {
        type: DataTypes.INTEGER ,
        allowNull: false
    },
    resetPasswordToken : {
        type: DataTypes.STRING,
        allowNull: false
    },
    expire : {
        type: DataTypes.DATE,
        allowNull: false
    }
},
{
    freezeTableName: true,
}
);


module.exports = ResetPassword;