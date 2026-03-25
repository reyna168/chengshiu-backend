const jsonwebtoken = require("jsonwebtoken");
const jwtSecretKey = process.env.JWT_SECRET;

const authenticate = (req, res, next) => {
  const token = req.cookies.jwtAccess;
  // console.log("token:", token);
  // console.log("1");
  if (token) {
    // console.log("2");
    jsonwebtoken.verify(token, jwtSecretKey, (err, user) => {
      if (err) {
        return res
          .status(403)
          .json({ success: false, message: "通行碼錯誤，請重新登入" });
      } else {
        // console.log("3");
        req.user = user;
        next();
      }
    });
  } else {
    // console.log("4");
    return res
      .status(403)
      .json({ success: false, message: "Forbidden,no token" });
  }
};

module.exports = authenticate;
