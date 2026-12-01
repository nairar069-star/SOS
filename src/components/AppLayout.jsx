import { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PlayCircleOutlined,
  TrophyOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme, message } from 'antd';
import { BgColorsOutlined } from '@ant-design/icons';
import { useTheme } from '../hooks/useTheme';
import { palettes} from '../theme/palette'


const { Header, Sider, Content } = Layout;

export default function AppLayout({ user, locked = false, activeKey, onNavigate, onLogout, children }) {
  const [collapsed, setCollapsed] = useState(false);

  const { themeName, setThemeName } = useTheme();

  const [messageApi, contextHolder] = message.useMessage();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  const handleClick = ({ key }) => {
    if (key.startsWith('theme:')) {
      setThemeName(key.replace('theme:', ''));
      return;
    }
    if (locked) {
      messageApi.warning("U must Login silly :D")
      return;
    }
    if (key === 'logout') onLogout();
    else onNavigate(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {contextHolder}
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeKey, `theme:${themeName}`]}
          onClick={handleClick}
          items={[
            { key: 'play', icon: <PlayCircleOutlined />, label: 'Play' },
            { key: 'scores', icon: <TrophyOutlined />, label: 'Scores' },

            { key: 'theme',
              icon: <BgColorsOutlined />,
              label: 'Theme',
              children: Object.entries(palettes).map(([name, p ]) => ({
                key: `theme:${name}`,
                label: p.label,
              })),
            },

            ...(locked ? [] : [{ key: 'logout', icon: <LogoutOutlined />, label: 'Logout' }]),
          ]}
        />
      </Sider>

      <Layout>
        <Content style={{ margin: 0, padding: 0, background: colorBgContainer, borderRadius: borderRadiusLG }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}