
const OrderService = require("../services/OrderService")

const CreateOrder= async(req,res) =>{
    try{
        console.log('user',req.user)
        console.log('body',req.body)
        const { orderItems,
                shippingAddress,
                delivery,
                paymentMethod,
                itemsPrice,
                shippingPrice,
                totalPrice } = req.body

        if(!orderItems || !shippingAddress || !paymentMethod || !delivery || !itemsPrice  || !shippingPrice || !totalPrice ){
            return res.status(401).json({
                status:"err",
                message:"Thong tin tao order bi thieu o controller"
            })
        }
        const orderData = {
            orderItems,
            shippingAddress,
            delivery,
            paymentMethod,
            itemsPrice,
            shippingPrice,
            totalPrice,
            user: req.user.id   
        }
      

        const result = await OrderService.CreateOrder(orderData)
        return res.status(200).json(result)
    }
    catch(e){
        return res.status(400).json({
            status:'err',
            message:e
        })
    }

}

const GetOrderDetail = async(req,res) =>{
    try{
        const userID = req.params.id
        if(!userID){
            return res.status(400).json({
                message:" user id khong ton tai"
            })
        }

        const GetOrderDetail = await OrderService.GetOrderDetail(userID)
        if(!GetOrderDetail){
            return res.status(400).json({
                status:"err",
                message:'co loi o OrderController'
            })
        }
        return res.status(200).json(GetOrderDetail)
    }
    catch(e){
        return res.status(400).json({
            status:"err",
            message:e
        })
    }
}

const DeleteOrder = async(req,res) =>{
    try{
        const orderID = req.params.id
        if(!orderID){
            return res.status(400).json({
                status:'err',
                message:"khong co order id o controller"
            })
        }
        const DeleteOrder = await OrderService.DeleteOrder(orderID)
        return res.status(200).json(DeleteOrder)
    }
    catch(e){
        return res.status(400).json({
            status:'err',
            message:e
        })
    }
}


const GetAllOrder = async(req,res) =>{
    try{
        const data = await OrderService.GetAllOrder()
         if(!data){
            return res.status(400).json({
                status:"err",
                message:'loi o order controller'
            })
        }
        return res.status(200).json({
            message:"Ok",
            data:data
        })
       
    }
    catch(e){
        return res.status(400).json(e)
    }
}

module.exports = {
    CreateOrder,
    GetOrderDetail,
    DeleteOrder,
    GetAllOrder

}