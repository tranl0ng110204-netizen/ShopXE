import { Button, Modal, Form, Input,Upload,Select} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import React, { useEffect, useState } from 'react';
import { getBase64 } from '../../utils';
import * as ProductService from "../../service/ProductService"
import { useMutation,useQuery } from '@tanstack/react-query';



function Model_Input(){
    const [form] = Form.useForm()
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        
        form.submit() 
        form.resetFields()
    };
    const handleCancel = () => {
        setIsModalOpen(false);
        form.resetFields()

    };

    const onFinish =(values) => {
        mutation.mutate(
            stateProduct
        )
        setIsModalOpen(false)
       
        console.log('Success:', values);
    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };

    const [stateProduct,setStateProduct] = useState({
        name:'',
        type:'',
        price:'',
        countStock:'',
        description:'',
        image:''
    })

  
    const [avatar,setAvatar] = useState('')
    const [imageFile,setImageFile] = useState(null)
    const AvatarHandler = async ({ file }) => {
        try {
            const realFile = file.originFileObj || file; 

            if (!realFile) return;
            console.log('File selected:', {
                name: file.name,
                size: file.size,
                type: file.type,
                isFile: file instanceof File
            });

            const preview = await getBase64(realFile);
            setStateProduct(prev => ({
                ...prev,
                image: realFile
            }))
            setImageFile(realFile)
            setAvatar(preview);
     

            
        } catch (e) {
            console.log('Lỗi upload ảnh:', e);
        }
    };




 
    
    const onChangeHandle = (e) =>{
        setStateProduct({
            ...stateProduct,
            [e.target.name]: e.target.value,
           
        })
    }

    const onChangeTypeHandle = (value) =>{
        setStateProduct({
            ...stateProduct,
            type:value
        })
    }

   

    

    const mutation = useMutation({
        mutationFn :data => ProductService.CreateProduct(data),
        onSuccess:() =>{
            alert('them san pham thanh cong')
        }
    })


//=============test cloudinary================

    console.log('stateProduct',stateProduct)

    



    return(
        <div>
            <Button type="primary" onClick={showModal}>
                Thêm sản phẩm
            </Button>
            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Form
                    form={form}
                    name="basic"
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    style={{ maxWidth: 600 }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <Form.Item
                    label="Tên sản phẩm"
               
                    rules={[{ required: true, message: 'Nhập tên sản phẩm' }]}
                    >
                    <Input value={stateProduct.name} name='name' onChange={onChangeHandle} />
                    </Form.Item>

                    <Form.Item
                    label="Kiểu loại"
                    
                    rules={[{ required: true, message: 'Nhập kiểu sản phẩm' }]}
                    >
                        <Select
                            defaultValue='vui lòng chọn kiểu loại'
                            style={{ width: 120 }}
                            onChange={onChangeTypeHandle}
                            options={[
                                { value: 'xe ga', label: 'Xe ga' },
                                { value: 'xe số', label: 'Xe số' },
                                { value: 'xe thể thao', label: 'Xe thể thao' },
                            ]}
                        />
                   
                    </Form.Item>
                    
                    <Form.Item
                    label="Giá"
               
                    rules={[{ required: true, message: 'Nhập giá sản phẩm' }]}
                    >
                    <Input value={stateProduct.price} name='price' onChange={onChangeHandle} />
                    </Form.Item>

                    <Form.Item
                    label="Số lượng"
                    name="countStock" 
                    rules={[{ required: true, message: 'Nhập số lượng sản phẩm' }]}
                    >
                    <Input value={stateProduct.countStock} name='countStock' onChange={onChangeHandle} />
                    </Form.Item>

                    <Form.Item
                    label="Mô tả"
                 
                    rules={[{ required: true, message: 'Nhập mô tả sản phẩm' }]}
                    >
                    <Input value={stateProduct.description} name='description' onChange={onChangeHandle} />
                    </Form.Item>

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
                            accept="image/*"
                            showUploadList={false}
                            beforeUpload={() => false}
                            onChange={AvatarHandler}
                        >
                            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                        </Upload>
                    </Form.Item>
                </Form>
               
 


            </Modal>
        </div>
    )
}

export default Model_Input
