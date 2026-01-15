import React from "react";
import { Row, Col, Form, Input, Button, Card, message } from "antd";

const { TextArea } = Input;


function Contact(){

    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log("Contact data:", values);
        message.success("Gửi liên hệ thành công!");
        form.resetFields();
  };
    return(
        <>
            <Row justify="center" style={{ padding: "40px 0" }}>
      <Col xs={22} sm={20} md={14} lg={10}>
        <Card title="📞 Liên hệ với chúng tôi" bordered={false}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
          >
            <Form.Item
              label="Họ và tên"
              name="fullName"
              rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
            >
              <Input placeholder="Nhập họ tên của bạn" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập email" },
                { type: "email", message: "Email không hợp lệ" },
              ]}
            >
              <Input placeholder="example@gmail.com" />
            </Form.Item>

            <Form.Item
              label="Số điện thoại"
              name="phone"
              rules={[
                { required: true, message: "Vui lòng nhập số điện thoại" },
              ]}
            >
              <Input placeholder="0123 456 789" />
            </Form.Item>

            <Form.Item
              label="Nội dung"
              name="message"
              rules={[
                { required: true, message: "Vui lòng nhập nội dung liên hệ" },
              ]}
            >
              <TextArea rows={4} placeholder="Nhập nội dung liên hệ..." />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Gửi liên hệ
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>
    </Row>
        </>
    )
}

export default Contact