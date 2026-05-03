import { Sequelize } from "sequelize";







export const sequelize = new Sequelize('test', 'root', '', {
  host: 'localhost',
  dialect: "mysql"
});



export const databaseconnection = async() =>{
  try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}




export const databasesync = async() => {
  try {
    const {usermodel} = await import('../model/users.model.js')
    const {postmodel} = await import('../model/post.model.js')
    const {commentmodel} = await import('../model/comments.model.js')
    await import('../model/associations.js')

    await sequelize.sync()
    
  } catch (error) {
    console.log(error)
  }
}