const axios = require('axios');
require('dotenv').config();

const PORT = process.env.WEB_PORT || 4066;
const BASE_URL = `http://localhost:${PORT}/customer-supplier`;

async function runTests() {
  console.log('--- 開始測試 Customer-Supplier API ---');
  let testId = null;

  try {
    // 1. 測試 GET /attributes (取得屬性清單)
    console.log('\n[測試 1] 取得屬性清單...');
    const attrRes = await axios.get(`${BASE_URL}/attributes`);
    console.log('成功:', attrRes.data.success);
    console.log('屬性數量:', attrRes.data.data.length);

    // 2. 測試 POST / (新增客戶/供應商)
    console.log('\n[測試 2] 新增客戶/供應商...');
    const newEntry = {
      tax_id: '12345678',
      entity_code: 'TEST-' + Date.now(), // 確保唯一性
      supplier_name: '測試科技股份有限公司',
      attr_ids: [1, 2], // 假設 1:客戶, 2:供應商
      status: '啟用',
      contact_name: '張小明',
      gender: '男',
      mobile_phone: '0912-345-678',
      email: 'test@example.com',
      address: '台北市信義區忠孝東路五段'
    };
    const createRes = await axios.post(BASE_URL, newEntry);
    console.log('成功:', createRes.data.success);
    testId = createRes.data.insertId;
    console.log('新增 ID:', testId);

    // 3. 測試 GET / (列表與搜尋)
    console.log('\n[測試 3] 搜尋剛新增的客戶...');
    const searchRes = await axios.get(`${BASE_URL}?keyword=測試科技`);
    console.log('成功:', searchRes.data.success);
    console.log('找到數量:', searchRes.data.data.length);

    // 4. 測試 GET /:id (取得單一詳細資料)
    console.log('\n[測試 4] 取得詳細資料 (ID:', testId, ')...');
    const getRes = await axios.get(`${BASE_URL}/${testId}`);
    console.log('成功:', getRes.data.success);
    console.log('公司名稱:', getRes.data.data.supplier_name);

    // 5. 測試 PUT /:id (修改資料)
    console.log('\n[測試 5] 修改資料...');
    const updateData = {
      ...newEntry,
      supplier_name: '測試科技股份有限公司 (已更名)',
      remark: '這是測試備註'
    };
    const updateRes = await axios.put(`${BASE_URL}/${testId}`, updateData);
    console.log('成功:', updateRes.data.success);

    // 6. 測試新 API：查詢所有資料明細 (/all)
    console.log('\n[測試 6] 查詢所有資料明細 (/all)...');
    // 先建立屬性對照表
    const attrMap = {};
    attrRes.data.data.forEach(a => attrMap[a.attr_id] = a.attr_name);

    const listRes = await axios.get(`${BASE_URL}/all`);
    if (listRes.data.success) {
      const list = listRes.data.data;
      console.log(`>>> 資料庫明細總覽 (共 ${list.length} 筆) <<<`);
      
      list.forEach((item, index) => {
        const attrs = item.attr_ids ? item.attr_ids.map(id => attrMap[id] || id).join(', ') : '無';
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
    }

    // // 7. 測試 DELETE /:id (刪除測試資料)
    // console.log('\n[測試 7] 刪除測試資料...');
    // const deleteRes = await axios.delete(`${BASE_URL}/${testId}`);
    // console.log('成功:', deleteRes.data.success);
    // console.log('訊息:', deleteRes.data.message);

    // console.log('\n--- 所有測試與列表完成 ---');

  } catch (error) {
    console.error('\n!!! 測試失敗 !!!');
    if (error.response) {
      console.error('狀態碼:', error.response.status);
      console.error('錯誤訊息:', error.response.data);
    } else {
      console.error('錯誤:', error.message);
    }
  }
}

runTests();


