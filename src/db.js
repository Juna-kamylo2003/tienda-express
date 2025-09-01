import dotenv from 'dotenv';
dotenv.config();
import {Sequelize} from 'sequelize';
export const sequelize  = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS || '',
    {
        host:process.env.DB_HOST || 'localhost',
        port:process.env.DB_PORT ? parseInt(process.env.DB_PORT):3306,
        dialect:'mysql',
        logging:true,
        define:{
            underscored:true,
            timestamps:true
        }
    }

);

export async function testConnection() {
    try{
        await sequelize.authenticate();
        console.log('Esta melo caramelo');
    }catch(errorr){
        console.log('NO VIEJO: ',errorr);
        throw errorr;
    }
    
}