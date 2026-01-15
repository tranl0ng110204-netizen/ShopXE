import * as ProductService from "../../service/ProductService"
import { useQuery } from "@tanstack/react-query"
import React, { useState } from 'react';
import { useSelector } from "react-redux"
import { AppstoreOutlined, MailOutlined } from '@ant-design/icons';
import { Col,Row,Menu,Button,Pagination} from 'antd';
import CardProduct from "../../component/Card/Card"
import "../Product/Product.css"



export default function Product(){
    const searchProduct = useSelector((state) => state?.product?.search)
    const [limit, setLimit] = useState(6)
    const [type,setType] = useState('')
    const [page,setPage] = useState(0)

    const onChange = (page) =>{
      setPage(page)
    }

    console.log('current page',page)

    const { data: products, } = useQuery({
      queryKey: ["products", searchProduct, limit,type,page],
      queryFn: ({ queryKey }) => {
        const [, search, limit,type,page] = queryKey
        return ProductService.GetAllProduct(search,limit,type,page)
      },
      keepPreviousData: true,
      retry: 3,
      retryDelay: 1000
    })
          

    const items = [
  {
    key: 'xe ga',
    label: 'Xe ga',
  },
  {
    key: 'xe số',
    label: 'Xe số',
  },
  {
    key: 'xe thể thao',
    label: 'Xe the thao',
  },
  
];
  
   
  const onClick = e => {
    setType(e.key)    


    
  };
    return(
        <>  <div className="product-body">
            <Row>
                <Col className="product-type" span={6}>
                  <h2 className="label-type">Kiểu sản phẩm</h2>
                  <Button onClick={()=>setType('')} style={{width: 256,fontSize:20}}>Toàn bộ sản phẩm</Button>
                  <Menu
                    className='label-product'
                    style={{ width: 256 }}
                   
                    onClick={onClick}
                    SelectedKeys={[type]} 
  
                    mode="inline"
                    items={items}
                    />

                </Col>

                <Col span={18}>
                    {products?.data?.data.map((product )=>{
                      return <CardProduct
                                  key={product._id} product={product}
                                  type={product.type}
                                name={product.name} 
                                image={product.image} 
                                description={product.description}
                                countInStock={product.countInStock}
                                price = {product.price}
                                id = {product._id}
                                /> 
                                }
                        )
                    }
                </Col>

            </Row>
            </div>
            
            <Pagination style={{justifyContent:'center',alignItems:'center',width:'100vw'}} align="center" current={page}  total={50} onChange={onChange} />
        </>
    )
}