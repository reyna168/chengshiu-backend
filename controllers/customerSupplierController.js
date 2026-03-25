const customerSupplierModel = require('../modules/customerSupplier');

// Get all attributes (for dropdowns etc.)
exports.getAttributes = async (req, res) => {
  try {
    const data = await customerSupplierModel.getAllAttributes();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Search/List customers and suppliers
exports.list = async (req, res) => {
  try {
    const data = await customerSupplierModel.getSearch(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all records explicitly
exports.getAll = async (req, res) => {
  try {
    const data = await customerSupplierModel.getAll();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single entry by ID
exports.getById = async (req, res) => {
  try {
    const data = await customerSupplierModel.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ success: false, message: "查無此資料" });
    }
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create new customer/supplier
exports.create = async (req, res) => {
  try {
    const insertId = await customerSupplierModel.create(req.body);
    res.status(201).json({ success: true, message: "新增成功", insertId });
  } catch (error) {
    // Handle duplicate entry for entity_code
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: "代碼已存在，請使用其他代碼" });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update existing customer/supplier
exports.update = async (req, res) => {
  try {
    const affectedRows = await customerSupplierModel.update(req.params.id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ success: false, message: "查無此資料或資料未變更" });
    }
    res.status(200).json({ success: true, message: "更新成功" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete (hard delete)
exports.delete = async (req, res) => {
  try {
    const affectedRows = await customerSupplierModel.delete(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ success: false, message: "查無此資料" });
    }
    res.status(200).json({ success: true, message: "刪除成功" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
