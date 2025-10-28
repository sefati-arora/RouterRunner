module.exports=(Sequelize,sequelize,DataTypes) =>
{
    return sequelize.define(
        "routerTable",
        {
            ...require('./core')(Sequelize,DataTypes),
            userId:
            {
                type:Sequelize.UUID,
                allowNull:true,
                reference:
                {
                    model:"userTable",
                    key:"id"
                },
                 onUpdate: "CASCADE",
                onDelete: "CASCADE",
            },
            orderKey:
            {
                type:DataTypes.INTEGER,
                allowNull:true,
                defaultValue: 0
            },
            title:
            {
                type:DataTypes.STRING(225),
                allowNull:true
            },
            Description:
            {
                type:DataTypes.TEXT("long"),
                allowNull:true
            }
        },
        {
            tableName:"routerTable"
        }
    )
}