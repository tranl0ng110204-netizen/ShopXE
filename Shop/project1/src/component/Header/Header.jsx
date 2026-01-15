import {Col,Row,Button} from 'antd'
import Search from 'antd/lib/transfer/search'
import {UserOutlined,SearchOutlined,ShoppingCartOutlined} from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { routes } from '../../route/route'
import {Badge} from 'antd'
import { useSelector,useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import * as UserService from "../../service/UserSevice"
import {clearUser} from "../../redux/slider/userSlider"
import { searchProduct } from '../../redux/slider/productSlider'
import { useState } from 'react'
import {  removeLogOut } from '../../redux/slider/orderSlider'




export default function Header(){
    const [inputSearch,setInputSearch] = useState('')

    const InputHandle = (e) =>{
        setInputSearch(e.target.value)
        dispatch(searchProduct(e.target.value))
        
    }
    
    
    
    const dispatch = useDispatch()
    const user = useSelector((state) => state.user)
    const order = useSelector((state) =>state.order)
    const navigate = useNavigate()

    const LogoutHandler = () =>{
        UserService.logoutUser()
        localStorage.removeItem("access_token")
        dispatch(clearUser())
        dispatch(removeLogOut())
        navigate("/")
        
    
   
    }
    const ProfileHandler = ()=>{
        navigate("/users")
    }
    const profileHandler = () =>{
        navigate("/Users")
    }
    const OrderDetailHandle = () =>{
        navigate('/OrderDetail')
    }
    const adminHandler = () =>{
        navigate("/system/admin")
    }
     return(
        <div className='nav_bar'>
            <Row>
                <Col span={2}>

                </Col>
                <Col span={8}>
                   <div className='menu'>
                        <ul style={{fontSize:20}}>
                            {
                                routes.filter(item=>item.appear).map((item,index)=>(
                                    <li key={index}>
                                        <Link to={item.path}>{item.name}</Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </Col>

                <Col span={8}>
                    <div className='input_sreach'>
                        <Search className="input_box" placeholder="INPUT SEARCH TEXT" enterButton onChange={(e)=>InputHandle(e)} />
                        <Button className="input_button" type="primary"   icon={<SearchOutlined />}>
                            Search
                        </Button>
                    </div>
                    
                </Col>

                <Col span={6}>
                    <div className='user_box'>
                        <div className='user_icon'>
                            {user.avatar?(
                                <img className='user_img' style={{cursor:"pointer",marginTop:"10px"}} src={user.avatar} onClick={ProfileHandler}/>
                            ):(
                                <UserOutlined onClick={profileHandler}></UserOutlined>
                            )}
                            
                        </div>
                        <div className='cart'>
                            <Badge className='cart_num' count = {user?.access_token?(order?.orderItems?.length):0}>
                                <Link to=  "/order">
                                    <ShoppingCartOutlined className='cart' />
                                </Link>
                                
                            </Badge>
                                
                           
                            
                        </div>
                        <div className='account_box'>
                            {user?.access_token? ( 
                                <>     
                                <div style={{ cursor: "pointer" }}>{user.email}</div>
                                <p onClick={LogoutHandler}>Đăng xuất</p>    
                                <p onClick={profileHandler}>Thong tin ca nhan</p>     
                                <p onClick={OrderDetailHandle}>Thong tin don hang</p>    

                                {user?.isAdmin &&(
                                    <p onClick={adminHandler}>Quan li thong tin</p>   
                                )}
                            </>
                            
                            ):
                            
                            (<div onClick={()=>navigate("/LogIn")}>
                                <span >Dang Nhap/ Dang Ki</span>
                            </div>)}
                            
                            <br />
                        </div>
                    </div>
                </Col>
            </Row>
        </div>

        
        
      
        
        
        
    )
}