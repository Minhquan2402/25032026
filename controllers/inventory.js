const Inventory = require('../schemas/inventory');
const Product = require('../schemas/products');

// Get all inventories (with product info)
exports.getAllInventories = async (req, res) => {
  try {
    const inventories = await Inventory.find().populate('product');
    res.json(inventories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get inventory by ID (with product info)
exports.getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id).populate('product');
    if (!inventory) return res.status(404).json({ error: 'Inventory not found' });
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add stock
exports.addStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOne({ product });
    if (!inventory) return res.status(404).json({ error: 'Inventory not found' });
    inventory.stock += quantity;
    await inventory.save();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Remove stock
exports.removeStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOne({ product });
    if (!inventory) return res.status(404).json({ error: 'Inventory not found' });
    if (inventory.stock < quantity) return res.status(400).json({ error: 'Not enough stock' });
    inventory.stock -= quantity;
    await inventory.save();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Reservation
exports.reservation = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOne({ product });
    if (!inventory) return res.status(404).json({ error: 'Inventory not found' });
    if (inventory.stock < quantity) return res.status(400).json({ error: 'Not enough stock' });
    inventory.stock -= quantity;
    inventory.reserved += quantity;
    await inventory.save();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Sold
exports.sold = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOne({ product });
    if (!inventory) return res.status(404).json({ error: 'Inventory not found' });
    if (inventory.reserved < quantity) return res.status(400).json({ error: 'Not enough reserved stock' });
    inventory.reserved -= quantity;
    inventory.soldCount += quantity;
    await inventory.save();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
