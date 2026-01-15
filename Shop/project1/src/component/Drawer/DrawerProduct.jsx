import { Button, Drawer } from 'antd';
import { Form, Input,Upload} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { getBase64 } from '../../utils';
import  {  useEffect, useState } from 'react';
import * as ProductService from "../../service/ProductService"
import { useMutation,useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import imageCompression from 'browser-image-compression'
import FormItem from 'antd/es/form/FormItem';


function DrawerProductComponent({onClose,open,id}){
    const queryClient = useQueryClient()
    const user = useSelector((state) => state.user)
    const mutation = useMutation({
        mutationFn:({id,data,token}) => ProductService.UpdateProduct(
            id,data,token
        ),
         onSuccess:(data)=>{
            console.log("product_update_data",data)
            alert("cap nhat product thanh cong")
            queryClient.invalidateQueries(["products"])
            
            onClose()
            
          
        },
        onError:()=>{
            alert("ban can dang nhap de cap nhat")
        }
    }
    )

    const [form] = Form.useForm()
    const onFinish = values => {
        console.log('Success:', values);
        const updateData = {...values,image:avatar,image_list:imageFiles}
        mutation.mutate({
            id:id,
            data:updateData,
            token:user?.access_token
        })
        setImageFiles([])
        form.setFieldsValue({
            image_list: imageFiles
        })
        

    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };
  
    const [avatar,setAvatar] = useState('')
    const AvatarHandler = async ({ file }) => {
        // chỉ xử lý khi chọn file
        if (!file || !file.originFileObj) return;

        const realFile = file.originFileObj;

        const preview = await getBase64(realFile);

        setAvatar(preview);

        setStateProduct(prev => ({
            ...prev,
            image: realFile
        }));
    };

    const [stateProduct,setStateProduct] = useState({
        name:'',
        type:'',
        price:'',
        countStock:'',
        description:'',
        image:''
    })
    

    const FetchProductDetail = async(id) =>{
        const res = await ProductService.GetProductDetail(id)
        const data = res?.data?.data
        if(data){
            form.setFieldsValue({
            name: data.name,
            type: data.type,
            price: data.price,
            countStock: data.countStock,
            description: data.description,
            image: data.image
            })
            setAvatar(data.image)
        }
        
    }

    useEffect(()=>{
        if(open && id){
            FetchProductDetail(id)
        }
    },[id])

// ==================Gủi nhiều ảnh lên ======================
    const compressImage = async (file) => {
            return await imageCompression(file, {
                maxSizeMB: 1,        // ≤ 1MB
                maxWidthOrHeight: 1600,
                useWebWorker: true
            })
    }
    const [imageFiles, setImageFiles] = useState([])
    const [previewImages, setPreviewImages] = useState([])

    const handleUploadChange = async ({ fileList }) => {
        const files = fileList.map(f => f.originFileObj)
        const compressedFiles = await Promise.all(
            fileList.map(async f => {
            const file = f.originFileObj
            return await compressImage(file)
            })
        )

            setImageFiles(compressedFiles)

        // preview
        const previews = await Promise.all(
            files.map(file => getBase64(file))
        )

        setPreviewImages(previews)
    }

  
    

    return (
    <>
      <Drawer
        title="Sản Phẩm"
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
            label="Tên sản phẩm"
            name="name"
            rules={[{ required: true, message: 'Nhập tên sản phẩm' }]}
            >
            <Input name='name'  />
            </Form.Item>

            <Form.Item
            label="Kiểu loại"
            name="type"
            rules={[{ required: true, message: 'Nhập kiểu sản phẩm' }]}
            >
            <Input name='type'   />
            </Form.Item>
            
            <Form.Item
            label="Giá"
            name="price"
            rules={[{ required: true, message: 'Nhập giá sản phẩm' }]}
            >
            <Input  name='price' />
            </Form.Item>

            <Form.Item
            label="Số lượng"
            name="countStock" 
            rules={[{ required: true, message: 'Nhập số lượng sản phẩm' }]}
            >
            <Input name='countStock' />
            </Form.Item>

            <Form.Item
            label="Mô tả"
            name="description"
            rules={[{ required: true, message: 'Nhập mô tả sản phẩm' }]}
            >
            <Input name='description'/>
            </Form.Item>
            <hr />
            <Form.Item label="Hình ảnh">
                {avatar && (
                    <img
                        src={avatar}
                        alt="preview"
                        style={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginBottom: 8
                        }}
                    />
                )}

                <Upload
                    maxCount={1}
                    showUploadList={false}
                    beforeUpload={() => false}
                    onChange={AvatarHandler}
                    accept="image/*"
                >
                    <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                </Upload>
            </Form.Item>
            <hr />
            <FormItem label="Upload Images">
                <Upload
                    accept="image/*"
                    listType='picture-card'
                    multiple
                    beforeUpload={() => false}
                    onChange={handleUploadChange}
                >
                    <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                 </Upload>
                            


            </FormItem>


            <Form.Item label={null}>
                <Button type="primary" htmlType="submit" >
                    Xác nhận
                </Button>
            </Form.Item>




        </Form>

        
      </Drawer>
    </>
  );
  

    
}

export default DrawerProductComponent