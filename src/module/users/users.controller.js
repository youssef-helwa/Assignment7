import {Router} from 'express'
import { usermodel } from '../../model/users.model.js'

const router = Router()


router.get('/users' ,  async (req , res) => {

    let getusers = await usermodel.findAll({})
    if(getusers.length == 0){
        return res.json({
            message : 'their is no users found'
        })
    }
    res.json({ message : 'all users', getusers})
    
})


router.post ('/add-user' , async (req , res) =>{

    let {name , email , password , role} = req.body

    let existeduser = await usermodel.findOne({where : {email}})    
    if(existeduser){
        return res.json({message : "email is exist"})
    }

    if(password.length <= 6){
        return res.json({message : "password must be more than 6 characters"})
    }

    let adduser = await usermodel.create({name , email , password  ,role}).then((adduser) =>{ 

        if(adduser){
        return res.json({message : 'user added successfully' , adduser})
        } 
            res.json({message : 'user cannot created'})
    }).catch((error) => {
        if(error.name === "SequelizeValidationError"){
            return res.json({
                message  : "email is written in wrong way"
            })
        }
        res.json({
            message : error
        })
    }) 
    }
)

router.put("/user/:id" , async (req ,res )=>{

    let {id} = req.params
    let {name ,email , role} = req.body
    let users = await usermodel.findOne({where : {id}})
    if (!users){
        res.json({
            message : "their is no user"
        })
    }

    let updateUser = await usermodel.update({name ,email , role} , {where : {id}})
    .then((updateUser) =>{
        if(updateUser[0] > 0){
            return res.json({message : " user updated " ,updateUser})
        }
        
    })
    .catch((error) =>{
        if(error.name === "SequelizeValidationError"){
            return res.json({
                message : "email is written in wrong way"
            })
        }
        res.json({
            message : error
        })
    })


})


router.get("/users/:email" ,async ( req , res )=>{
    let {email} = req.params
    let getUser = await usermodel.findOne({where : { email}})
    if(getUser) {
        return res.json({getUser})
    }
    res.json({
        message : "their is no email match"
    })
})

router.get("/user/:id" ,async ( req , res )=>{
    let {id} = req.params
    let getUser = await usermodel.findByPk(id)

    if(getUser) {
        return res.json({getUser})
    }
    res.json({
        message : "their is no id match"
    })
})


router.delete("/del-user/:id" , async(req ,res )=>{

    let {id} = req.params
    let deleteUser = await usermodel.destroy({where : {id}})

    res.json({
        message : "deleted user "
    })
})





export default router