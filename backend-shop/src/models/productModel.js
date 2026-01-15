const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
    {
        name:{type:String,required:true,unique:true},
        type:{type:String, requirerd:true},
        price:{type:Number,required:true},
        countStock:{type:Number,required:true},
        description:{type:String,required:true},
        selled:{type:Number,default:0},
        image:{type:String,required:true},
        image_public_id :{type:String},
        image_list:{type:[String],default:[]}

    },
    {
        timeseries:true
    }
)

const productModel = mongoose.model("Product", productSchema)
module.exports  = productModel