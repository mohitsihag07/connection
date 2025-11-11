var express = require('express');
var router = express.Router();
const authController = require("../Controller/Admin/authController")
const userController = require("../Controller/Admin/userController")

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.post('/signUp', authController.signUp)
router.post('/login', authController.login)


router.post('/createUser', userController.createUser)
router.post('/deleteUser', userController.deleteUser)
router.get('/viewOneUser/:id', userController.viewOneUser)
router.get('/viewAllUser', userController.viewAllUser)
router.get('/dashboardStats', userController.dashboardStats);

module.exports = router;
