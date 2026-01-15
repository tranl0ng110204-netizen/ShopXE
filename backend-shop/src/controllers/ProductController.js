const ProductService = require("../services/ProductService")
const createProduct = async(req,res) =>{
    try{
        console.log('=== CREATE PRODUCT START ===')
        console.log('req.body',req.body)
        console.log('req.file',req.file)

        const {name,type,price,countStock,description} = req.body
        if(!name || !type || !price || !countStock|| !description){
            return res.status(400).json({
                status:'err',
                message:"thieu thong tin"
            })
        }  

        if(!req.file){
            return res.status(400).json({
                status:'err',
                message:"Vui long upload anh"
            })
        }
        
        const imageUrl = req.file.path
        const publicId = req.file.filename

        const create_result = await ProductService.createProduct(req.body,imageUrl,publicId)
        return res.status(200).json({
            status:'Ok',
            data: create_result,
        })
       
    }
    catch(e){
        return res.status(404).json({
            message:'có lỗi ở controller'
        })

    }
}


const updateProduct = async(req,res) =>{
    try{
        const productID = req.params.id
        const data = req.body
        
        const imageUrls = req.files?.map(file => file.path) || []

        const updateData = {
            ...data,
         
        }
        
        if (imageUrls.length > 0) {
            updateData.image_list = imageUrls
        }

        if (!productID){
            res.status(400).json({
                message:"product id is requied",
                status:'err'
            })
        }
        const update_result = await ProductService.updateProduct(productID,updateData)
        res.status(200).json({
            data:update_result
        })
        
    }
    catch(e){
        res.status(400).json({
            message:e
        }
        )
    }
}

const getDetailProduct = async(req,res) =>{
    try{
        const productID = req.params.id
        if(!productID){
            res.status(400).json({
                message:'the product id is required'
            })
        }
        const getDetail_result = await ProductService.getDetailProduct(productID)
        if(getDetail_result)
        res.status(200).json({
            message:"lay thong tin san pham thanh cong",
            data:getDetail_result
        })


    }
    catch(e){
        res.status(400).json({
            message:e
        })
    }
}

const deleteProduct = async(req,res) =>{
    try{
        const productID = req.params.id
        if(!productID){
            res.status(400).json({
                message:"the product id is required"
            })
        }
        const delete_product_result = await ProductService.deleteProduct(productID)
        if(delete_product_result){
            res.status(200).json({
                message:"success"
            })
        }
    }
    catch(e){
        res.status(400).json({
            message:e
        })
    }
}

const deleteMany = async(req,res) =>{
    try{
        const {ids} = req.body
        if(!ids){
            res.status(400).json({
                message:"the product IDs is required"
            })
        }
        const delete_many_result = await ProductService.deleteMany(ids)
        if(delete_many_result){
            res.status(200).json({
                message:"success"
            })
        }
    }
    catch(e){
        res.status(400).json({
            message:e
        })
    }
}


const getAllProduct = async(req,res)=>{
    try{
        const {limit,page,filter} = req.query
        const getAll = await ProductService.getAllProduct(Number(limit),Number(page),filter)
        if(getAll){
            return res.status(200).json({
                message:"sucess",
                data:getAll
            })
        }
        else{
            return res.status(400).json({
                message:"co loi trong getallProduct"
            })
        }
    }
    catch(e){
        res.status(400).json({
            message:"loi o product controller",
            data:e
        })
        console.log('err',e)
    }
}



const getProductType= async(req,res)=>{
    try{
        const getProductType = await ProductService.getProductType()
        if(getProductType){
            return res.status(200).json({
                message:"sucess",
                data:getProductType
            })
        }
        else{
            return res.status(400).json({
                message:"co loi trong getallProduct"
            })
        }
    }
    catch(e){
        res.status(400).json({
            message:"loi o product controller"
        })
 
    }
}


module.exports = {
    createProduct,
    updateProduct,
    getDetailProduct,
    deleteProduct,
    deleteMany,
    getAllProduct,
    getProductType

}

