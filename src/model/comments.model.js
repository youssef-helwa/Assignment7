import { DataTypes } from "sequelize";
import { sequelize } from "../database/connection.js";







export const commentmodel = sequelize.define('comment' , {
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
    postId : {
            type : DataTypes.INTEGER,
            allowNull : false,
            require : true
        },
})