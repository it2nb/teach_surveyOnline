import { sequelize } from "../connection";
import { DataTypes, Model } from "sequelize";

class Checkchoice extends Model {
    declare checkchoiceID: number;
    declare checkchoiceNum: number;
    declare checkchoiceTitle: string;
    declare questionID: number;
}

Checkchoice.init(
    {
        checkchoiceID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        checkchoiceNum: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        checkchoiceTitle: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        questionID: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'checkchoice',
        createdAt: false,
        updatedAt: false,
        deletedAt: false,
        sequelize,
    }
)