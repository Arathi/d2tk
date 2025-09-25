import type { ThemeConfig } from 'antd';
import { theme } from 'antd';

const customTheme: ThemeConfig = {
  components: {
    Menu: {
      darkItemSelectedBg: '#666666',
    },
  },
};

export default customTheme;
