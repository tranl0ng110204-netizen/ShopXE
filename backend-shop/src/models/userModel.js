const mongoose = require("mongoose")
const userSchema = new mongoose.Schema(
    {
    name:{type:String},
    email:{type:String,required:true, unique:true},
    password:{type:String,required:true},
    isAdmin:{type:Boolean,default:false},
    address:{type:String},
    phone:{type:Number},
    avatar:{type:String},
    access_token:{type:String,default:null},
    refresh_token:{type:String,default:null},
    },
    {
        timeseries:true
    }
)

const userModel = mongoose.model("User",userSchema)

module.exports = userModel