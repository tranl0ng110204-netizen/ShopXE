import { Button, Form, Input } from 'antd';
import '../SignUp/SignUp.css'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../route/route';
import * as UserService from "../../service/UserSevice.js"
import { useMutation } from '@tanstack/react-query';

const onFinish = values => {
  console.log('Success:', values);
};
const onFinishFailed = errorInfo => {
  console.log('Failed:', errorInfo);
};


export default function SignUp(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [confirmpassword,setConfirmPassword] = useState('')

  const navigate = useNavigate()

  
  const EmailHandler =(value)=>{
    setEmail(value)

  }
  const PasswordHandler = (value) =>{
    setPassword(value)
  }
  const Confirm_Password_Handler = (value) =>{
    setConfirmPassword(value)
  }
  
  const mutation = useMutation({
    mutationFn :data => UserService.signupUser(data)

  })
 
    
  

  console.log(mutation)
  const {data} = mutation


  const signUp_handler = () =>{
    try{
      if(email.length <  0){
        alert("nhap day du thong tin")
      }
      else{
        mutation.mutate({
          email,password,confirmpassword
          })
        alert('dang ki tai khoan thanh cong')
         navigate('/LogIn')
      } 
    }
    catch(err){
      console.error(err)
    }
  } 



    return(
        <div className='signUp_form'>
            <h1>Sign Up Page</h1>
            <Form
    name="basic"
    labelCol={{ span: 8 }}
    wrapperCol={{ span: 16 }}
    style={{ maxWidth: 600 }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    onFinishFailed={onFinishFailed}
    autoComplete="off"
  >
    <Form.Item className='form_input'
      label="Email"
      name="email"
      value={email}

      rules={[{ required: true, message: 'Please input your username!' }]}
    >
      <Input onChange={(e) => EmailHandler(e.target.value)}/>
    </Form.Item>

    <Form.Item className='form_input'
      label="Password" 
      name="password"
      value={password}
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password onChange={(e) => PasswordHandler(e.target.value)} />
    </Form.Item>

    <Form.Item className='form_input'
      label="Confirm Password" 
      name="confirm_password"
      value={confirmpassword}
      rules={[{ required: true, message: 'Please input your password!' }]}
    >
      <Input.Password onChange={(e) => Confirm_Password_Handler(e.target.value)} />
    </Form.Item>

    <Form.Item label={null} className='btn_form'> 
        {data?.status ==='err' && <span>{data?.message}</span>}
        <Button className='btn' type="primary" htmlType="submit"  onClick={signUp_handler}>
          TẠO TÀI KHOẢN
        </Button>
  
      
          <Form.Item className='link'>
            Bạn đã có tài khoản,<Link to={routes.path="../LogIn"}>đăng nhập nào</Link>
          </Form.Item>
    </Form.Item>
  </Form>
        </div>
    )
}