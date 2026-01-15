import axios from "axios";

export const CreateOrder = async(access_token,data) =>{
    const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}order/create`,data,{
        headers:{
            token:access_token
        }
    })

    return res.data

}


export const GetOrderDetail = async(id,access_token) =>{
    const res = await axios.get(`${import.meta.env.VITE_URL_BACKEND}order/get-order-detail/${id}`,{
        headers:{
            token:access_token
        }
    })
    return res.data
}


export const DeleteOrder = async(id,access_token) =>{
    const res = await axios.delete(`${import.meta.env.VITE_URL_BACKEND}order/delete-order/${id}`,{
        headers:{
            token:access_token
        }
    })
    return res.data
}

export const GetAllOrder = async (access_token) =>{
    const res = await axios.get(`${import.meta.env.VITE_URL_BACKEND}order/get-all-order`)
    return res.data
}