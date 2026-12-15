const express = require('express');
const controller = require('../controllers/stocksController');
const router = express.Router();

router.get('/', controller.getAllStocks);
router.get('/:id', controller.getStockById);
router.post('/', controller.createStock);
router.patch('/:id', controller.updateStock);
router.delete('/:id', controller.deleteStock);

module.exports = router;
