const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('produto_empresa', 'produtos', 'P@ssw0rd', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;