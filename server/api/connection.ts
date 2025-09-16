import { Sequelize } from 'sequelize';

const dbname = 'surveydb';
const dbuser = 'root';
const dbpass = '12345678';

const sequelize = new Sequelize(dbname, dbuser, dbpass, {
  host: 'localhost',
  dialect: 'mariadb'  /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
});

export { sequelize };

// export default defineEventHandler(async (event) => {
//     try {
//         await sequelize.authenticate();
//         console.log('Connection has been established successfully.');
//     } catch (error) {
//         console.error('Unable to connect to the database:', error);
//     }
// });