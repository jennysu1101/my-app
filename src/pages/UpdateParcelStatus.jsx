import { useState } from "react";
import { Input, Button, Select, Card, message, Form } from "antd";
import { useNavigate } from "react-router-dom";

const trackingEventTypes = [
  { value: "PICKUP", label: "已收件" },
  { value: "INBOUND_SCAN", label: "入庫掃描" },
  { value: "OUTBOUND_SCAN", label: "出庫掃描" },
  { value: "SORTING", label: "分貨處理" },
  { value: "OUT_FOR_DELIVERY", label: "配送中" },
  { value: "DELIVERED", label: "已送達" },
  { value: "EXCEPTION", label: "異常事件" },
];

export default function UpdateParcelStatus() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [parcel, setParcel] = useState(null);
  const navigate = useNavigate();

  function mockFetchParcel(trackingNumber) {
    if (trackingNumber !== "TRK123") return null;
    return {
      trackingNumber: "TRK123",
      sender: "王小明",
      receiver: "陳大華",
      status: "配送中",
    };
  }

  const searchParcel = () => {
    const result = mockFetchParcel(trackingNumber);
    if (!result) {
      message.error("查無此追蹤碼");
      setParcel(null);
      return;
    }
    setParcel(result);
  };

  const onFinish = (values) => {
    message.success("包裹狀態已更新！");
    console.log("TrackingEvent:", values);
  };

  return (
    <div style={{ width: 600, margin: "40px auto" }}>
      {/* 返回主頁按鈕 */}
      <Button 
        type="default" 
        onClick={() => navigate("/")} 
        style={{ marginBottom: 16 }}
      >
        返回主頁
      </Button>

      <h2>更新運送狀態</h2>

      <Input
        placeholder="請輸入追蹤碼，例如 TRK123"
        value={trackingNumber}
        onChange={(e) => setTrackingNumber(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Button type="primary" onClick={searchParcel}>
        查詢包裹
      </Button>

      {parcel && (
        <Card title="包裹資訊" style={{ marginTop: 24 }}>
          <p>追蹤碼：{parcel.trackingNumber}</p>
          <p>寄件人：{parcel.sender}</p>
          <p>收件人：{parcel.receiver}</p>
          <p>目前狀態：{parcel.status}</p>

          <h3 style={{ marginTop: 20 }}>新增物流事件</h3>

          <Form onFinish={onFinish} layout="vertical">
            <Form.Item label="新的配送狀態" name="eventType" rules={[{ required: true }]}>
              <Select options={trackingEventTypes} placeholder="請選擇狀態" />
            </Form.Item>

            <Form.Item label="備註" name="remarks">
              <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                更新狀態
              </Button>
            </Form.Item>
          </Form>
        </Card>
      )}
    </div>
  );
}
