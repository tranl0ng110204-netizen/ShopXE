import "../Order/Order.css"
import OrderCard from "../../component/OrderCard/OrderCard";
import { Card,Button,Row,Col,Checkbox,InputNumber } from "antd"
import DrawerUserComponent from "../../component/Drawer/DrawerUser";
import { DeleteOutlined } from '@ant-design/icons';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { descreaseAmount, increaseAmount, removeAllOrders, removeOrder, selectedOrder } from "../../redux/slider/orderSlider";

export default function Order(){
    const[checkList,setCheckList] = useState([])
    const user = useSelector((state) =>state.user)
    const order = useSelector((state) => state.order)
    const location = useLocation()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const DeleteHandle = (productID) =>{
        dispatch(removeOrder({productID}))
    }

    const handleChangeAmount = (type,productID) =>{
        if(type === 'increase'){
            dispatch(increaseAmount({productID}))
        }
        else{
            dispatch(descreaseAmount({productID}))
        }
    }

    const onChange = (e) =>{
        console.log('new product id',e.target.value)
        if(checkList.includes(e.target.value)){
            const newCheckList = checkList.filter((item) => item !== e.target.value)
            setCheckList(newCheckList)
        }
        else{
            setCheckList([...checkList,e.target.value])
        }
    }

    const checkAllHandle = (e) =>{
        console.log(e.target.checked)
        if(e.target.checked){
            const newCheckList = []
            order?.orderItems?.forEach((item) =>{
                newCheckList.push(item?.product)
            })
            setCheckList(newCheckList)
        }
       else{
        setCheckList([])
       }
    }

    useEffect(() =>{
        dispatch(selectedOrder({checkList}))
    },[checkList])
    console.log("check list ", checkList)

    const RemoveAll = () =>{
        if(checkList?.length >0){
            dispatch(removeAllOrders({checkList}))
        }
        
    }
    const orderItems = Array.isArray(order?.orderSelectedItems)
    ? order.orderSelectedItems
    : []

    const totalPrice = orderItems.reduce((sum,item) =>
        sum + ((item?.amount || 0) * (item?.price || 0)),0
    )


    const OrderHandle = () =>{
        if(!order?.orderSelectedItems?.length){
            alert('vui long chon san pham de thanh toan')
            return
        }
        dispatch(selectedOrder({checkList}))
        navigate('/payment')

    }
       
    


    return(
        <>
        <h1>Order Page</h1>

       <div className="total-pay">
            <h1>price :{totalPrice}</h1>
            <Button onClick={OrderHandle}>
                Mua hang
            </Button>
            
        </div>
        <div className="order-card">
            <OrderCard checkAllHandle={checkAllHandle} checked={checkList?.length === order?.orderItems?.length} RemoveAll={RemoveAll}/>
            {order?.orderItems?.map((Item) =>{
                return(
                    <Checkbox onChange={onChange} value={Item?.product} checked={checkList.includes(Item?.product)}>
                    <Row className="card-order" key={Item?.product}>
                        <Col className="item" flex='auto' span={4}>
                            {Item?.name}
                        </Col>
                        <Col className="item" flex='auto' span={4}>
                            {Item?.image?(<img src={Item?.image} style={{borderRadius:"5px",height:"60px",width:"60px"}}/>):"null"}
                           
                        </Col>
                        <Col className="item" flex='auto' span={4}>
                           {Item?.price}
                        </Col>
                        <Col className="item" flex='auto' span={4}>
                            <Button onClick={() => handleChangeAmount("increase",Item?.product)}>
                                +
                            </Button>
                                <p className="amount-item">{Item?.amount }</p>
                            <Button onClick={() => handleChangeAmount("descrease",Item?.product)}>
                                -
                            </Button> 
                        </Col>
                        <Col className="item" flex='auto' span={4}>
                            {(Item?.price) * (Item.amount)}
                        </Col>
                        <Col className="item" flex='auto' span={4}>
                            <DeleteOutlined onClick={() =>DeleteHandle(Item?.product)} className='delete'/>
                        </Col>
                    </Row>

                    </Checkbox>
                    
                )

            })}
           


        </div>

       
        
        
        </>
    )
}