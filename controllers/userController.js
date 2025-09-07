import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";



export function createUser(req,res){

    //authorization

    // if (req.user==null){
    //     res.status(403).json({
    //         message : "please login to create a user"
    //     })
    //     return
    // }
    // if (req.user.role != "admin"){
    //     res.status (403).json({
    //        message : " You are not authorize to create a user" 
    //     })
    //     return
    // }



//   console.log (req.user)


//hashing
    const passwordHash = bcrypt.hashSync(req.body.password,10)//10 times we can hash. 10 is salting round

    const userData = {
        firstName : req.body.firstName,
        lastName : req.body.lastName,
        email  : req.body.email,
        password : passwordHash,
    }


    const user =  new User (userData)

    user.save().then(
        ()=>{
        res.json({
            message : "user created successfully"
        })
    }
    ).catch(
    ()=>{
        res.json({
            message : "Failed to create user "
        })
    }
)}

export function loginUser(req,res){
    const email = req.body.email
    const password = req.body.password

    //check the user like this in the system
    User.findOne(
    {
        email : req.body.email
    }
).then(
    (user)=>{
        if (user==null){
            res.status(404).json({
                message : ("user not found")
            })
        }else{
            const isPasswordisCorrect = bcrypt.compareSync(password,user.password)// 1st is which is user sent password, 
                                                            //2nd is hashing which is on the database
             if (isPasswordisCorrect) {

                //text
                const token = jwt.sign(
                    {
                    email : user.email,
                    firstName : user.firstName,
                    lastName : user.lastName,
                    role : user.role,
                    isBlock : user.isBlock,
                    isEmailVerified : user.isEmailVerified,
                    image : user.image
                   },

               //key 
               "cbc-6503"


            )

                res.json({
                    token : token,
                    message : "LOGIN SUCCESSFULLY"
                })
             }  else
                res.status(403).json({
                    message : "incorrect password"
                })                                          
        }
     }
 )
}