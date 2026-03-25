const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventory');

// Get all inventories
router.get('/', inventoryController.getAllInventories);

// Get inventory by ID
router.get('/:id', inventoryController.getInventoryById);

// Add stock
router.post('/add_stock', inventoryController.addStock);

// Remove stock
router.post('/remove_stock', inventoryController.removeStock);

// Reservation
router.post('/reservation', inventoryController.reservation);

// Sold
router.post('/sold', inventoryController.sold);

module.exports = router;
