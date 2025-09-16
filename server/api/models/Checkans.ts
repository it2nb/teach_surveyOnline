import { sequelize } from "../connection";
import { DataTypes, Model } from "sequelize";

class Checkans extends Model {
    declare checkansID: number;
    declare questionID: number;
    declare checkchoiceID: number;
}

Checkans.init(
    {
        checkansID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        questionID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        checkchoiceID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        }
    }, {
        tableName: 'checkans',
        createdAt: false,
        updatedAt: false,
        deletedAt: false,
        sequelize,
    }
)