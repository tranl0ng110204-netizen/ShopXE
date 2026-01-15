import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import {routes} from './route/route'
import Deafault from './component/Default/Default'
import { Fragment, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import * as UserService from './service/UserSevice'
import { useDispatch,useSelector } from 'react-redux'
import { setUser } from './redux/slider/userSlider';


function App() {
  const dispatch = useDispatch()
  const user = useSelector((state) =>state.user)

  useEffect(() => {
  let intervalId = null
  
  const checkAndRefreshToken = async () => {
    const token = localStorage.getItem('access_token')
    if (!token) return
    
    try {
      const decoded = jwtDecode(token)
      const currentTime = Math.floor(Date.now() / 1000)
      const timeLeft = decoded.exp - currentTime
      
      console.log(`[Token Check] Còn ${timeLeft} giây`)
      
      if (timeLeft < 120) { // Dưới 2 phút
        console.log('[Token Check] ⚡ Gọi refresh token...')
        
        // THÊM timestamp để thấy trong Network
        const timestamp = Date.now()
        const refreshData = await UserService.refreshToken({ 
          _t: timestamp 
        })
        
        if (refreshData?.data?.access_token) {
          localStorage.setItem('access_token', refreshData.data.access_token)
          console.log('[Token Check] ✅ Đã refresh token')
        }
      }
    } catch (error) {
      console.log('[Token Check] ❌ Lỗi:', error)
    }
  }
  
  // Hàm bắt đầu interval
  const startTokenChecker = () => {
    console.log('[Token Check] 🚀 Bắt đầu kiểm tra token...')
    
    // Chạy ngay lần đầu
    checkAndRefreshToken()
    
    // Chạy mỗi 30 giây
    intervalId = setInterval(checkAndRefreshToken, 30000)
  }
  
  // Hàm dừng interval
  const stopTokenChecker = () => {
    if (intervalId) {
      console.log('[Token Check] ⏸️ Tạm dừng kiểm tra')
      clearInterval(intervalId)
      intervalId = null
    }
  }
  
  // Bắt đầu khi trang active
  startTokenChecker()
  
  // Theo dõi khi tab active/inactive
  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopTokenChecker()
    } else {
      startTokenChecker()
    }
  }
  
  document.addEventListener('visibilitychange', handleVisibilityChange)
  
  // Cleanup
  return () => {
    stopTokenChecker()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
}, [])


  useEffect(() => {
  let storageData = localStorage.getItem('access_token')
  if(storageData){
    try {
      const decoded = jwtDecode(storageData)
      if(decoded?.id){
        GetUserDetail(decoded?.id, storageData)
      }
    } catch(error) {
      console.log('Token lỗi, xóa đi')
      localStorage.removeItem('access_token')
    }
  }
}, [])

  
  const HandleDecoded = () => {
    let storageData = localStorage.getItem('access_token')
    let decoded = {}
    if(storageData){
      decoded = jwtDecode(storageData)
    }
    return {decoded, storageData}
  }


  UserService.axiosJWT.interceptors.request.use(async(config) =>{
    const {decoded,storageData} = HandleDecoded()
    const currentTime = new Date()
    if(decoded?.exp < currentTime.getTime() /1000){
      const data = await UserService.refreshToken()
      if(data?.data?.access_token){
        const newToken = data?.data?.access_token
        localStorage.setItem('access_token',newToken)
        config.headers['token'] = `Bearer ${data}`
        const newDecoded = jwtDecode(newToken)
          if(newDecoded?.id){
            GetUserDetail(newDecoded.id, newToken)
          }
      }
      
      
    }
    else{
      config.headers['token'] = storageData
    }
    return config
  },function(err){
    return Promise.reject(err)
  })
    const GetUserDetail = async(id,token)=>{
      const res = await UserService.getDetail(id,token)
      dispatch(setUser({...res?.data,access_token:token}))
    }
  /**
   * 
   *  const GetUserDetail = async(id,token)=>{
    try{
        const res = await UserService.getDetail(id,token)
        console.log('detail',res.data)
        dispatch(setUser({...res?.data,access_token:token}))
        return res
    }
    catch(error){
      console.error('Error in GetUserDetail:', error)
      localStorage.removeItem('access_token')
      dispatch(setUser(null))
      throw error
    }
     
    }
  

  useEffect(()=>{
    const initializeUser = async () => {
      const storageData = localStorage.getItem('access_token')
      if (storageData) {
        try {
          const decoded = jwtDecode(storageData)
          await GetUserDetail(decoded?.id, storageData)
        } catch (error) {
          console.error('Failed to initialize user:', error)
        }
      }
    }

    initializeUser()
  const interceptor = UserService.axiosJWT.interceptors.request.use(
      async (config) => {
        try {
          const token = localStorage.getItem("access_token")
          if (!token) {
            console.log('No token found')
            return config
          }
          
          const decoded = jwtDecode(token)
          const currentTime = Date.now() / 1000 
  
          
    
          if (decoded.exp - currentTime < 60 ) {
            console.log('Token expired, refreshing...')
            try {
              delete config.headers['token']
              const refreshResponse = await UserService.refreshToken()
              console.log('Refresh response:', refreshResponse)
              
              if (refreshResponse?.status === "Ok" && refreshResponse?.access_token) {
                const newToken = refreshResponse?.data?.access_token
                localStorage.setItem("access_token", newToken)
                config.headers['token'] = newToken
                console.log('New token set in header')
              } else {
                console.error('Invalid refresh response:', refreshResponse)
                localStorage.removeItem('access_token')
                window.location.href = '/login'
              }
            } catch (refreshError) {
              console.error('Refresh token failed:', refreshError)
              localStorage.removeItem('access_token')
              window.location.href = '/login'
              return Promise.reject(refreshError)
            }
          } else {
            // Token vẫn còn hiệu lực
            config.headers['token'] = token
          }
        } catch (error) {
          console.error('Interceptor error:', error)
          // Nếu không decode được token, xóa nó
          if (error.message.includes('Invalid token')) {
            localStorage.removeItem('access_token')
          }
        }
        
        return config // QUAN TRỌNG: phải trả về config
      },
      (err) => {
        return Promise.reject(err)
      }
    )

    // Cleanup interceptor khi component unmount
    return () => {
      UserService.axiosJWT.interceptors.request.eject(interceptor)
    }
  }, [dispatch])

   * 
   * 
   */
 
 
  return(
    <Router>
      <Routes>
        {routes.map((route)=>{
          const Page = route.page
          const Layout = route.isShowHeader ? Deafault: Fragment
          const checkAuth = !route.isPrivate || user.isAdmin
          return checkAuth? (
            checkAuth &&
            <Route key={route.path} path={route.path } element={
              <Layout>
                  <Page/>
              </Layout>
            }>
            </Route>
          ):(
            null
          )
        })}
      </Routes>
    </Router>
  )

 
}

export default App
