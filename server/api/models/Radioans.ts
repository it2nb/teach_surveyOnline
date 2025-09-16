import { sequelize } from "../connection";
import { DataTypes, Model } from "sequelize";

class Radioans extends Model {
    declare radioansID: number;
    declare questionID: number;
    declare radiochoiceID: number;
}

Radioans.init(
    {
        radioansID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        questionID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        radiochoiceID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        }
    }, {
        tableName: 'radioans',
        createdAt: false,
        updatedAt: false,
        deletedAt: false,
        sequelize,
    }
)