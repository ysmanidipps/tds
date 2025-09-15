const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController.cjs');

router.get('/', controller.getAll);
router.get('/:ean', controller.getByEan);
router.post('/CriarProdutos', controller.create);
router.put('/:id', controller.update);
router.delete('/Deletar', controller.delete);

module.exports = router;
