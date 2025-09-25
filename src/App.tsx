import { ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "./routes";
import theme from "./theme";

const App = () => {
  const router = createBrowserRouter(routes);
  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
};

export default App;
