const { Sequelize } = require ('sequelize');

const db = new Sequelize('meet_and_fun', 'root', '', {
  host: "localhost",
  dialect: "mysql",
  pool: {
    max: 20,
    min: 0,
    acquire: 600000,
    idle: 2000
  }
  //loggin :false
});

module.exports = db;