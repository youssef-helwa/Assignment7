import { Router } from "express"
import { commentmodel } from "../../model/comments.model.js"
import { postmodel } from "../../model/post.model.js"
import { usermodel } from "../../model/users.model.js"
import { Model } from "sequelize"

const router = Router()


router.get("/comments" , async(req , res) =>{
    let comments = await commentmodel.findAll({include : [
        {model  : usermodel},
        {model : postmodel}
    ]})
    res.json({
        message : "all comments",
        comments
    })
})


router.post('/add-comm' , async (req ,res) =>{

    let comments = req.body

    let newcomments = await commentmodel.bulkCreate(comments).then((newcomments) =>{
        res.json({message : "comments created" , comments})

    }).catch((error) =>{

     if(error.name === "SequelizeForeignKeyConstraintError"){
      return res.json({message : "their is no id like that in post or user"})  
     }

    })

})

router.put('/update/:id' , async(req , res) =>{
    let {id} = req.params
    let {userId} = req.body

    let updateCont = await commentmodel.findByPk(id)

    if(!updateCont){
        return res.json({
            message : "comment not found"
        })
    }
    if(updateCont.userId != userId) {
        res.json({
            message : "you are not authorized to update this comment"
        })
    }

    await updateCont.update()
    res.json({
        message : "comment update"
    })
})

router.post('/create-find' , async(req , res) =>{
    let {content , userId , postId} = req.body

    let [comment , create] = await commentmodel.findOrCreate({where  :{content , userId , postId} , defaults : {content , userId , postId}})
    if(create){
        return res.json({message  : "create it" , comment})
    
    }
    else {

        res.json({
        message : "we find the post" ,
        data : comment
        })
    }

})

router.get('/get/:content' ,async (req , res ) =>{

    let {content , userId , postId} = req.params

    let find = await commentmodel.findAndCountAll({where : {content}})

    if(find.count > 0) {
        return res.json({
            message : "we find this ",
            find
        })
    }
        res.json({
            message : "their is no content like that"
        })
})


router.get('/get-by-comm/:postId' , async(req , res) =>{
    let {postId} = req.params

    let comments = await commentmodel.findAll({where : {postId} ,order : [['createdAt' , 'DESC']] , limit  : 3})
    res.json({ comments})
})


router.get('/get-by-id/:id' ,async (req , res) =>{

    let {id} = req.params
    let comments = await commentmodel.findByPk(id , 
        {include : 
            [{model : usermodel},
            {model : postmodel}]
        })
        if(comments){
            return res.json({ message : "every thing in details now" , comments})
        }
        res.json("their is no comments")
})

export default router


