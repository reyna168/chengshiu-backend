const express = require('express');
const router = express.Router();
const Controller = require('../controllers/itemc');

// 當 React 呼叫 GET /api/users 時，執行 userController.getUsers
router.get('/getData', Controller.getorder2);



module.exports = router;