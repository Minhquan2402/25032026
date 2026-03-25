const Product = require('../schemas/products');
const Inventory = require('../schemas/inventory');

// ...existing code for product controller...

// Example: Create product and auto-create inventory
exports.createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    // Create inventory for this product
    await Inventory.create({ product: product._id });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ...other product controller functions...
