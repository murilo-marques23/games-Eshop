const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes, nomeTable = 'products') => {
  class Products extends Model {}
  Products.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    },
    {
      sequelize,
      modelName: nomeTable,
      timestamps: false,
    },
  );

Products.sync().then((data) => {
    console.log('Table foi criada');
}).catch((err) => {
    console.log('Erro ao criar a tabela');
})


  return Products;
};
