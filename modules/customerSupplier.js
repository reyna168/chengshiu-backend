const db = require("./connect-db");

const customerSupplier = {
  // --- Customer Attribute Operations ---
  getAllAttributes: async () => {
    const [rows] = await db.query("SELECT * FROM customer_attribute WHERE is_active = TRUE");
    return rows;
  },

  // --- Customer Supplier Operations ---
  
  // Get All Records
  getAll: async () => {
    const [rows] = await db.query("SELECT * FROM customer_supplier ORDER BY created_at DESC");
    return rows;
  },

  // Query with filters
  getSearch: async (filters = {}) => {
    const { keyword, status, attr_id } = filters;
    let sql = "SELECT * FROM customer_supplier WHERE 1=1";
    let params = [];

    if (keyword) {
      sql += " AND (supplier_name LIKE ? OR entity_code LIKE ? OR contact_name LIKE ? OR tax_id LIKE ?)";
      params.push(`%${keyword}%`, `%${keyword}%`, `%${keyword}%`, `%${keyword}%`);
    }

    if (status) {
      sql += " AND status = ?";
      params.push(status);
    }

    // JSON column filtering for attr_ids
    if (attr_id) {
      sql += " AND JSON_CONTAINS(attr_ids, ?)";
      params.push(JSON.stringify(parseInt(attr_id)));
    }

    const [rows] = await db.query(sql, params);
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM customer_supplier WHERE id = ?", [id]);
    return rows[0];
  },

  // Add new
  create: async (data) => {
    const {
      tax_id, entity_code, supplier_name, attr_ids, status,
      contact_name, gender, department, job_title, mobile_phone,
      tel_phone, extension, line_id, fax, email, zip_code,
      city_name, address, overseas, remark
    } = data;

    const sql = `
      INSERT INTO customer_supplier (
        tax_id, entity_code, supplier_name, attr_ids, status,
        contact_name, gender, department, job_title, mobile_phone,
        tel_phone, extension, line_id, fax, email, zip_code,
        city_name, address, overseas, remark
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // Ensure attr_ids is a JSON string if it's an array
    const formattedAttrIds = Array.isArray(attr_ids) ? JSON.stringify(attr_ids) : attr_ids;

    const [result] = await db.query(sql, [
      tax_id, entity_code, supplier_name, formattedAttrIds, status || '啟用',
      contact_name, gender, department, job_title, mobile_phone,
      tel_phone, extension, line_id, fax, email, zip_code,
      city_name, address, overseas, remark
    ]);

    return result.insertId;
  },

  // Update
  update: async (id, data) => {
    const {
      tax_id, supplier_name, attr_ids, status,
      contact_name, gender, department, job_title, mobile_phone,
      tel_phone, extension, line_id, fax, email, zip_code,
      city_name, address, overseas, remark
    } = data;

    // entity_code is NOT allowed to be updated according to SQL comment
    const sql = `
      UPDATE customer_supplier SET
        tax_id = ?, supplier_name = ?, attr_ids = ?, status = ?,
        contact_name = ?, gender = ?, department = ?, job_title = ?, mobile_phone = ?,
        tel_phone = ?, extension = ?, line_id = ?, fax = ?, email = ?, zip_code = ?,
        city_name = ?, address = ?, overseas = ?, remark = ?
      WHERE id = ?
    `;

    const formattedAttrIds = Array.isArray(attr_ids) ? JSON.stringify(attr_ids) : attr_ids;

    const [result] = await db.query(sql, [
      tax_id, supplier_name, formattedAttrIds, status,
      contact_name, gender, department, job_title, mobile_phone,
      tel_phone, extension, line_id, fax, email, zip_code,
      city_name, address, overseas, remark,
      id
    ]);

    return result.affectedRows;
  },

  // Delete (Optional, usually we use status '停用')
  delete: async (id) => {
    const [result] = await db.query("DELETE FROM customer_supplier WHERE id = ?", [id]);
    return result.affectedRows;
  }
};

module.exports = customerSupplier;
