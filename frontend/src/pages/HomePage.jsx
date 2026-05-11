import { useContext } from "react";
import { AuthContext } from "../components/context/auth.context";
import { Link } from "react-router-dom";
import { Typography, Button, Space, Card, Row, Col } from "antd";
import {
  UserOutlined,
  LoginOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

const HomePage = () => {
  const { auth } = useContext(AuthContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        padding: "60px 24px",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        {/* Hero Section */}
        <SafetyCertificateOutlined
          style={{ fontSize: 64, color: "#7c3aed", marginBottom: 16 }}
        />
        <Title
          level={1}
          style={{
            color: "#fff",
            fontSize: 48,
            fontWeight: 800,
            marginBottom: 8,
            background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Fullstack Auth App
        </Title>
        <Paragraph
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 18,
            maxWidth: 600,
            margin: "0 auto 40px",
          }}
        >
          A complete authentication system built with Express.js, MongoDB, React
          &amp; Ant Design. Register, login, and manage users with JWT-secured
          endpoints.
        </Paragraph>

        {/* Auth Status */}
        {auth.isAuthenticated ? (
          <Card
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 16,
              marginBottom: 40,
            }}
          >
            <Space direction="vertical" size={4}>
              <Text style={{ color: "#a78bfa", fontSize: 14 }}>
                Logged in as
              </Text>
              <Title level={3} style={{ color: "#fff", margin: 0 }}>
                👋 Welcome back, {auth.user.name}!
              </Title>
              <Text style={{ color: "rgba(255,255,255,0.5)" }}>
                {auth.user.email}
              </Text>
            </Space>
          </Card>
        ) : (
          <Card
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16,
              marginBottom: 40,
            }}
          >
            <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 16 }}>
              You are not logged in. Please register or login to get started.
            </Text>
          </Card>
        )}

        {/* Navigation Cards */}
        <Row gutter={[20, 20]} justify="center">
          <Col xs={24} sm={8}>
            <Link to="/login">
              <Card
                hoverable
                style={{
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.3)",
                  borderRadius: 16,
                  height: "100%",
                }}
                bodyStyle={{ textAlign: "center", padding: 24 }}
              >
                <LoginOutlined
                  style={{ fontSize: 36, color: "#a78bfa", marginBottom: 12 }}
                />
                <Title level={4} style={{ color: "#fff", margin: 0 }}>
                  Login
                </Title>
                <Text style={{ color: "rgba(255,255,255,0.5)" }}>
                  Sign in to your account
                </Text>
              </Card>
            </Link>
          </Col>
          <Col xs={24} sm={8}>
            <Link to="/register">
              <Card
                hoverable
                style={{
                  background: "rgba(96,165,250,0.15)",
                  border: "1px solid rgba(96,165,250,0.3)",
                  borderRadius: 16,
                  height: "100%",
                }}
                bodyStyle={{ textAlign: "center", padding: 24 }}
              >
                <UserOutlined
                  style={{ fontSize: 36, color: "#60a5fa", marginBottom: 12 }}
                />
                <Title level={4} style={{ color: "#fff", margin: 0 }}>
                  Register
                </Title>
                <Text style={{ color: "rgba(255,255,255,0.5)" }}>
                  Create a new account
                </Text>
              </Card>
            </Link>
          </Col>
          <Col xs={24} sm={8}>
            <Link to="/user">
              <Card
                hoverable
                style={{
                  background: "rgba(52,211,153,0.15)",
                  border: "1px solid rgba(52,211,153,0.3)",
                  borderRadius: 16,
                  height: "100%",
                }}
                bodyStyle={{ textAlign: "center", padding: 24 }}
              >
                <TeamOutlined
                  style={{ fontSize: 36, color: "#34d399", marginBottom: 12 }}
                />
                <Title level={4} style={{ color: "#fff", margin: 0 }}>
                  Users
                </Title>
                <Text style={{ color: "rgba(255,255,255,0.5)" }}>
                  View all registered users
                </Text>
              </Card>
            </Link>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default HomePage;
