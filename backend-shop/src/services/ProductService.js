const Product = require("../models/productModel")


const createProduct = (newProduct,imageUrl,publicId)=>{
    return new Promise(async(resolve,reject)=>{
        const {name,type,price,countStock,description} = newProduct
        try{
            const checkProduct = await Product.findOne({
                            name:name
                        })

            if (checkProduct !== null){
                            resolve({
                                status:"err",
                                message:"san pham da ton tai"
                            })
                        }

            const create_new_Product = await Product.create({
                name,
                type,
                price,
                countStock,
                description,
                selled:0 ,
                image:imageUrl,
                image_public_id:publicId
            })

        
            if(create_new_Product){
                return resolve({
                    status :"Ok",
                    message:'success',
                    data:create_new_Product
                  })
            }
           
          
        }
        catch(e){
            reject(e)
        }
    })
}

const updateProduct = (productID,data)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const checkProduct = await Product.findById(productID)

            let newImageList = checkProduct.image_list
            
            if (data.image_list) {
                newImageList = [...checkProduct.image_list, ...data.image_list]
            }
            if (checkProduct === null){
                resolve({
                    message:"the product id is required"
                })
            }
            const newImages = data.image_list || []
            const updateData = {
                ...data,
                image_list:newImageList
            }
            const update_product = await Product.findByIdAndUpdate(productID,updateData,{new:true})

            resolve({
                message:"cap nhat tong tin san pham thanh cong",
                data:update_product
            })


        }
        catch(e){
            reject(e)
        }
        
    })
}

const getDetailProduct = (productID) =>{
    return new Promise(async(resolve,reject)=>{
        try{
            const checkProduct = await Product.findOne({
                _id:productID
            })
            if(checkProduct === null){
                return resolve({
                    message:"the product id is required"
                })
            }
            const get_detail_product = await Product.findById(productID)
            if ( get_detail_product){
                resolve({
                    data:get_detail_product
                })
            }
        }
        catch(e){
            reject(e)
        }
    })
}

const deleteProduct = (productID) =>{
    return new Promise(async(resolve,reject)=>{
        try{
            const checkProduct = await Product.findOne({
                _id:productID
            })
            if(checkProduct === null){
                resolve({
                    status:"err",
                    message:'the product id is require'
                })
            }
            const delete_product =  await Product.findByIdAndDelete(productID)
            if(delete_product){
                resolve({
                    message:'xoa san pham thanh cong',
                    data:delete_product
                })
            }
        }
        catch(e){
            reject(e)
        }
    })
}


const deleteMany = (ids) =>{
    return new Promise(async(resolve,reject)=>{
        try{
            const delete_many_result = await Product.deleteMany({_id:{$in:ids}})
            if(delete_many_result){
                resolve({
                    message:'xoa san pham thanh cong',
                    data:delete_many_result
                })
            }
        }
        catch(e){
            reject(e)
        }
    })
}
const getAllProduct = (limit,page,filter) =>{
    const Page = Math.max(Number(page) )
    const Limit = Math.max(Number(limit) )
    const Skip = (Page? Page - 1:0) * Limit

    return new Promise(async(resolve,reject)=>{
        try{ 
            console.log(filter)
            const total_product = await Product.countDocuments()
            if(filter)
            {
                const label = filter[0]
                const get_all_product_filter = await Product.find({[label]:{'$regex':filter[1]}}).limit(Limit).skip(Skip)
                if(get_all_product_filter){
                return resolve({
                    message:"ok",
                    data:get_all_product_filter,
                    total:total_product,
                    currentPage:Number(page+1),
                    totalPage:Math.ceil(total_product/limit)
                    })
                }
                else{
                    return resolve({
                        message:"loi trong product service"
                    })
                }
            }
            const get_all_product = await Product.find().limit(Limit).skip(Skip)
            if(get_all_product){
                return resolve({
                    message:"ok",
                    data:get_all_product,
                    total:total_product,
                    currentPage:Number(page+1),
                    totalPage:Math.ceil(total_product/Limit)
                })
            }
            else{
                return resolve({
                    message:"co loi o getallProduct service"
                })
            }

        
    }
        catch(e){
            reject(e)
        }
    })
}


const getProductType = async() =>{
    return new Promise(async(resolve,reject)=>{
        try{
            const get_product_type_result = await Product.distinct('type')
            if(get_product_type_result){
                resolve({
                    message:'hien toan bo product type thanh cong',
                    data:get_product_type_result
                })
            }
        }
        catch(e){
            reject(e)
        }
    })
}

module.exports = {
    createProduct,updateProduct,getDetailProduct,deleteProduct,getAllProduct,deleteMany,getProductType
    }