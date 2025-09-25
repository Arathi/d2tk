import type { MenuProps } from 'antd';

export const items: MenuProps['items'] = [
  {
    key: 'item',
    label: '物品信息',
    type: 'group',
    children: [
      {
        key: 'item/base',
        label: <span style={{ color: '#ffffff' }}>基础装备</span>,
      },
      {
        key: 'item/magic',
        label: <span style={{ color: '#8080f3' }}>魔法装备</span>,
      },
      {
        key: 'item/rare',
        label: <span style={{ color: '#eeee75' }}>稀有装备</span>,
      },
      {
        key: 'item/set',
        label: <span style={{ color: '#00ff00' }}>成套装备</span>,
      },
      {
        key: 'item/unique',
        label: <span style={{ color: '#cbb87f' }}>独特装备</span>,
      },
      {
        key: 'item/rune',
        label: <span style={{ color: 'orange' }}>符文</span>,
      },
      {
        key: 'item/runewords',
        label: <span style={{ color: '#cbb87f' }}>符文之语</span>,
      },
      {
        key: 'item/crafted',
        label: <span style={{ color: 'orange' }}>手工制品</span>,
      },
    ],
  },
  {
    key: 'toolkit',
    label: '工具箱',
    type: 'group',
    children: [],
  },
];
