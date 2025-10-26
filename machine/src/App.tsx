import { Layout } from "antd";
import Sider from "./layout/Sider";

function App() {
  return (
    <Layout className="h-screen">
      <Sider />
      <Layout>
        <Layout.Content></Layout.Content>
      </Layout>
    </Layout>
  );
}

export default App;
