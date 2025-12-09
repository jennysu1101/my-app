import { Form, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function CreateCustomer() {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onSubmit = (values) => {
    console.log("送出資料:", values);
  };

  return (
    <div style={{ width: 400, margin: "50px auto" }}>
      {/* 返回主頁按鈕 */}
      <Button 
        type="default" 
        onClick={() => navigate("/")} 
        style={{ marginBottom: 16 }}
      >
        返回主頁
      </Button>

      <h2>新增客戶</h2>
      <Form form={form} onFinish={onSubmit}>
        <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="phone" label="電話" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="address" label="地址" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          建立
        </Button>
      </Form>
    </div>
  );
}
