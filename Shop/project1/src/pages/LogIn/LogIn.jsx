import React, { useState } from "react"
import { Button, Form, Input } from "antd"
import "./LogIn.css"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { routes } from "../../route/route.jsx"
import * as UserService from "../../service/UserSevice.js"
import { useMutation } from "@tanstack/react-query"
import { useDispatch } from "react-redux"
import { setUser } from "../../redux/slider/userSlider.js"
import { jwtDecode } from "jwt-decode"

export default function LogIn() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const EmailHandler =(value)=>{
    setEmail(value)

  }
  const PasswordHandler = (value) =>{
    setPassword(value)
  }
  const mutation = useMutation({
    mutationFn: (data) => UserService.loginUser(data),
    onSuccess: async(data) => {
      const res = data?.data
      console.log('res login',res)

      if (res?.status !== "Ok") {
        alert("Email hoặc mật khẩu không đúng")
        return
      }
      localStorage.setItem("access_token",res?.access_token)
      
      
      const decoded = jwtDecode(res?.access_token)
      console.log('decoded',decoded)
      if(decoded?.id){
        try{
          await GetUserDetail(decoded?.id,res?.access_token)
          navigate(location?.state || "/")
        }
        catch(error){
          console.error('Error getting user detail:', error)
          alert("Lỗi khi lấy thông tin người dùng")
        }
        
      }else{
         navigate(location?.state || "/")
      }
      
     

    },
    onError: (err) => {
      alert("Đăng nhập thất bại, thử lại")
      console.log('err',err)
    }
  })

  const GetUserDetail = async(id,token)=>{
    const res = await UserService.getDetail(id,token)
    console.log('detail',res.data)
    dispatch(setUser({...res?.data,access_token:token}))
  }

  const onFinish = () => {
    mutation.mutate({
      email:email,
      password:password
    })
  }


 return (
    <div className="logIn_form">
      <h1>TRANG ĐĂNG NHẬP</h1>

      <Form
        className="login-form-table"
        name="login"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Nhập email" }]}
        >
          <Input onChange={(e)=>EmailHandler(e.target.value)} />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Nhập mật khẩu" }]}
        >
          <Input.Password onChange={(e) =>PasswordHandler(e.target.value)} />
        </Form.Item>

        <Form.Item className="btn_form">
          <Button
            loading={mutation.isLoading}
            className="login-btn"
            type="primary"
            htmlType="submit"
          >
            ĐĂNG NHẬP
          </Button>

          <div className="login-link">
            Chưa có tài khoản?{" "}
            <Link to={routes.path = "../SignUp"}>Tạo ở đây</Link>
          </div>
        </Form.Item>
      </Form>
    </div>
  )
}