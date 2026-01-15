import { Spin } from "antd";
import React from "react";


const Loading = ({children,isLoading,delay = 200}) =>{
    <Spin delay={delay} spinning={isLoading}>
        {children}
    </Spin>
}
export default Loading