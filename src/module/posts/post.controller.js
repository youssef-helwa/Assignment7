import {Router} from "express"
import { postmodel } from "../../model/post.model.js"
import { usermodel } from "../../model/users.model.js"
import { commentmodel } from "../../model/comments.model.js" 


const router = Router() 

router.get("/posts" , async(req , res) =>{
    let allPosts = await postmodel.findAll({
        include : [{
            model : usermodel
        }]
    })
    res.json({message  : "get all posts" ,
        body : allPosts
    })
})

router.post('/add-post' , async(req ,res) =>{
    let {title , content , userId} = req.body
    console.log(req.body)


    let addUser = await postmodel.create({title , content , userId})
    .then((addUser) => {
        if(addUser){
            return res.json("post created successfully")
        }
    }).catch((error) =>{
        console.log(error)
        res.json({
            message : "we can not added this post"
        })
    })
    
})
router.delete('/delete/:id' ,async (req , res ) =>{

    let {id} = req.params
    let {userId} = req.body
    let deleteUser  = await postmodel.findByPk(id)

    if(!deleteUser){
        return res.json({message :"post not found" })
    }

    if(deleteUser.userId != userId){
        return res.json({message : "you are not authorized to delete this post"})
}

if(deleteUser){
    await deleteUser.destroy()
    res.json({
        message : "post deleted"
        })
} 


})

router.get('/post-deteils/:id' ,async (req ,res) =>{
    let {id} = req.params

    let posts = await postmodel.findByPk(id , {include : [
        {model : usermodel,
            attributes : ['id' ,'name']
        },
        {model : commentmodel ,
            attributes : ['id' , 'content']
        }
    ]})

    if(posts){
        return res.json({posts})
    }

    res.json({message : "we can not find the post"})

})

router.get('/allposts' ,async(req , res) =>{

    let posts = await postmodel.findAll({include : {model : commentmodel}})

    let newpost = posts.map(el => {
        return {
            id: el.id,
            title: el.title,
            content : el.content,
            commentsCount: el.comments.length
        }
    })
    res.json({newpost})
})




export default router