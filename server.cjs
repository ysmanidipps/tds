require('dotenv').config();
const express = require('express');
const app = express();

const sequelize = require('./config/database.cjs');
const Product = require('./models/Product.cjs');
const productRoutes = require('./routes/productRoutes.cjs');

app.use(express.json());
app.use('/produtos', productRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync()
  .then(() => {
    console.log('📦 Banco sincronizado com sucesso!');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Erro ao sincronizar o banco de dados:', err);
  });