import { DataTypes } from "sequelize";
import { sequelize } from "../database/connection.js";





export const postmodel = sequelize.define('post' , {
    title : {
        type : DataTypes.STRING,
        allowNull :false
        
    },
    content : {
        type : DataTypes.TEXT,
        require : true,
        allowNull :false
    },
    userId : {
        type : DataTypes.INTEGER,
        allowNull : false,
        require : true
    },
})