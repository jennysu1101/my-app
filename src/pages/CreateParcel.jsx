import { Form, Input, InputNumber, Button, Select, message } from "antd";
import { useNavigate } from "react-router-dom";

export default function CreateParcel() {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const calculateCharge = (values) => {
    const base = 60;
    const weightFee = values.weight * 10;
    const distanceFee = values.distance * 2;
    return base + weightFee + distanceFee;
  };

  const onFinish = (values) => {
    const chargeAmount = calculateCharge(values);
    const trackingNumber = "TRK" + Math.floor(Math.random() * 1000000);

    message.success(
      `寄件建立成功！追蹤碼：${trackingNumber}，運費：${chargeAmount} 元`
    );

    console.log("送出的包裹資料：", {
      ...values,
      chargeAmount,
      trackingNumber,
    });
  };

  return (
    <div style={{ width: 500, margin: "40px auto" }}>
      {/* 返回主頁按鈕 */}
      <Button 
        type="default" 
        onClick={() => navigate("/")} 
        style={{ marginBottom: 16 }}
      >
        返回主頁
      </Button>

      <h2>建立寄件</h2>

      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item label="寄件人姓名" name="sender" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="收件人姓名" name="receiver" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="重量 (kg)" name="weight" rules={[{ required: true }]}>
          <InputNumber min={0.1} style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item label="距離 (公里)" name="distance" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: "100%" }} />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          建立寄件
        </Button>
      </Form>
    </div>
  );
}
