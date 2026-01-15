import '../OnSuccess/OnSuccess.css'
import { Card,Button,Row,Col,Checkbox,InputNumber } from "antd"
import { DeleteOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useSelector,useDispatch } from 'react-redux'
import { useLocation,useNavigate } from 'react-router-dom';


function Success() {
    const order = useSelector((state) => state.order)
    const location = useLocation()
    const navigate = useNavigate()

    const HomeHandle = () =>{
        navigate('/')
    }

    console.log("location",location)
    console.log("order ",order)

    return(
        <>  <div className='success'>
                <h1>Order Thành Công</h1>      
                <Button onClick={HomeHandle}>Chuyển về trang chính</Button> 
        
            </div>
            
        </>
    )
}


export default Success