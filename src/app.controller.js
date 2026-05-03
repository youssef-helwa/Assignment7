import express from "express"
import { databaseconnection , databasesync } from "./database/connection.js"
import UserRouter from './module/users/users.controller.js'
import postRouter from './module/posts/post.controller.js'
import CommentsRouter from './module/comments/comment.controller.js'


export const bootstrab = () =>{

    const app = express()
    
    databaseconnection()
    databasesync()
    
    app.use(express.json())
    app.use(UserRouter)
    app.use(postRouter)
    app.use(CommentsRouter)
    
    app.get('/' , (req ,res) =>{
    console.log("check the server")
    })
    

    const port = 3000
    app.listen(port , ()=>{
        console.log(`the server is running on port ${port}`)
    })
}