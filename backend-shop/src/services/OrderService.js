const Order = require('../models/orderModel')
const Product = require('../models/productModel')
const User = require('../models/userModel')
const EmailService = require("../services/EmailService")

const CreateOrder = (OrderData) =>{
    return new Promise(async(resolve,reject) =>{
    try{
        const {orderItems,
                shippingAddress,
                delivery,
                paymentMethod,
                itemsPrice,
                shippingPrice,
                totalPrice,
                user,
                email} = OrderData
        const userData = await User.findById(user)
        if(!userData || !userData?.email){
            return reject({
                status:"err",
                message:"Email khong ton tai "
            })
        }
        for(const item of orderItems){
            const product = await Product.findOneAndUpdate({
                _id:item.product,
                countStock: {$gte : item.amount}
                },
                {
                    $inc:{
                        countStock:-item.amount,
                        selled:+item.amount
                    }

                },
                {
                    new:true
                }
        
            )
            if(!product){
                return reject({
                    status:"err",
                    message:'san pham khong du so luong'
                })
            }
        }

        const newOrder = await Order.create({
                orderItems,
                shippingAddress,
                delivery,
                paymentMethod,
                itemsPrice,
                shippingPrice,
                totalPrice,
                user,
                email,
                paidAt:new Date()
        })

        await EmailService.sendEmailOrder(
            userData.email,
            orderItems
        )
        resolve({
            status:"Ok",
            message:'tao don hang thanh cong',
            data:newOrder
        })

        }
        catch(e){
            reject(e)
        }
    })
}


const GetOrderDetail  = (userID) =>{
    return new Promise(async(resolve,reject) =>{
        try{
            const checkUserID = await User.find({
                _id:userID
            })
            if(!checkUserID){
                return resolve({
                    message:"the user id is required"
                })
            } 

            const GetOrderDetail = await Order.find({
                user:userID
            })
            console.log("order Detail",GetOrderDetail)
            if(!GetOrderDetail){
                return resolve({
                    message:"loi o order service"
                })
            }
            return resolve({
                message:"thanh cong lay Order Detail",
                data:GetOrderDetail
            })
        }
        catch(e){

        }
    })
}


const DeleteOrder = (orderID) =>{
    return new Promise(async(resolve,reject) =>{
        try{
            const checkOrder = await Order.findById(orderID)
            if(!checkOrder){
                return resolve({
                    status:"err",
                    message:"order id khong co hoac khong hop le"
                })
            }
            for (const item of checkOrder.orderItems){
                await Product.findByIdAndUpdate(
                    item.product,
                    {
                        $inc:{
                            countStock:item.amount,
                            selled:-item.amount
                        }
                    }
                )
            }
            await Order.deleteOne({_id:orderID})
            return resolve({
                status:"Ok",
                message:"Huy order thanh cong"
            })
        }
        catch(e){
            reject(e)
        }
    })
}

const GetAllOrder = () =>{
    return new Promise(async(resolve,reject)=>{
        try{
            const res = await Order.find()
            return resolve({
                message:'lay cac order thanh cong ',
                data:res
            })
        }
        catch(e){
            return reject(e)
        }
    })
}

module.exports ={
    CreateOrder,
    GetOrderDetail,
    DeleteOrder,
    GetAllOrder

}