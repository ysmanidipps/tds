const express = require('express');
const productRoutes = require('./routes/productRoutes.cjs');
const app = express();

app.use(express.json());

app.use('/produtos', productRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
const sequelize = require('./config/database.cjs');
const Product = require('./models/Product.cjs');

sequelize.sync()
    .then(() => console.log("Banco de dados sincronizado"))
    .catch(err => console.error("Erro ao sincronizar banco:", err));