import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../components/context/auth.context";
import { loginAPI } from "../util/api";
import {
  Form,
  Input,
  Button,
  Typography,
  Card,
  message,
  Divider,
} from "antd";
import { MailOutlined, LockOutlined, LoginOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const LoginPage = () => {
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      const res = await loginAPI(values.email, values.password);
      if (res.EC === 0) {
        // Save token
        localStorage.setItem("access_token", res.access_token);

        // Update auth context
        setAuth({
          isAuthenticated: true,
          user: {
            name: res.user.name,
            email: res.user.email,
          },
        });

        message.success("Login successful!");
        navigate("/");
      } else {
        message.error(res.EM);
      }
    } catch (error) {
      message.error(error?.EM || "Login failed. Please try again.");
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
          <LoginOutlined
            style={{ fontSize: 40, color: "#a78bfa", marginBottom: 12 }}
          />
          <Title level={2} style={{ color: "#fff", margin: 0 }}>
            Welcome Back
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.5)" }}>
            Sign in to your account
          </Text>
        </div>

        <Form
          form={form}
          name="login"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: "rgba(255,255,255,0.3)" }} />}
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
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "rgba(255,255,255,0.3)" }} />}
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
                background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                border: "none",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <Text style={{ color: "rgba(255,255,255,0.4)" }}>or</Text>
        </Divider>

        <div style={{ textAlign: "center" }}>
          <Text style={{ color: "rgba(255,255,255,0.5)" }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{ color: "#a78bfa", fontWeight: 600 }}
            >
              Register here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
