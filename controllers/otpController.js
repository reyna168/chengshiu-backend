const randomstring = require("randomstring");
const sendEmail = require("../utils/sendEmails");
const db = require("../modules/connect-db");
const { encrypt, decrypt } = require("../utils/pwd-security");

// Generate OTP
function generateOTP() {
  return randomstring.generate({
    length: 6,
    charset: "numeric",
  });
}

// Send OTP to the provided email
exports.sendOTP = async (req, res, next) => {
  try {
    const { account, email } = req.body;

    // 檢查用戶是否存在且未被標記為刪除
    const checkUserSql = `SELECT * FROM user WHERE BINARY account = ? AND isDelete = ?`;
    const [userResult] = await db.query(checkUserSql, [account, 0]);

    if (userResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "驗証碼取得失敗，請確認帳號是否已經註冊",
      });
    }

    const otp = generateOTP(); // Generate a 6-digit OTP
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    const sql = `UPDATE user SET otp = ?, otp_expire = ? WHERE account = ?`;

    const [result] = await db.query(sql, [otp, otpExpiry, account]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User not found or update failed" });
    }

    // Send OTP via email
    await sendEmail({
      to: email,
      subject: "科淨科技-忘記密碼驗證信'",
      message: `<p>驗證碼: <strong>${otp}</strong></p>`,
    });

    res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

// Verify OTP provided by the user
exports.verifyOTP = async (req, res, next) => {
  try {
    const { account, otpCode, newPassword } = req.body;
    // console.log("account:", account);
    // console.log("otp:", otpCode);
    // console.log("newPassword:", newPassword);
    const [rows] = await db.execute(
      "SELECT otp, otp_expire FROM user WHERE account = ? AND isDelete=?",
      [account, 0]
    );
    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const storedOtp = rows[0].otp;
    const otpExpire = new Date(rows[0].otp_expire);

    // 驗證OTP和OTP的有效性
    if (otpCode !== storedOtp) {
      return res
        .status(400)
        .json({ success: false, message: "不是有效的驗證碼" });
    }

    if (otpExpire < new Date()) {
      return res.status(400).json({ success: false, message: "驗證碼已過期" });
    }

    // 對新密碼進行加密
    const hashedPassword = encrypt(newPassword);

    // 更新用戶密碼
    await db.execute(
      "UPDATE user SET password = ?, otp = NULL, otp_expire = NULL WHERE account = ?",
      [hashedPassword, account]
    );

    res.json({ success: true, message: "新密碼設置成功" });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

exports.sendInvite = async (req, res, next) => {
  try {
    const { firstName, lastName, email } = req.body;
    // console.log("req.body:", req.body);
    // console.log("firstName:", firstName);
    // console.log("lastName:", lastName);
    // console.log("email:", email);
    const userName = firstName + " " + lastName;

    await sendEmail({
      to: email,
      subject: "科淨監控系統-邀請使用",
      message: `
      <h3>歡迎使用科淨監控系統</h3>
    <p>親愛的${userName}，您好！</p>
    <br />
    <p>我們很高興地通知您，我們科淨監控系統已上線。</p>
    <br />
    <p>由於該網站僅限內部使用，請勿對外分享此連結：</p>
    <p>內部測試網站網址：<a href="http://localhost:3055/" target="_blank">科淨監控系統</a></p>
    <br />
    <p>祝好，</p>
    <br />
    <p>CarbonClean</p>`,
    });

    res
      .status(200)
      .json({ success: true, message: "Invitation card sent successfully" });
  } catch (error) {
    console.error("Error sending Invitation card:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
