import { useSelector,useDispatch } from "react-redux"
import { useQuery,useQueryClient,useMutation } from "@tanstack/react-query"
import * as OrderService from "../../service/OrderService"
import { Button,Row,Col,Modal } from "antd"

import { useEffect,useState } from "react"
import "../OrderDetail/OrderDetail.css"
import { setOrderID } from "../../redux/slider/orderSlider"


function OrderDetail(){
    const dispatch = useDispatch()
    const queryClient = useQueryClient()
    const order =useSelector((state) => state.order)
    const user = useSelector((state) => state.user)
    const id = user?.id
    const access_token = user?.access_token


    const FetchOrderDetail = async(id,token) =>{
        const res = await OrderService.GetOrderDetail(id,token)
        return res.data
    }

    const {data:orderDetail} = useQuery({
        queryKey:['orderDetail',id,access_token],
        queryFn: () => FetchOrderDetail(id,access_token),
        
    })

   const data = orderDetail?.map((order) => ({
        
        orderItems: order.orderItems,
        totalPrice: order.totalPrice,
        paymentMethod: order.paymentMethod,
        delivery: order.delivery,
        shippingAddress: order.shippingAddress,
        _id:order?._id
        
}))

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalDelete,setIsModalDelete] = useState(false)
    const [orderIndex, setOrderIndex] = useState(0)
//=================CHi tiết đơn hàng ======================
    const showModal = (index) => {
        setIsModalOpen(true);
        setOrderIndex(index)
        
    };

    const handleOk = () => {
        setIsModalOpen(false);
         setOrderIndex(0)
    };

    const handleCancel = () => {
        setIsModalOpen(false);
        setOrderIndex(0)
    };
    



//===================Xoa order ========================
    const mutation = useMutation({
        mutationFn: ({id,token}) => OrderService.DeleteOrder(id,token),
        onSuccess:(data)=>{
            console.log("delete order thanh cong",data)
            alert("da xoa order thanh cong")
            queryClient.invalidateQueries(["orderDetail"])
        },
        onError:(e)=>{
            alert("co loi, vui long thu lai ")
            console.log(e)
        }
    })


    const showDelete = (index) =>{
        setIsModalDelete(true);
        setOrderIndex(index)
        dispatch(setOrderID(ModalData?._id))
        console.log("order id",order?.orderid)
    }

    const handleOkDelete = () =>{
        setIsModalDelete(false)
        mutation.mutate({
            id:order?.orderid,
            token:user?.access_token
        })
        
        dispatch(clearOrderID())
    }

    const handleCancelDelete = () =>{
        setIsModalDelete(false)
        dispatch(clearOrderID())
    }
    const ModalData = data?.[orderIndex]

    console.log('order detail data',ModalData)
    
   
    return (
        <>
            
        <div >
            {data?.map((order, index) => (
                    <Row className="order-card-detail">
                        <Col span={6} className="product-title">
                            {order.orderItems.map((item, i) => (
                                <div  key={i}>
                                    {item.name} × {item.amount} {item.image?(
                                        <img src={item?.image} style={{borderRadius:"5px",height:"60px",width:"60px",marginLeft:'1vw'}} alt="" />
                                    ):'null'}
                                    
                                </div>
                            ))}
                        </Col>
                        <Col span={8} className="order-detail">
                                <p><b>Giao hàng:</b> {order.delivery}</p>
                                <p><b>Tổng tiền:</b> {order.totalPrice}</p>
                                <p><b>Thanh toán:</b> {order.paymentMethod}</p>
                   
                        </Col>
                        <Col span={4} className="order-detail-btn">
                            <Button color="danger"  variant="outlined" onClick={() =>showDelete(index)} >Huy Don</Button>
                            <Button  color="primary" variant="outlined" onClick={() =>showModal(index)}>Chi tiet don hang</Button>
                        </Col>
                    </Row>
            ))}       
        </div>
        <Modal
            title="Chi tiết đơn hàng"
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
        >
            <p><b>Ten nguoi nhan : </b> {ModalData?.shippingAddress?.fullName}</p>
            <p><b>Dia chi : </b> {ModalData?.shippingAddress?.address}</p>
            <p><b>So dien thoai : </b> {ModalData?.shippingAddress?.phone}</p>
            <p><b>Hinh thuc thanh toan : </b> {ModalData?.paymentMethod}</p>
            <p><b>Hinh thuc van chuyen : </b> {ModalData?.delivery}</p>
            <p><b>Tong tien : </b> {ModalData?.totalPrice}</p>
            <p><b>San pham dat hang : </b> {ModalData?.orderItems?.map((item,index) =>(
                <div>
                    <p>{item?.name} x {item?.amount}</p>
                </div>
            ))}</p>

            
        </Modal>


         <Modal
            title="Xoa don hang"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalDelete}
            onOk={handleOkDelete}
            onCancel={handleCancelDelete}
        >
            <p>Ban chac chan muon huy don hang?</p>
           

            
        </Modal>

        

        </>
    )

}
export default OrderDetail

