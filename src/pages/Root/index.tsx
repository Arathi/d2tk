import { Flex, Image, Layout, Menu } from 'antd';
import { Outlet, useNavigate } from 'react-router';
import { items } from '../../menu';

import './index.less';

const Logo = () => {
  return <Flex style={{ height: 64 }}>D2TK</Flex>;
};

const Page = () => {
  const navigate = useNavigate();

  return (
    <Layout className="root-layout">
      <Layout.Sider collapsible={true}>
        <Logo />
        <Menu
          items={items}
          theme="dark"
          mode="inline"
          onClick={(info) => {
            console.info("点击菜单项", info);
            navigate(info.key);
          }}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Header></Layout.Header>
        <Layout.Content>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export default Page;
