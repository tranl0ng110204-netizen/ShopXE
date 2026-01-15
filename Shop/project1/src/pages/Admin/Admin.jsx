import { AppstoreOutlined, UserOutlined ,ShoppingCartOutlined  } from '@ant-design/icons';
import { Menu } from 'antd';
import React, { useState } from 'react';
import "../../pages/Admin/Admin.css"
import AdminUser from './AdminUser';
import AdminProduct from './AdminProduct';
import AdminOrder from './AdminOrder';

function Admin()  {
const items = [
  {
    key: 'user',
    label: 'Người Dùng',
    icon: <UserOutlined />,
  
  },
  {
    key: 'product',
    label: 'Sản Phẩm',
    icon: <AppstoreOutlined />,      
    },
  {
    key:"order",
    label: "Đơn hàng",
    icon: <ShoppingCartOutlined/>
  }
  
];
  const [content,setContent] = useState(<></>)
  const [key,setKey] = useState("")
  const handleOnlick = ({key}) =>{
    console.log("click",key)
    setKey(key)
    switch(key){
    case "user":
      setContent(<AdminUser/>)
      break
    case "product":
      setContent(<AdminProduct/>)
      break
    case "order":
      setContent(<AdminOrder/>)
      break
    default:
      return <></>
  }

  }

  return (
    <div className='admin_page_body'>
        <Menu
        className='menu'
        style={{ width: 300, }}
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        items={items}
        onClick={handleOnlick}
        />
        <div className='content'>
            {content}
        </div>
    </div>
   
  );
};
export default Admin;