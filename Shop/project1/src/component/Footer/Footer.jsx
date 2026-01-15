import React from 'react';
import { Layout } from 'antd';

const { Footer } = Layout;

export default function footer(){
    return(

        <Layout>
            <Footer style={{ textAlign: 'center' }}>
                Ant Design ©{new Date().getFullYear()} Created by Ant UED
            </Footer>

        </Layout>
    )


}