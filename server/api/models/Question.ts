import { sequelize } from "../connection";
import { DataTypes, Model } from "sequelize";

class Question extends Model {
    declare questionID: number;
    declare questionNum: number;
    declare questionType: string;
    declare questionTitle: string;
    declare sectionID: number;
}

Question.init(
    {
        questionID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        questionNum: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        questionType: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        questionTitle: {
            type: DataTypes.STRING,
            allowNull: false
        },
        sectionID: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'question',
        createdAt: false,
        updatedAt: false,
        deletedAt: false,
        sequelize,
    }
)