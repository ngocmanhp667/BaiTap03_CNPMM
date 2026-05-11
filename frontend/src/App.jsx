import { useContext, useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./components/context/auth.context";
import { getAccountAPI } from "./util/api";
import { Spin, Layout, Menu, Button, Typography, Space } from "antd";
import {
  HomeOutlined,
  LoginOutlined,
  UserAddOutlined,
  TeamOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

const { Header, Content } = Layout;
const { Text } = Typography;

const App = () => {
  const { auth, setAuth, appLoading, setAppLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const res = await getAccountAPI();
        if (res.EC === 0) {
          setAuth({
            isAuthenticated: true,
            user: { name: res.data.name, email: res.data.email },
          });
        }
      } catch (error) {
        // Token invalid or not present — stay unauthenticated
        setAuth({ isAuthenticated: false, user: { name: "", email: "" } });
      } finally {
        setAppLoading(false);
      }
    };
    fetchAccount();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setAuth({ isAuthenticated: false, user: { name: "", email: "" } });
    navigate("/");
  };

  if (appLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#0f0c29",
        }}
      >
        <Spin size="large" tip="Loading..." />
      </div>
    );
  }

  const menuItems = [
    { key: "home", icon: <HomeOutlined />, label: <Link to="/">Home</Link> },
    ...(!auth.isAuthenticated
      ? [
          { key: "login", icon: <LoginOutlined />, label: <Link to="/login">Login</Link> },
          { key: "register", icon: <UserAddOutlined />, label: <Link to="/register">Register</Link> },
        ]
      : []),
    { key: "users", icon: <TeamOutlined />, label: <Link to="/user">Users</Link> },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(15, 12, 41, 0.95)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "0 24px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          backdropFilter: "blur(12px)",
        }}
      >
        <Menu
          theme="dark"
          mode="horizontal"
          items={menuItems}
          style={{ background: "transparent", borderBottom: "none", flex: 1 }}
        />
        {auth.isAuthenticated && (
          <Space>
            <Text style={{ color: "#a78bfa" }}>Hi, {auth.user.name}</Text>
            <Button
              type="text"
              icon={<LogoutOutlined />}
              onClick={handleLogout}
              style={{ color: "#f87171" }}
            >
              Logout
            </Button>
          </Space>
        )}
      </Header>
      <Content style={{ background: "transparent" }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default App;
