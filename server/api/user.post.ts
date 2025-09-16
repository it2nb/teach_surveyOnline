import { reactive } from "vue";
import { sequelize } from "./connection";
import { User } from "./models/User";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const respond = reactive<{
        data: User | null,
        status: boolean
    }>({
        data: null,
        status: false
    });

    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        if(body.fn=='insert') {
            if(body.user.userPassword){
                body.user.userPassword = sequelize.fn('md5', body.user.userPassword)
            }
            respond.data = await User.create(body.user, {
                fields: Object.keys(body.user),
                raw: true
            });
            if (respond.data != null) {
                respond.status = true;
            }
        }
        
        return respond;
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        return respond;
    }
});