import { Layout, Menu, Button } from "antd";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";
const { Header, Sider, Content } = Layout;

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { auth, logout } = useAuth();

  const role = auth?.user?.role;

  const items = [];

  if (role === "SUPER_ADMIN") {
    items.push({
      key: "/organizations",

      label: "Organizations",
    });
  }

  if (role === "ORG_ADMIN") {
    items.push({
      key: "/feature-flags",

      label: "Feature Flags",
    });
  }

  return (
    <Layout
      style={{
        minHeight: "100vh",
      }}
    >
      <Sider>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            display: "flex",

            justifyContent: "space-between",

            color: "#fff",
          }}
        >
          <div>Feature Flag System</div>

          <Button
            danger
            onClick={() => {
              logout();

              navigate("/");
            }}
          >
            Logout
          </Button>
        </Header>

        <Content
          style={{
            padding: 20,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
