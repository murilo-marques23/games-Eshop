const Sequelize = require('sequelize');
const { DataTypes } = require('sequelize');

const productsSchema = Sequelize.define('product', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

module.exports = productsSchema;