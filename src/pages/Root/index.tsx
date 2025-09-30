import { Layout, Menu } from 'antd';
import { Outlet, useNavigate } from 'react-router';
import Logo from '../../components/Logo';
import { items } from '../../menu';

import './index.less';
import { useState } from 'react';

const Page = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  return (
    <Layout className="root-layout">
      <Layout.Sider
        className="root-sider"
        collapsible={false}
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <Logo collapsed={collapsed} />
        <Menu
          items={items}
          theme="dark"
          mode="inline"
          onClick={(info) => {
            console.info('点击菜单项', info);
            navigate(info.key);
          }}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Content className="root-content">
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export default Page;
