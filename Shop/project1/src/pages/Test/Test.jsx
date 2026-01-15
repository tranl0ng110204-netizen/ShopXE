import { Button, Modal, Form, Input,Upload,Select} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import React, { useEffect, useState } from 'react';
import { getBase64 } from '../../utils';
import * as ProductService from "../../service/ProductService"
import { useMutation,useQuery } from '@tanstack/react-query';

import imageCompression from 'browser-image-compression'


function Test(){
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

    const uploadMutation = useMutation({
        mutationFn: ProductService.uploadMultipleImages,
        onSuccess: data => {
            console.log('Uploaded images:', data.images)
        }
    })
        

    const submitProduct = () => {
        uploadMutation.mutate(imageFiles)
    }




    return (
        <>
        <h1>Test page</h1>

        <Upload
            accept="image/*"
            listType='picture-card'
            multiple
            beforeUpload={() => false}
            onChange={handleUploadChange}
        >
            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
        </Upload>
        <Button onClick={submitProduct}>Test cloudinary</Button>

        {uploadPercent > 0 && (
            <Progress percent={uploadPercent} status="active" />
        )}

        </>
    )
}

export default Test