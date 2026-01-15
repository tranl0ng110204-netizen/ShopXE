import {Col, Row} from 'antd'
import {Image} from 'antd'
import ya1 from "../../assets/img/Product1/ya1.webp"
import ya2 from "../../assets/img/Product1/ya2.webp"
import ya3 from "../../assets/img/Product1/ya3.webp"
import ya4 from "../../assets/img/Product1/ya4.webp"
import "../ProductDetail/ProductDetail.css"
import { InputNumber } from 'antd';
import { useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Button } from 'antd';
import { useQuery } from '@tanstack/react-query'
import * as ProductService from "../../service/ProductService"
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { addOrder } from '../../redux/slider/orderSlider'

export default function ProductDetail(){
    const navigate = useNavigate()
    const location = useLocation()
    const user = useSelector((state) =>state.user)
    const dispatch = useDispatch()
    const {id} = useParams()
    const [NumberProduct,setNumberProduct] = useState(1)
  
    const onChange = value => {
        console.log('changed', value);
        setNumberProduct(value)
    };
    console.log("number product buy",NumberProduct)
    
    const FetchProductDetail = async(id) =>{
            const res = await ProductService.GetProductDetail(id)
            return res

            
        }
    const {data:product_detail} = useQuery({
        queryKey:["product_detail",id],
        queryFn:({queryKey})=>{
            const [,id] = queryKey
            console.log('id product',id)

            return FetchProductDetail(id)
        },
        retry:3,
        retryDelay:1000

    })
    console.log('query product detail',product_detail?.data?.data)
    const product_detail_data = product_detail?.data?.data


    const BuyHandle = () =>{
        if(!user?.id){
            navigate("/LogIn",{state:location?.pathname})
        }
         else{
            dispatch(addOrder({
                orderItem:{
                    name:product_detail_data?.name,
                    countStock:product_detail_data?.countStock,
                    amount:NumberProduct,
                    image:product_detail_data?.image,
                    price:product_detail_data?.price,
                    product:id,
                    

                }
            }))
        }
    }


    //===========Format Price=====================

    function formatPriceVND(price) {
        return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
    }

    // Sử dụng
    const formattedPrice = formatPriceVND(product_detail_data?.price);
    console.log(formattedPrice); // 55.400.000₫

   
    return(

        <Row style={{margin:40}}>
            <Col span={14}>
                <Image.PreviewGroup
                    items={product_detail_data?.image_list}
                >
                    <Image src={product_detail_data?.image} />
                    
                </Image.PreviewGroup>
                
                <Row >
                    {
                        product_detail_data?.image_list?.map((element,index) => (
                          <Col className='product-small-img' span={4} key={index}>
                            <Image src={element}/>
                          </Col>  
                        ))
                    }
                </Row>
            </Col>

            <Col span={10}>
                <Row style={{marginTop:40}}>
                    <div className='product_description'>
                        <h1>{product_detail_data?.name}</h1>
                        <span style={{fontSize:20}}>Giá bán lẻ đề xuất <span style={{fontSize:20,fontWeight:"bold"}}>30.437.000 VNĐ</span></span>
                        <p style={{fontSize:20}}>{product_detail_data?.description}</p>
                    </div>
                </Row>
                <Row>
                    <div className='total_price'>
                        <h2>Địa chỉ giao hàng : 
                            <span>
                                {user?.address}
                            </span></h2>
                        <h2>Tồn kho:<span>{product_detail_data?.countStock}</span></h2>
                        <h2>Total Price:<span>
                            {formattedPrice}
                        </span>

                        </h2>
                    </div>
                    
                    
                </Row>
                <Row className='product_detail_btn'>
                    <InputNumber min={1} max={10} defaultValue={1} onChange={onChange} />
                    <Button  type="primary" onClick={BuyHandle} >BUY</Button>
                
                </Row>
              
            
            
            </Col>

        </Row>
    )
}