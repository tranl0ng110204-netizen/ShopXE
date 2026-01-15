import axios from 'axios'

export const GetAllProduct = async(search,limit,type,page) =>{
    let url =  `${import.meta.env.VITE_URL_BACKEND}product/getall`;
    if(limit){
        url +=`?limit=${limit}`
    }
    if(page){
        url +=`&page=${page}`
    } 
    if(type && type.length >0 ){
    console.log("type value:", type);
    url += `&filter=type&filter=${encodeURIComponent(type)}`;
  }
 
   
  if (search && search.length > 0) {
    console.log("search value:", search);
    url += `&filter=name&filter=${encodeURIComponent(search)}`;
  }

  const res = await axios.get(url);
    return res.data
}

export const GetProductDetail = async(id) =>{
    const res = await axios.get(`${import.meta.env.VITE_URL_BACKEND}product/detail/${id}`)
    return res.data
}

export const CreateProduct = async(data) =>{
    try{
        const formData = new FormData()

        formData.append('name', data.name)
        formData.append('type', data.type)
        formData.append('price', data.price)
        formData.append('countStock', data.countStock)
        formData.append('description', data.description)

    
        formData.append('image', data.image)
        const res = await axios.post(`${import.meta.env.VITE_URL_BACKEND}product/create`,data,
            {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
          }
        )
 
    return res.data
    }
    catch (error) {
        console.error('Error creating product:', {
            message: error.message,
            response: error.response?.data,
            status: error.response?.status,
            config: {
                url: error.config?.url,
                headers: error.config?.headers
            }
        });
        throw error;
    }

   
}


export const UpdateProduct = async(id,data,access_token)  =>{
     const formData = new FormData()

        formData.append('name', data.name)
        formData.append('type', data.type)
        formData.append('price', data.price)
        formData.append('countStock', data.countStock)
        formData.append('description', data.description)
        formData.append('image', data.image)
        data.image_list.forEach(file=>{
            formData.append('images',file)
        })
        
    const res = await axios.put(`${import.meta.env.VITE_URL_BACKEND}product/update-product/${id}`,formData,{
        headers:{
            token:access_token
        }
    })
    return res.data
}

export const DeleteProduct = async(id,access_token)=>{
    const res = await axios.delete(`${import.meta.env.VITE_URL_BACKEND}product/delete/${id}`,{
        headers:{
            token:access_token
        }
    })
    return res.data
}

export const DeleteManyProduct = async(ids,access_token)=>{
    const res = await axios.delete(`${import.meta.env.VITE_URL_BACKEND}product/delete-many`,{
        data:{ids},headers:{token:access_token}
    })
    return res.data
}

export const GetProductType = async()=>{
    const res = await axios.get(`${import.meta.env.VITE_URL_BACKEND}product/get-product-type`)
    return res.data
}


export const testCloudinaryUpload = async (file) => {

    const formData = new FormData()
    formData.append('image',file)
    try {
        const res = await axios.post(
            `${import.meta.env.VITE_URL_BACKEND}product/test-cloudinary`,
          formData,{
            headers: {
                'Content-Type': 'multipart/form-data'
            }
          }
        )
        console.log('Test result:', res.data)
    } catch (error) {
        console.error('Test failed:', error)
    }
}

export const uploadMultipleImages = async (files) => {
  const formData = new FormData()

  files.forEach(file => {
    formData.append('images', file) 
  })

  const res = await axios.post(
    `${import.meta.env.VITE_URL_BACKEND}product/test-cloudinary-multiple`,
    formData
       

  )

  return res.data
}



