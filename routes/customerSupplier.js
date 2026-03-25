const express = require('express');
const router = express.Router();
const controller = require('../controllers/customerSupplierController');

// Attribute routes
router.get('/attributes', controller.getAttributes);

// Customer/Supplier routes
router.get('/all', controller.getAll);
router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/create', controller.create);
router.put('/update/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
