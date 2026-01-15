import axios from 'axios'

export const axiosJWT = axios.create()


export const loginUser = async(data) =>{
    const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}user/log-in`,data,
        {withCredentials:true}
    )
    return res.data
}

export const signupUser = async(data) =>{
    const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}user/sign-up`,data)
    return res.data
}

export const getDetail = async(id,access_token) =>{
    const res = await axiosJWT.get(`${import.meta.env.VITE_URL_BACKEND}user/get-user-detail/${id}`,{
        headers:{
            token:access_token
        }
    })
    return res.data
}

export const refreshToken = async() =>{
    const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}user/refresh-token`,{},
        {withCredentials:true}
    )
    return res.data
}

export const logoutUser = async() =>{
    const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}user/log-out`)
    return res.data
}
export const updateUser = async(id,data,access_token) =>{
    const res = await axios.put(`${import.meta.env.VITE_URL_BACKEND}user/update-user/${id}`,data,{
            headers:{
                token: access_token
            }
        }
    )
    return res.data
}

export const deleteUser = async(id,access_token) =>{
    const res = await axios.delete(`${import.meta.env.VITE_URL_BACKEND}user/delete-user/${id}`,{
            headers:{
                token: access_token
            }
        }
    )
    return res.data
}

export const deleteManyUser = async(ids,access_token) =>{
    const res = await axios.delete(`${import.meta.env.VITE_URL_BACKEND}user/delete-many-user`,{
        data:{ids},headers:{token:access_token}
    }
        
    )
    return res.data
}

export const GetAllUsers = async(access_token) =>{
    const res = await axios.get(`${import.meta.env.VITE_URL_BACKEND}user/get-all-users`,{
        headers:{
            token:access_token
        }
    })
    return res.data
}


