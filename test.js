const axios = require('axios');
require('dotenv').config();

const PORT = process.env.WEB_PORT || 4066;
const BASE_URL = `http://localhost:${PORT}/customer-supplier`;

async function fetchAll() {
  console.log('--- 查詢所有客戶/供應商資料 ---');

  try {
    // 1. 取得屬性清單（用於將 ID 轉換為名稱，例如 1 -> 客戶）
    console.log('\n[步驟 1] 取得屬性清單...');
    const attrRes = await axios.get(`${BASE_URL}/attributes`);
    if (!attrRes.data.success) {
      console.error('屬性清單取得失敗');
      return;
    }
    const attrMap = {};
    attrRes.data.data.forEach(a => attrMap[a.attr_id] = a.attr_name);
    console.log(`屬性清單取得成功，共 ${attrRes.data.data.length} 個屬性`);

    // 2. 查詢所有資料明細 (/all)
    console.log('\n[步驟 2] 查詢所有客戶/供應商資料...');
    const listRes = await axios.get(`${BASE_URL}/all`);
    if (!listRes.data.success) {
      console.error('資料查詢失敗');
      return;
    }

    const list = listRes.data.data;
    console.log(`>>> 資料庫明細總覽 (共 ${list.length} 筆) <<<`);

    list.forEach((item, index) => {
      // --- 核心修正處：處理 JSON 欄位解析 ---
      let parsedAttrIds = item.attr_ids;
      
      // 如果從 API 取得的是字串格式的 JSON (例如 "[1,2]")，則手動解析
      if (typeof parsedAttrIds === 'string') {
        try {
          parsedAttrIds = JSON.parse(parsedAttrIds);
        } catch (e) {
          console.error(`第 ${index + 1} 筆資料的 attr_ids 解析失敗:`, e.message);
          parsedAttrIds = []; 
        }
      }

      // 確保是陣列後再進行 map 操作，避免 "is not a function" 錯誤
      const attrs = Array.isArray(parsedAttrIds)
        ? parsedAttrIds.map(id => attrMap[id] || `未知(${id})`).join(', ')
        : '無屬性資料';

      console.log(`\n================== [ 第 ${index + 1} 筆 ] ==================`);
      console.log(`【基本資料】`);
      console.log(`  系統 ID    : ${item.id}`);
      console.log(`  公司名稱   : ${item.supplier_name}`);
      console.log(`  代碼       : ${item.entity_code}`);
      console.log(`  統一編號   : ${item.tax_id || '無'}`);
      console.log(`  屬性標籤   : ${attrs}`);
      console.log(`  目前狀態   : ${item.status}`);

      console.log(`\n【聯絡資訊】`);
      console.log(`  姓名/性別  : ${item.contact_name} / ${item.gender || '不詳'}`);
      console.log(`  部門/職稱  : ${item.department || '無'} / ${item.job_title || '無'}`);
      console.log(`  行動電話   : ${item.mobile_phone || '無'}`);
      console.log(`  市內電話   : ${item.tel_phone || '無'} (分機: ${item.extension || '無'})`);
      console.log(`  Email      : ${item.email || '無'}`);
      console.log(`  Line ID    : ${item.line_id || '無'}`);
      console.log(`  傳真號碼   : ${item.fax || '無'}`);

      console.log(`\n【地址與備註】`);
      console.log(`  郵遞區號   : ${item.zip_code || '無'}`);
      console.log(`  地址       : ${item.city_name || ''}${item.address || ''}`);
      if (item.overseas) console.log(`  國外地址   : ${item.overseas}`);
      console.log(`  備註事項   : ${item.remark || '無'}`);
      console.log(`  更新時間   : ${item.updated_at}`);
    });
    console.log(`\n====================================================`);
    console.log(`查詢完成，共 ${list.length} 筆資料。`);

  } catch (error) {
    console.error('\n!!! 查詢失敗 !!!');
    if (error.response) {
      console.error('狀態碼:', error.response.status);
      console.error('錯誤訊息:', error.response.data);
    } else {
      console.error('錯誤原因:', error.message);
    }
  }
}

fetchAll();