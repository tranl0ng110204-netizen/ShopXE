import {Card,Checkbox,Row,Col,InputNumber} from 'antd'
import { DeleteOutlined } from '@ant-design/icons';
import "../OrderCard/OrderCard.css"

function OrderCard({checkAllHandle,checked,RemoveAll}){
    return(
        <>     
        <Checkbox onClick={checkAllHandle}  checked ={checked}>
             <Row className="card-order">
                <Col className="item" flex='auto' span={4}>
                    Tat ca
                </Col>
                <Col className="item" flex='auto' span={4}>
                    Hinh anh
                </Col>
                <Col className="item" flex='auto' span={4}>
                    Gia tien
                </Col>
                <Col className="item" flex='auto' span={4}>
                    So luong
                </Col>
                <Col className="item" flex='auto' span={4}>
                   Thanh tien
                </Col>
                <Col className="item" flex='auto' span={4}>
                   <DeleteOutlined onClick={RemoveAll}/>
                </Col>
            </Row>


        </Checkbox> 
                

        </>
    )
}


export default OrderCard