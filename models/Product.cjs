const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.cjs');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ean: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING
    },
    fabricante: {
        type: DataTypes.STRING
    },
    fornecedor: {
        type: DataTypes.STRING
    },
    contatoForn: {
        type: DataTypes.STRING
    },
    unidade: {
        type: DataTypes.STRING
    }
}, {
    timestamps: true
});

module.exports = Product;