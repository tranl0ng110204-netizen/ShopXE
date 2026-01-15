import { Button, Drawer } from 'antd';
import { Form, Input,Upload,Radio} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { getBase64 } from '../../utils';
import  {  useEffect, useState } from 'react';
import * as UserService from "../../service/UserSevice"
import { useMutation,useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';

function DrawerUserComponent({onClose,open,id}){

    const user = useSelector((state)=>state.user)
    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn:({id,data,token}) =>UserService.updateUser(
            id,data,token
        ),
        onSuccess:(data)=>{
            console.log("user_update_data",data)
            alert("cap nhat user thanh cong")
            queryClient.invalidateQueries(["users"])
            onClose()
            
        },
        onError:()=>{
            alert("co loi xay ra , vui long thu lai")
        }
    })


    // ==============Update Form ===========================
    const [form] = Form.useForm()
    const onFinish = values => {
        console.log('Success:', values);
        const updateData = {...values,image:avatar}
        mutation.mutate({
            id:id,
            data:updateData,
            token:user?.access_token
        })

    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };
  //=============== Avatar Handle ============================
     const [avatar,setAvatar] = useState('')
    const AvatarHandler = async(info) =>{
        const file = info.fileList[0]
            if (!file.url && !file.preview) {
            file.preview = await getBase64(file.originFileObj);
        }
        setAvatar(file.preview)
        setStateUser(perv =>({
            ...perv,
            image: file.preview
        }
        ))
        
    }

    //============ User Detail ===============
    

    const [stateUser,setStateUser] = useState({
            name:'',
            email:'',
            password:'',
            address:'',
            phone:'',
            isAdmin:'',
            image:''
        })

    const FetchUserDetail = async(id,token) =>{
        const res = await UserService.getDetail(id,token)
        const data = res?.data
        console.log(data)
        if(data){
            form.setFieldsValue({
                name:data.name,
                email:data.email,
                password:data.password,
                address:data.address ? data.address : "NUll" ,
                phone:data.phone,
                isAdmin:data.isAdmin ? (data.isAdmin).toString() : "false",
                image:data.image
           
                })
            setAvatar(data?.image)
            
                
        }
    }

    useEffect(()=>{
        if(open&&id&&user?.access_token){
            FetchUserDetail(id,user?.access_token)
        }
    },[id,user?.access_token])
        
    return(
        <>
        <Drawer
        title="Người Dùng"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={open}
      >
        <Form
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            form={form}
        >
            <Form.Item
            label="Tên "
            name="name"
            rules={[{ required: true, message: 'Nhập tên user' }]}
            >
            <Input name='name'  />
            </Form.Item>

            <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: 'Nhập email' }]}
            >
            <Input name='email'   />
            </Form.Item>
            
            <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Nhập mật khẩu' }]}
            >
            <Input  name='password' />
            </Form.Item>

            <Form.Item
            label="Địa chỉ"
            name="address" 
            rules={[{ required: true, message: 'Nhập địa chỉ' }]}
            >
            <Input name='address' />
            </Form.Item>

            <Form.Item
            label="Số điện thoại"
            name="phone"
            rules={[{ required: true, message: 'Nhập số điện thoại' }]}
            >
            <Input name='phone'/>
            </Form.Item>

            <Form.Item
            label="Admin"
            name="isAdmin"
            rules={[{ required: true, message: 'Nhập quyền admin' }]}
            >
               <Input name='isAdmin'/>
            
            </Form.Item>

            <Form.Item
            label="Hình ảnh"
            name="image"
            >
                {avatar?(<img src={avatar} style={{borderRadius:"50%",height:"60px",width:"60px"}}/>):"null"}
                <Upload className='update_avatar' maxCount={1} showUploadList={false} beforeUpload={() => false}  onChange={AvatarHandler}>
                            <Button icon={<UploadOutlined />}>Select File</Button>
                </Upload>
            </Form.Item>

            


            <Form.Item label={null}>
                <Button type="primary" htmlType="submit" >
                    Xác nhận
                </Button>
            </Form.Item>
        </Form>

        
      </Drawer></>
    )


}

export default DrawerUserComponent