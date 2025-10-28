const Sequelize= require("sequelize");
const sequelize= require('../config/connectdb').sequelize;

module.exports={
    userModel:require('./userModel')(Sequelize,sequelize,Sequelize.DataTypes),
    notificationModel:require('./notificationModel')(Sequelize,sequelize,Sequelize.DataTypes),
    contactUsModel:require('./contactUsModel')(Sequelize,sequelize,Sequelize.DataTypes),
    routeModel:require('./routeModel')(Sequelize,sequelize,Sequelize.DataTypes),
    faqModel:require('./faqModel')(Sequelize,sequelize,Sequelize.DataTypes),
    taskModel:require('./taskModel')(Sequelize,sequelize,Sequelize.DataTypes),
    routerdetailModel:require('./routerdetailModel')(Sequelize,sequelize,Sequelize.DataTypes)
}