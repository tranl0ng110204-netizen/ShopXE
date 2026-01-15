import Slider_IMG from "../../component/Slider/Slider"
import CardProduct from "../../component/Card/Card"
import "../Home/Home.css"
import * as ProductService from "../../service/ProductService"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState,useRef } from "react"  
import { useSelector } from "react-redux"
import { Button } from "antd"

export default function Home(){



    const searchProduct = useSelector((state)=>state?.product?.search)
    const [limit,setLimit] = useState(6) // limit trong useQuery(number of product will render)
    

   //======== Fetch Product ================
    
    const {data:products} = useQuery(
        {
            queryKey:["products",limit ,searchProduct],
            queryFn: ({ queryKey }) => {
                const [, limit, searchProduct] = queryKey;
                return ProductService.GetAllProduct(searchProduct, limit);
            },
            retry:3,
            retryDelay:1000
            

        },
    )

   

    return(
        <>
        <div className="main">
            <br />
            <div className="container">
                <div className="slider_box">
                    <Slider_IMG/>
                    <br />
                   {products?.data?.data?.map((product, index) =>{
                        return <CardProduct
                                             key={product._id} product={product}
                                            name={product.name} 
                                            image={product.image} 
                                            description={product.description}
                                            countInStock={product.countInStock}
                                            price = {product.price}
                                            id = {product._id}
                                           /> 
                    })}
                    <div className="btn_load">
                        <Button disabled={limit > products?.data?.data.length} onClick={()=>setLimit((prev)=>prev+2)} style={{width:'10vw',height:'6vh'}}> Xem Thêm </Button>
                    </div>
                    
                </div>
            </div>
        </div>
        
        </>
        
    )
}