const db = require("../modules/connect-db");

const itemr = {
  // 規則：定義一個非同步函式來執行 SQL
  getAll: async () => {
    try {
      const [rows] = await db.query('SELECT id, username, email FROM users');
      return rows; // 回傳 SQL 執行的結果
    } catch (err) {
      throw err; // 將錯誤拋出，由外部的 try...catch 捕捉
    }
  },

  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  getlist: async (id) => {
    const [rows] = await db.query('SELECT * FROM 品項');
    return rows;
  },
  getorder: async (id) => {
    try {
      const [rows] = await db.query('SELECT * FROM 品項 AS a ORDER BY (a.order IS NULL) asc, a.order asc, a.index asc;');
      return rows;
    } catch (err) {
      throw err; // 將錯誤拋出，由外部的 try...catch 捕捉
    }
  },

  // modules/item.js
  getsearch : async (filters = {}) => { // 必須接收 filters
    const { keyword, type, status } = filters;
    // 1. 基礎 SQL (建議在這裡就把 SQL 欄位 AS 成前端要的小寫名稱)
    let sql = "SELECT * FROM 品項 AS a WHERE 1=1";
    let params = [];

    // 2. 動態拼接搜尋條件
    if (keyword) {
      sql += " AND (name LIKE ? OR id LIKE ?)";
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    if (type) {
      sql += " AND type = ?";
      params.push(type);
    }

    if (status) {
      sql += " AND status = ?";
      params.push(status);
    }
    
    const [rows] = await db.query(sql, params); // 使用 query 並帶入 params
    return rows;
  },
};

module.exports = itemr; // 匯出這個物件給外部使用