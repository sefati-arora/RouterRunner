module.exports=(Sequelize,sequelize,DataTypes) =>
{
    return sequelize.define(
        "contactTable",
        {
            ...require('./core')(Sequelize,DataTypes),
            email:
            {
                type:DataTypes.STRING(255),
                allowNull:true,
            },
            phoneNumber:
            {
                type:DataTypes.STRING(255),
                allowNull:true
            },
            message:
            {
                type:DataTypes.TEXT('long'),
                allowNull:true
            }
        },
        {
            tableName:"contactTable"
        }
    )
}