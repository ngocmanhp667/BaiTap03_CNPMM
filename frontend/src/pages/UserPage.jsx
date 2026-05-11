import { useEffect, useState } from "react";
import { getUsersAPI } from "../util/api";
import { Table, Typography, Card, Tag, notification, Space } from "antd";
import { TeamOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsersAPI();
      if (res.EC === 0) {
        setUsers(res.data);
      } else {
        notification.error({ message: "Error", description: res.EM });
      }
    } catch (error) {
      notification.error({
        message: "Unauthorized",
        description: error?.EM || "You must be logged in to view this page.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const columns = [
    {
      title: "Name", dataIndex: "name", key: "name",
      render: (text) => <Text strong style={{ color: "#e2e8f0" }}>{text}</Text>,
    },
    {
      title: "Email", dataIndex: "email", key: "email",
      render: (text) => <Text style={{ color: "#94a3b8" }}>{text}</Text>,
    },
    {
      title: "Role", dataIndex: "role", key: "role",
      render: (role) => (
        <Tag color={role === "admin" ? "purple" : "blue"} style={{ borderRadius: 8, fontWeight: 600 }}>
          {role?.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Created At", dataIndex: "createdAt", key: "createdAt",
      render: (text) => (
        <Text style={{ color: "#64748b" }}>{text ? new Date(text).toLocaleDateString() : "-"}</Text>
      ),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <Space style={{ width: "100%", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <Title level={2} style={{ color: "#fff", margin: 0, display: "flex", alignItems: "center", gap: 12 }}>
              <TeamOutlined style={{ color: "#34d399" }} /> User Management
            </Title>
            <Text style={{ color: "rgba(255,255,255,0.5)" }}>All registered users</Text>
          </div>
        </Space>
        <Card style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden" }} bodyStyle={{ padding: 0 }}>
          <Table columns={columns} dataSource={users} rowKey="_id" loading={loading} pagination={{ pageSize: 10 }} className="dark-table" />
        </Card>
      </div>
    </div>
  );
};

export default UserPage;
