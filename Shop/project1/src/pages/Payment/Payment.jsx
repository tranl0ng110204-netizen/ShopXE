import '../Payment/Payment.css'
import { Radio,Button,Row,Col } from "antd"
import { useState } from 'react';
import { useSelector,useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom';
import * as OrderService from "../../service/OrderService"
import { useMutation } from "@tanstack/react-query";
import { descreaseAmount, increaseAmount, removeAllOrders, removeOrder, selectedOrder } from "../../redux/slider/orderSlider";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import { PayPalButtons } from "@paypal/react-paypal-js";

function Payment() {
    const user = useSelector((state) =>state.user)
    const order = useSelector((state) => state.order)
    const location = useLocation()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [delivery,setDelivery] = useState('')
    const [payment,setPayment] = useState('')

    
    const OnchangeDelivery = (e) =>{
        setDelivery(e.target.value)
    }
     const OnchangePayment = (e) =>{
        setPayment(e.target.value)
    }
    console.log('order selected items',order?.orderSelectedItems)

    const orderIDs = []

    order?.orderSelectedItems?.forEach(element => {
        orderIDs.push(element.product)
    });
    console.log('order product ids',orderIDs)

    const createOrderMuntation = useMutation({
            mutationFn: ({token,data}) => OrderService.CreateOrder(token,data),
            onSuccess: (data)=>{
                console.log('success',data)                
                navigate('/success', {
                state: {
                    delivery,
                    payment,
                    order: order?.orderSelectedItems
                }
            })

            dispatch(removeAllOrders({ checkList: orderIDs }))
            },
            onError:() =>{
                
            }
        })

    console.log('location',location)


    const totalPrice = (order?.orderSelectedItems || []).reduce((sum,item) =>
        sum += (item?.amount||0) * (item?.price||0),0
     
    )


    const CreateOrderHandle = () =>{
        if(!delivery || !payment){
            alert('vui long chon day du ')
            return
        }

        if(!order?.orderSelectedItems.length ){
            alert("khong co san pham de thuc hien thanh toan")
            return
        }

        
         createOrderMuntation.mutate({ 
            token : user?.access_token,
            data:{
                orderItems:order?.orderSelectedItems,
                shippingAddress:{
                    fullName:user?.name,
                    address:user?.address,
                    city:user?.address,
                    phone:user?.phone

                },
                delivery:delivery,
                paymentMethod:payment,
                itemsPrice:order?.orderSelectedItems .reduce((sum, item) =>
                        sum + item.amount * item.price,0
                ),
                shippingPrice:10,
                totalPrice:totalPrice,
                user:user?.id,
                email:user?.email
            },
           

        })
    }

    //===========Format Price=====================

    function formatPriceVND(price) {
        return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
    }

    // Sử dụng
    const formattedPrice = formatPriceVND(totalPrice);
    console.log(formattedPrice); // 55.400.000₫

  
    return(
        <>
        <PayPalScriptProvider        >
        <div className='payment-option'>
            <div className='delivery'>
                <h2>Chon phuong thuc van chuyen</h2>
                 <Radio.Group
                    className='options'
                    vertical
                    onChange={OnchangeDelivery}
                    value={delivery}
                    options={[
                    { value: 'fast', label: 'FAST',className:'radio-check' },
                    { value: 'slow', label: 'SLOW(Viettel)' ,className:'radio-check'},
                  
                    ]}
                />
            </div>

            <div className='payment'>
                    <h2>Chon phuong thuc thanh toan</h2>
                 <Radio.Group
                 className='options'
                    vertical
                    onChange={OnchangePayment}
                    value={payment}
                    options={[
                    { value: "Cash", label: 'Cash' ,className:'radio-check'},

                    { value: "PayPal", label: 'PayPal',className:'radio-check' },
                  
                    ]}
                />
            </div>

        </div>


        <div className='check-order-info'>
              {order?.orderSelectedItems ?.map((Item) =>{
                    return(
                        <>
                        <Row className="card-order" key={Item?.product}>
                            <Col className="item" flex='auto' span={4}>
                                {Item?.name}
                            </Col>
                            <Col className="item" flex='auto' span={4}>
                                {Item?.image?(<img src={Item?.image} style={{borderRadius:"5px",height:"60px",width:"60px"}}/>):"null"}
                            
                            </Col>
                            <Col className="item" flex='auto' span={4}>
                                <p>Giá tiền : <span>{Item?.price}</span></p> 
                            </Col>
                            <Col className="item" flex='auto' span={4}>
                                <p >Số lượng : <span>{Item?.amount }</span></p>
                            </Col>
                        </Row>
                    </>
                  
                    )
                    
            })}
            

        </div>
        <div className='payment-btn'>

            <h3>TotalPrice : {formattedPrice}</h3>
            {payment === 'PayPal' ? (
                <PayPalButtons
                createOrder={(data, actions) =>
                    actions.order.create({
                    purchase_units: [
                        {
                        amount: { value: totalPrice/2000 },
                        },
                    ],
                    })
                }
                onApprove={(data, actions) =>
                    actions.order.capture().then((details) => {
                    
                    console.log("Thanh toán thành công", details);
                    CreateOrderHandle() 
                    })
                    
                }
                />   
            ):(
                <Button onClick={CreateOrderHandle}>
                Dat hang
            </Button>
                
            )}
        </div>
        
      
           
        </PayPalScriptProvider>
        </>
    )
}


export default Payment