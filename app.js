const express = require('express');
const app = express();
const morgan = require('morgan');
const bodyParser = require('body-parser');
const Sequelize = require('sequelize');
const productsSchema = require('./models/products');

const sequelize = new Sequelize('estudando_api', 'root', '123', {
    dialect: 'mysql'
})

productsSchema.sync().then((data) => {
    console.log('Table foi criada');
}).cathc((err) => {
    console.log('Erro ao criar a tabela');
})

sequelize.authenticate().then(() => {
    console.log('Conectado ao banco de dados');
}).catch((err) => {
    console.log('Erro ao conectar ao banco de dados', err);
});

const productRoutes = require('./api/routes/products');
const orderRoutes = require('./api/routes/orders');

app.use(morgan('dev'));
app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Acess-Control-Allow-Origin", "*");
    res.header(
        "Acess-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    if(req.method === 'OPTIONS'){
        res.header('Acess-Control-Allow-Methods', 'PUT, POST, PATCH, DELETE, GET');
        return res.status(200).json({});
    }
})

app.use('/products', productRoutes);
app.use('/orders', orderRoutes);


app.use((req, res, next) => {
    const error = new Error('Not Found');
    error.status = 404;
    next(error);
});

app.use((error, req, res, next) => {
    res.status(error.status || 500);
    res.json({
        error: {
            message: error.message
        }
    });
});

module.exports = app, sequelize;