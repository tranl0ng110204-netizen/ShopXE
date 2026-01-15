import {Card} from 'antd'
import "../Card/Card.css"
import { Link } from 'react-router-dom'
import { routes } from '../../route/route'
import ya1 from '../../assets/img/Product1/ya1.webp'
import { useNavigate } from 'react-router-dom'
export default function CardProduct({name,price,image,countInStock,description,id,type}){
    const navigate = useNavigate()
    const NavigateProductDetail = (id) =>{
        navigate(`/ProductDetail/${id}`)
    }
 //===========Format Price=====================
     function formatPriceVND(price) {
        return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '₫';
    }

    // Sử dụng
    const formattedPrice = formatPriceVND(price);

    return(
        <div className='product_list'>
                <Card onClick={()=>NavigateProductDetail(id)} className='card_product'
                    hoverable
                    cover={<img className='product_img' alt="example" src={image}/>}>
                    <div className='product_content'>
                        <div className='title'>
                            <p >{name}</p>
                            <span>GIA LAN BANH : {formattedPrice}</span>
                            
                        </div>
                        
                    </div>
                </Card>
  
            
        </div>
           
            

    )
}