import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  components: {
    Menu: {
      darkItemSelectedBg: 'rgba(255, 255, 255, 0.25)',
    },
    Layout: {
      triggerBg: '#001529',
    },
    Table: {
      borderColor: '#252525',
      headerBg: '#252525',
      headerColor: '#fafafa',
      rowHoverBg: '#151515',
      colorBgContainer: '#000000',
      colorText: '#ffffff',
      cellPaddingInlineSM: 0,
      cellPaddingBlockSM: 0,
      headerSplitColor: '#151515',
    },
  },
};

export default theme;
