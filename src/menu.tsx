import type { MenuProps } from 'antd';

export const items: MenuProps['items'] = [
  {
    key: 'item',
    label: <span className="menu-item">物品信息</span>,
    type: 'group',
    children: [
      {
        key: 'item/base',
        label: <span className="menu-item quality base">基础装备</span>,
      },
      {
        key: 'item/magic',
        label: <span className="menu-item quality magic">魔法装备</span>,
      },
      {
        key: 'item/rare',
        label: <span className="menu-item quality rare">稀有装备</span>,
      },
      {
        key: 'item/set',
        label: <span className="menu-item quality set">成套装备</span>,
      },
      {
        key: 'item/unique',
        label: <span className="menu-item quality unique">独特装备</span>,
      },
      {
        key: 'item/rune',
        label: <span className="menu-item quality crafted">符文列表</span>,
      },
      {
        key: 'item/runewords',
        label: <span className="menu-item quality unique">符文之语</span>,
      },
      {
        key: 'item/crafted',
        label: <span className="menu-item quality crafted">手工制品</span>,
      },
    ],
  },
  {
    key: 'toolkit',
    label: <span className="menu-item">工具箱</span>,
    type: 'group',
    children: [
      {
        key: 'tool/drop',
        label: '掉落计算器',
        disabled: true,
      },
      {
        key: 'tool/skills',
        label: '技能模拟器',
        disabled: true,
      },
      {
        key: 'tool/monsters',
        label: '怪物信息',
        disabled: true,
      },
    ],
  },
];
