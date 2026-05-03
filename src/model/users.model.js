import { sequelize } from "../database/connection.js";
import { DataTypes } from "sequelize";



export const usermodel = sequelize.define('user' , {
    name : {
        type : DataTypes.STRING,
        require : true,
        allowNull : false
        },
    email : {
        type : DataTypes.STRING,
        require : true , 
        unique :true,
        allowNull :false,
        validate : {
            isEmail :true
        }

        },

    password  : {
        type : DataTypes.STRING,
        require : true,
        validate : {
            chechpasswordlength(value) {
                if(value.length <= 6){
                    throw new Error("password must be greater than 6");
                    
                }
            }
        }
        },
    role : {
        type : DataTypes.ENUM('user' , 'admin'),
        defaultValue : 'user' , 
        allowNull : false
    },},

    { hooks : {
        beforeCreate : (user) =>{
            if (user.length <= 2){
                throw new Error ('the name must be more than two characters')
            }
        }
    }
}
)


