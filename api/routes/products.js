const express = require('express');
const router = express.Router();
const Sequelize = require('sequelize');
const app = require('../../app');

const productsModel = require('../../models/products');

router.get('/',  (req, res, next) => {
    res.status(200).json({
        message: 'Vamo que vamo'
    });
});

router.post('/',  async (req, res, next) => {
    console.log(req.body);
    // const products = new productsSchema({
    //     name: req.body.name,
    //     price: req.body.price
    // })
    const sequelize = app.sequelize;

    const product = await productsModel(sequelize, Sequelize.DataTypes).create({
        name: req.body.name,
        price: req.body.price
    })

    res.status(201).json({
        message: 'Vamo que vamo com post',
        createdProduct: product
    });
});

router.get('/:productId', (req, res, next) => {
    const id = req.params.productId;
    if(id === 'special'){
        res.status(200).json({
            message: 'Feiticeiro Jujtsu de Grau Especial',
            id: id
        });
    } else {
        res.status(200).json({
            message: 'Você me mandou uma id'
        });
    }
});

router.patch('/:productId', (req, res, next) => {
    res.status(200).json({
        message: 'Atualizado com Sucesso'
    });
});

router.delete('/:productId', (req, res, next) => {
    res.status(200).json({
        message: 'Deletado com sucesso'
    });
});

module.exports = router;