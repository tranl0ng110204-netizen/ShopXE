import Home from "../pages/Home/Home"
import Product from "../pages/Product/Product"
import Order from "../pages/Order/Order"
import NotFound from "../pages/NotFound/NotFound"
import Users from "../pages/Users/Users"
import LogIn from "../pages/LogIn/LogIn"
import SignUp from "../pages/SignUp/SignUp"
import ProductDetail from "../component/ProductDetail/ProductDetail"
import Admin from "../pages/Admin/Admin"
import Payment from "../pages/Payment/Payment"
import Success from "../pages/OnSuccess/OnSuccess"
import OrderDetail from "../pages/OrderDetail/OrderDetail"
import Contact from "../pages/Contact/Contact"
import Test from "../pages/Test/Test"




export const routes = [
    {
       path:'/',
       page:Home,
       name:"Home",
       isShowHeader:true,
       appear :true
        
    },
    {
        path:'/Order',
        page:Order,
        name:"Order",
        isShowHeader :true,
    },
    {
        path:'/product',
        page:Product,
        name:'Product',
        isShowHeader :true,
        appear :true
    },
    {
        path:'*',
        name:"NotFound",
        page:NotFound,
        appear :false
    },
    {
        path:'/Users',
        page:Users,
        name:"Users",
        isShowHeader:false,
        appear:false
    },
    {
        path:'/LogIn',
        page:LogIn,
        name:"LogIn",
        isShowHeader:false,
        appear:false
    },
    {
        path:'/SignUp',
        page:SignUp,
        name:"SignUp",
        isShowHeader:false,
        appear:false
    },
    {
        path:'/ProductDetail/:id',
        page:ProductDetail,
        name:"ProductDetail",
        isShowHeader:true,
        appear:false
    },
    {
        path:'/system/admin',
        page:Admin,
        name:"Admin",
        isShowHeader:true,
        isPrivate:true
        
    },
    {
        path:'/payment',
        page:Payment,
        isShowHeader:true,


    },
    {
        path:"/success",
        page:Success,
        name:"Success",
        isShowHeader:true
    },
    {
        path:"/OrderDetail",
        page:OrderDetail,
        name:"OrderDetail",
        isShowHeader:true
    },
    {
        path:"/Contact",
        page:Contact,
        name:'Contact',
        isShowHeader:true,
        appear:true

    },
    {
        path:"/test",
        page:Test,
        name:"Test",
        isShowHeader:true,
    }

]