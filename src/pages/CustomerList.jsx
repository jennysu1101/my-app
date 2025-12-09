import { Table, Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function CustomerList() {
  const navigate = useNavigate();

  // 假資料
  const data = [
    { key: "1", name: "王小明", phone: "0912345678" },
    { key: "2", name: "陳大華", phone: "0987654321" },
  ];

  const columns = [
    { title: "姓名", dataIndex: "name" },
    { title: "電話", dataIndex: "phone" },
  ];

  return (
    <div style={{ width: 600, margin: "40px auto" }}>
      <h2>客戶管理</h2>

      {/* 新增客戶按鈕 */}
      <Button
        type="primary"
        style={{ marginBottom: 16 }}
        onClick={() => navigate("/customer/create")}
      >
        新增客戶
      </Button>

      {/* 建立寄件按鈕（第二個） */}
      <Button
        type="default"
        style={{ marginLeft: 16 }}
        onClick={() => navigate("/parcel/create")}
      >
        建立寄件
      </Button>
     
      <Button
       type="default"
       style={{ marginLeft: 16 }}
       onClick={() => navigate("/parcel/track")}
      >
        查詢包裹
      </Button>

      <Button
      type="default"
      style={{ marginLeft: 16 }}
      onClick={() => navigate("/parcel/update")}
      >    
        更新配送狀態
      </Button>


      {/* 表格 */}
      <Table columns={columns} dataSource={data} style={{ marginTop: 20 }} />
    </div>
  );
}
