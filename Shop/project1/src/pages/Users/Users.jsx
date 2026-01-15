import {Col,Row,Input,Button,Upload} from 'antd'
import { UploadOutlined } from '@ant-design/icons';
import "../Users/Users.css"
import { useEffect, useState } from 'react'
import {useSelector} from 'react-redux'
import * as UserService from "../../service/UserSevice"
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { getBase64 } from '../../utils';



export default function Users(){
    const navigate = useNavigate()
    const user = useSelector((state) => state.user)
    
    const [name,setName] = useState('')
    const [email,setEmail] = useState("")
    const [address,setAddress] = useState('')
    const [phone,setPhone] = useState('')
    const [avatar,setAvatar] = useState('')
    const mutation = useMutation({
        mutationFn:({id,data,token}) => UserService.updateUser(id,data,{headers:{token}}),
        onSuccess:(data)=>{
            console.log("user_update_data",data)
            alert("cap nhat user thanh cong")
            navigate('/')
        },
        onError:()=>{
            alert("ban can dang nhap de cap nhat")
        }
        
    })
    const UpdataHandler = () =>{
        mutation.mutate(
            {
               id:user?.id,
               data:{name,address,phone,avatar},
               token:user?.access_token
            }
        )
    }

    
    
    useEffect(()=>{
        setEmail(user?.email)
        setName(user?.name)
        setPhone(user?.phone)
        setAddress(user?.address)
        setAvatar(user?.avatar)
        

    },[user])

  
    const NameHandler = (value) =>{
        setName(value)

    }
    const AddressHandler = (value) =>{
        setAddress(value)

    }
    const PhoneHandler = (value) =>{
        setPhone(value)

    }
    const AvatarHandler = async({fileList}) =>{
        const file = fileList[0]
            if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj);
        }
        setAvatar(file.preview)
        
    }
    
    const NavigateHandler = () =>{
        navigate("/")
    }
    
    
    return(
       
        <div>
            <p style={{fontSize:"25px",fontFamily:'sans-serif',textAlign:"center"}}>User Detail</p>
            <hr style={{margin:'20px 80px'}} />
           <Row>

                <Col span={4}></Col>
                
                <Col span={5}>
                    <div className='user_label'>
                        <div className='user_name'>
                            <p>Name</p>
                        </div>
                        <div className='user_email'>
                            <p>Email</p>
                        </div>
                        <div className='user_address'>
                            <p>Address</p>
                        </div>
                        <div className='user_phone'>
                            <p>Phone</p>
                        </div>
                        <div className='user_avatar'>
                            <p>Avatar</p>
                        </div>

                        
                        
                    </div>
                
                </Col>
                <Col span={5}>
                    <div className='user_detail'>
                         <div className='user_name'>
                            <p>{name?name:"user"}</p>
                        </div>
                        <div className='user_email'>
                            <p>{email?email:"email"}</p>
                        </div>
                        <div className='user_address'>
                            <p>{address?address:"address"}</p>
                        </div>
                        <div className='user_phone'>
                            <p>{phone?phone:"000-000-000"}</p>
                        </div>  
                        <div className='user_avatar'>
                            {avatar?(<img src={avatar} style={{borderRadius:"50%",height:"60px",width:"60px"}}/>):"null"}
                        </div>  

                    </div>  
                </Col>
                <Col span={6}>
                    <div className='user_update'>
                        <div>
                            <Input id='user_name' onChange ={(e)=>NameHandler(e.target.value)}className='input_update' placeholder='cap nhat ten nguoi dung '></Input>
                        </div>

                        <div>
                            <Input className='input_update' placeholder='khong the cap nhat email' disabled></Input>
                        </div>
                        
                        <div >
                            <Input onChange={(e)=>AddressHandler(e.target.value)} className='input_update' id='user_address' placeholder='cap nhat dia chi'></Input>
                        </div>
                         <div >
                            <Input onChange={(e)=>PhoneHandler(e.target.value)} className='input_update' id='user_phone' placeholder='cap nhat dia chi'></Input>
                        </div>
                        
                        <div>
                            <div className='user_img_box'>
                                {avatar && (
                                <img src={avatar} className='user_img' />
                            )}
                            </div>
                            
                           <Upload className='update_avatar' maxCount={1} showUploadList={false} beforeUpload={() => false}  onChange={AvatarHandler}>
                                <Button icon={<UploadOutlined />}>Select File</Button>
                            </Upload>
                            
                        </div>
                        
                    </div>
                
                </Col>
                <Col span={4}></Col>
                <Button onClick={UpdataHandler} className='update_btn'>Cập Nhật Thông Tin</Button>
                <hr style={{margin:'20px 80px'}}/>
                <Button onClick={NavigateHandler} type='primary' className='navigate_btn'>Tro ve trang chu</Button>
           </Row>
           

           

        </div>
    )
}