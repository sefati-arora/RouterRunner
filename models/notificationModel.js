module.exports=(Sequelize,sequelize,DataTypes) =>
{
    return sequelize.define(
        "notificationtable",
        {
            ...require('./core')(Sequelize,DataTypes),
            senderId:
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
            receiverId:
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
            title:
            {
                type:DataTypes.STRING(255),
                allowNull:true
            },
            message:
            {
                type:DataTypes.STRING(255),
                allowNull:true
            },
            isRead:
            {
                type:DataTypes.INTEGER,
                allowNull:true,
                defaultValue:0   //0 for unread 1 for read
            },
            isnotification:
            {
                type:DataTypes.INTEGER,
                allowNull:true,
                defaultValue:0   //0 for notification on and 1 for ON
            }
        },
        {
            tableName:"notificationtable"
        }
    )
}