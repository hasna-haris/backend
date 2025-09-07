import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser";
import userRouter from "./routers/userRouter.js";
import jwt from "jsonwebtoken";

 
const app = express();


// this is a body parser(middleware)
app.use(bodyParser.json())

//own middleware
app.use(
    (req,res,next)=>{     // req , res are object and next is function

        //check if there have token
        const value = req.header("authorization")
            if ( value != null){
                  //remove the bearer and space
                   const token = value.replace("Bearer ","")

                   //decode
                   jwt.verify(
                            token,
                            "cbc-6503",
                            (err,decoded)=>{
                                if(decoded == null){
                                    res.status(403).json({
                                        message : "unauthorized"
                                    })
                                }else {
                                    req.user = decoded
                                    next()
                                }
                                console.log(decoded)
                              })
                             }
            else{
                 next()
                 }
    }
)



//connect the  mongoose into code
let connectionString ="mongodb+srv://admin:123@cluster0.1e3mgtf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(connectionString).then(()=>
{
    console.log("connected to datbase")
}
)
.catch(
    ()=>("Failed to connect to the db")
)





//get request
app.get("/",()=>{
    console.log ("this is the get request")
})

//post request
app.post("/",

    (req,res)=>{
        console.log(req.body)
        res.json(
            {
                message : "this is a post request"
            }
        )
        console.log("this is a post request")
    }
)
// we declare the name as a student and if there are any request about student it will go to student router
//app.use("/students",studentRouter)


app.use ("/users",userRouter)




//connect the server

function started(){
    console.log("server started")
}
app.listen(5000,started)

//app.listen(5000 , ()=>{
  //  console.log("server started")
//})
