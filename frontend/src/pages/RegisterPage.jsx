import { useNavigate, Link } from "react-router-dom";
import { registerAPI } from "../util/api";
import {
  Form,
  Input,
  Button,
  Typography,
  Card,
  message,
  Divider,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  UserAddOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      const res = await registerAPI(values.name, values.email, values.password);
      if (res.EC === 0) {
        message.success("Registration successful! Please login.");
        navigate("/login");
      } else {
        message.error(res.EM);
      }
    } catch (error) {
      message.error(error?.EM || "Registration failed. Please try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        padding: 24,
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 440,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 20,
          backdropFilter: "blur(16px)",
        }}
        bodyStyle={{ padding: "40px 32px" }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <UserAddOutlined
            style={{ fontSize: 40, color: "#60a5fa", marginBottom: 12 }}
          />
          <Title level={2} style={{ color: "#fff", margin: 0 }}>
            Create Account
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.5)" }}>
            Sign up to get started
          </Text>
        </div>

        <Form
          form={form}
          name="register"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input
              prefix={
                <UserOutlined style={{ color: "rgba(255,255,255,0.3)" }} />
              }
              placeholder="Full Name"
              size="large"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 10,
                color: "#fff",
              }}
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input
              prefix={
                <MailOutlined style={{ color: "rgba(255,255,255,0.3)" }} />
              }
              placeholder="Email"
              size="large"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 10,
                color: "#fff",
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Please enter your password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password
              prefix={
                <LockOutlined style={{ color: "rgba(255,255,255,0.3)" }} />
              }
              placeholder="Password"
              size="large"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 10,
                color: "#fff",
              }}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 16 }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              style={{
                height: 48,
                borderRadius: 10,
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                border: "none",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Create Account
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <Text style={{ color: "rgba(255,255,255,0.4)" }}>or</Text>
        </Divider>

        <div style={{ textAlign: "center" }}>
          <Text style={{ color: "rgba(255,255,255,0.5)" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#a78bfa", fontWeight: 600 }}>
              Login here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;
