const express=require("express");
const apiController=require("../controller/userController");
const adminController=require("../controller/adminController");
const{authentication}=require('../middleware/authentication');
const Router= express.Router();

Router.post('/ sidIdGenerateTwilio',apiController.sidIdGenerateTwilio);
Router.post('/logIn',apiController.logIn),
Router.post('/profileCreated',apiController.profileCreated),
Router.post('/editProfile',authentication,apiController.editProfile),
Router.post('/notification',authentication,apiController.notification),
Router.get('/getNotification',authentication,apiController.getNotification),
Router.post('/clearnotification',authentication,apiController.clearnotification),
Router.post('/contactUs',apiController.contactUs),
Router.post('/deleteAccount',authentication,apiController.deleteAccount),
Router.post('/faq',adminController.faq),
Router.get('/getfaq',authentication,apiController.getfaq),
Router.post('/router',authentication,apiController.router),
Router.post('/task',authentication,adminController.task),
Router.post('/editfaq',authentication,adminController.editfaq),
Router.post('/clearfaq',authentication,adminController.clearfaq),
Router.post('/editTask',authentication,adminController.editTask),
Router.post('/clearTask',authentication,adminController.clearTask),
Router.post('/report',authentication,apiController.report)
module.exports=Router;
