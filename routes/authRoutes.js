const express=require('express');
const User = require('../models/User');
const bscryptjs=require('bcryptjs');
const { getLoggedin, LoginSuccess, Register, RegisterSuccess,getDashBoard } = require('../controllers/AuthController');
const { isAuthenticated } = require('../controllers/AuthController');
const { getLoggedOut } = require('../controllers/AuthController');
// ... other imports and routes ...
const cookieParser = require('cookie-parser');
const UserRoutes=express.Router();
UserRoutes.use(cookieParser());
UserRoutes.get('/',(req,res)=>{
    res.render('Landing');
})
UserRoutes.get('/logout', getLoggedOut);
UserRoutes.get('/UserDashBoard',isAuthenticated,getDashBoard);
UserRoutes.get('/Login',getLoggedin);
UserRoutes.post('/Login',LoginSuccess)
UserRoutes.get('/register',Register)
UserRoutes.post('/register',RegisterSuccess)
module.exports=UserRoutes