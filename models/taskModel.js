module.exports=(Sequelize,sequelize,DataTypes) =>
{
    return sequelize.define(
        "taskTable",
        {
            ...require('./core')(Sequelize,DataTypes),
            title:
            {
                type:DataTypes.TEXT("long"),
                allowNull:true
            }
        },
        {
            tableName:"taskTable"
        }
    )
}