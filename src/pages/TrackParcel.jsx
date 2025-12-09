import { useState } from "react";
import { Input, Button, Card, Table, message } from "antd";
import { useNavigate } from "react-router-dom";

function mockFetchParcel(trackingNumber) {
  if (trackingNumber !== "TRK123") {
    return null;
  }

  return {
    trackingNumber: "TRK123",
    sender: "王小明",
    receiver: "陳大華",
    status: "配送中",
    events: [
      { key: 1, time: "2024-01-01 10:00", type: "已收件" },
      { key: 2, time: "2024-01-01 12:00", type: "轉運中心處理" },
      { key: 3, time: "2024-01-01 18:00", type: "配送中" },
    ],
  };
}

export default function TrackParcel() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [parcel, setParcel] = useState(null);
  const navigate = useNavigate();

  const searchParcel = () => {
    const result = mockFetchParcel(trackingNumber);

    if (!result) {
      message.error("查無此追蹤碼！");
      setParcel(null);
      return;
    }
    setParcel(result);
  };

  const columns = [
    { title: "時間", dataIndex: "time" },
    { title: "狀態", dataIndex: "type" },
  ];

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

      <h2>查詢包裹</h2>

      <Input
        placeholder="請輸入追蹤碼，例如 TRK123"
        value={trackingNumber}
        onChange={(e) => setTrackingNumber(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Button type="primary" onClick={searchParcel}>
        查詢
      </Button>

      {parcel && (
        <Card title="包裹資訊" style={{ marginTop: 24 }}>
          <p>追蹤碼：{parcel.trackingNumber}</p>
          <p>寄件人：{parcel.sender}</p>
          <p>收件人：{parcel.receiver}</p>
          <p>目前狀態：{parcel.status}</p>

          <h3 style={{ marginTop: 20 }}>物流事件</h3>
          <Table columns={columns} dataSource={parcel.events} pagination={false} />
        </Card>
      )}
    </div>
  );
}
