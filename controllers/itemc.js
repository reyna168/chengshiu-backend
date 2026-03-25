const cmd = require('../modules/item'); // 匯入剛寫好的 Model

exports.getitem = async (req, res) => {
  try {
    // 這裡就是「取用」的地方！
    const data = await cmd.getorder(); 
    
    // 拿到資料後，回傳 JSON 給 React 前台
    res.status(200).json({
      success: true,
      data: data//name
    });
  } catch (error) {
    res.status(500).json({ message: "伺服器錯誤", error: error.message });
  }
};

exports.getorder2 = async (req, res) => {
  try {
    // 必須把 req.query (前端傳來的搜尋條件) 傳進去
    const data = await cmd.getsearch(req.query); 
    
    res.status(200).json({ success: true, data: data });
  } catch (error) {
    console.error(error); // 沒加這行你永遠不知道後端死在哪
    res.status(500).json({ success: false, error: error.message });
  }
};