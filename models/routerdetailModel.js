module.exports=(Sequelize,sequelize,DataTypes) =>
{
    return sequelize.define(
        "Routerdetail",
        {
            ...require('./core')(Sequelize,DataTypes),
            userId:
            {
                type:Sequelize.UUID,
                allowNull:true,
                references:
                {
                    model:"userTable",
                    key:"id"
                },
                 onUpdate: "CASCADE",
                onDelete: "CASCADE",
            },
            longitude:
            {
               type:DataTypes.STRING(255),
               allowNull:true
            },
            latitude:
            {
                type:DataTypes.STRING(255),
                allowNull:true
            },
            assigntask:
            {
                type:Sequelize.UUID,
                allowNull:true,
                references:
                {
                    model:"taskTable",
                    key:"id"
                },
                onDelete: "CASCADE",
                onUpdate: "CASCADE"
            },
            Amount:
            {
                type:DataTypes.INTEGER,
                allowNull:true
            },
            currentAmount:
            {
                type:DataTypes.INTEGER,
                allowNull:true
            },
            summary:
            {
                type:DataTypes.TEXT("long"),
                allowNull:true
            }
        },
        {
            tableName:"Routerdetail"
        }
    )
}