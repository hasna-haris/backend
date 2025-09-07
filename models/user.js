import mongoose from 'mongoose';

const userscheme =new mongoose.Schema({
    firstName : {
        type : String,
        required : true //must have to enter
    },
    lastName : {
         type : String,
        required : true
    },
    email : {
         type : String,
        required : true,
        unique : true 
    },
    password : {
         type : String,
        required : true
    },
    phone : {
         type : String,
         default : "Not Given"
    },
    isBlock : {
         type : Boolean,
         default : false,

    },
    role : {
        type : String,//admin or  customer
        default : "user",
    },
    isEmailVerified : {
        type : Boolean,
        default : false,
    },
    image : {
        type : String,
        
    }
})

const User= mongoose.model("user",userscheme) //first is collection and name 

export default User;