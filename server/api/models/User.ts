import { sequelize } from "../connection";
import { DataTypes, Model } from "sequelize";

class User extends Model {
    declare userID: number;
    declare userName: string;
    declare userPassword: string;
    declare userFullname: string;
}

User.init(
    {
        userID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        userName: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        userPassword: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        userFullname: {
            type: DataTypes.STRING(50),
            allowNull: false
        }
    }, {
        tableName: 'user',
        createdAt: false,
        updatedAt: false,
        deletedAt: false,
        sequelize,
    }
)

export { User };