import type { SelectProps, TableProps } from 'antd';
import { Button, Flex, Select, Table } from 'antd';
import { useMemo, useState } from 'react';

import armors from '@/data/armor.json';
import chi from '@/data/localestrings-chi.json';
import eng from '@/data/localestrings-eng.json';
import weapons from '@/data/weapons.json';
import type {
  ArmorAttributes,
  EquipmentAttributes,
  EquipmentType,
  ExtraAttributes,
  WeaponAttributes,
} from '@/domains/ItemData';

import './index.less';

type Language = Record<string, string>;
type Armor = ArmorAttributes & ExtraAttributes;
type Weapon = WeaponAttributes & ExtraAttributes;

const ItemTypeNames: Record<EquipmentType, string> = {
  tors: '护甲',
  phlm: '野蛮人头盔',
  helm: '头盔',
  shie: '盾牌',
  circ: '头环',
  pelt: '德鲁伊头盔',
  boot: '鞋子',
  glov: '手套',
  belt: '腰带',
  head: '头颅',
  ashd: '圣骑士盾牌',
  axe: '斧头',
  swor: '剑',
  staf: '法杖',
  bow: '弓',
  xbow: '弩',
  h2h2: '拳刃(2)',
  taxe: '投掷斧',
  tkni: '投掷飞刀',
  knif: '匕首',
  spea: '矛',
  wand: '魔杖',
  club: '棍棒',
  mace: '钉头锤',
  jave: '标枪',
  hamm: '锤',
  pole: '长柄武器',
  scep: '权杖',
  h2h: '拳刃(1)',
  abow: '亚马逊弓',
  aspe: '亚马逊矛',
  ajav: '亚马逊标枪',
  tpot: '炸药',
  orb: '法珠',
};

const Page = () => {
  const [type, setType] = useState<string>();
  const chinese = chi as Language;
  const english = eng as Language;

  const typeOptions: SelectProps['options'] = [];
  for (const key in ItemTypeNames) {
    const name = ItemTypeNames[key as EquipmentType];
    typeOptions.push({
      value: key,
      label: name,
    });
  }

  const columns: TableProps['columns'] = [
    // {
    //   key: 'texture',
    //   title: '',
    //   width: 128,
    //   render: (_, item) => {
    //     const src = 'https://static.d2r.world/img/items/base/ancient_armor.jpg';
    //     return (
    //       <Flex
    //         justify="center"
    //         align="center"
    //         style={{ backgroundColor: '#252525' }}
    //       >
    //         <Image width={105} src={src} />
    //       </Flex>
    //     );
    //   },
    // },
    {
      key: 'code',
      title: <Flex className="column-name">代码</Flex>,
      dataIndex: 'code',
      width: 64,
      render: (code, item) => {
        return (
          <Flex justify="center" align="center">
            {code}
          </Flex>
        );
      },
    },
    {
      key: 'type',
      title: <Flex className="column-name">类型</Flex>,
      dataIndex: 'type',
      render: (type) => {
        const name = ItemTypeNames[type as EquipmentType];
        const color = name === undefined ? 'red' : undefined;
        return (
          <Flex justify="center" align="center" style={{ color }}>
            {name ?? type}
          </Flex>
        );
      },
    },
    {
      key: 'name',
      title: <Flex className="column-name">名称</Flex>,
      render: (_, item) => {
        const chineseName = chinese[item.code];
        const englishName = english[item.code];
        return (
          <Flex vertical justify="center" align="center" style={{ padding: 4 }}>
            <span>{chineseName}</span>
            <span>({englishName})</span>
          </Flex>
        );
      },
    },
    // {
    //   key: 'def',
    //   title: <Flex className="column-name">防御</Flex>,
    //   render: (_, item) => {
    //     return (
    //       <Flex justify="center" align="center">
    //         {item.minac} - {item.maxac}
    //       </Flex>
    //     );
    //   },
    // },
    {
      key: 'req-level',
      title: <Flex className="column-name">需要等级</Flex>,
      dataIndex: 'levelreq',
      width: 75,
      render: (level) => {
        let text = '-';
        if (level > 0) {
          text = `${level}`;
        }
        return (
          <Flex justify="center" align="center">
            {text}
          </Flex>
        );
      },
    },
    {
      key: 'req-str',
      title: <Flex className="column-name">需要力量</Flex>,
      dataIndex: 'reqstr',
      width: 75,
      render: (str) => {
        let text = '-';
        if (str > 0) {
          text = `${str}`;
        }
        return (
          <Flex justify="center" align="center">
            {text}
          </Flex>
        );
      },
    },
    {
      key: 'req-dex',
      title: <Flex className="column-name">需要敏捷</Flex>,
      dataIndex: 'reqdex',
      width: 75,
      render: (dex) => {
        let text = '-';
        if (dex > 0) {
          text = `${dex}`;
        }
        return (
          <Flex justify="center" align="center">
            {text}
          </Flex>
        );
      },
    },
    {
      key: 'durability',
      title: <Flex className="column-name">耐久度</Flex>,
      dataIndex: 'durability',
      width: 64,
      render: (_, item) => {
        const { durability } = item;
        // console.info('item = ', item);
        let text = '-';
        if (durability > 0) {
          text = `${durability}`;
        }

        return (
          <Flex justify="center" align="center">
            {text}
          </Flex>
        );
      },
    },
    // {
    //   key: 'sockets',
    //   title: <Flex className="column-name">嵌孔</Flex>,
    //   dataIndex: 'gemsockets',
    //   render: (sockets) => {
    //     return (
    //       <Flex justify="center" align="center">
    //         {sockets}
    //       </Flex>
    //     );
    //   },
    // },
    {
      key: 'qlvl',
      title: <Flex className="column-name">物品等级</Flex>,
      dataIndex: 'level',
      width: 75,
      render: (qlvl) => {
        return (
          <Flex justify="center" align="center">
            {qlvl}
          </Flex>
        );
      },
    },
    {
      key: 'size',
      title: <Flex className="column-name">大小</Flex>,
      width: 64,
      render: (_, item) => {
        return (
          <Flex justify="center" align="center">
            {item.invwidth} x {item.invheight}
          </Flex>
        );
      },
    },
    {
      key: 'grade',
      title: <Flex className="column-name"></Flex>,
      width: 72,
      render: (_, item) => {
        let text = '其他';
        let color = 'gray';

        if (item.code === item.normcode) {
          text = '普通';
          color = 'white';
        } else if (item.code === item.ubercode) {
          text = '扩展';
          color = 'blue';
        } else if (item.code === item.ultracode) {
          text = '精华';
          color = 'yellow';
        }

        return (
          <Flex justify="center" align="center" style={{ color }}>
            {text}
          </Flex>
        );
      },
    },
  ];

  const dataSource = useMemo(() => {
    const list: EquipmentAttributes[] = [];

    // const armorTypeSet = new Set<string>();
    // const weaponTypeSet = new Set<string>();

    for (const key in armors) {
      // @ts-ignore
      const armor = armors[key] as Armor;
      // armorTypeSet.add(armor.type as string);
      list.push(armor);
    }

    for (const key in weapons) {
      // @ts-ignore
      const weapon = weapons[key] as Weapon;
      // weaponTypeSet.add(weapon.type as string);
      list.push(weapon);
    }

    // const armorTypeList = [...armorTypeSet];
    // console.info(
    //   'type ArmorType = ',
    //   armorTypeList.map((it) => `"${it}"`).join(' | '),
    // );

    // const weaponTypeList = [...weaponTypeSet];
    // console.info(
    //   'type WeaponType = ',
    //   weaponTypeList.map((it) => `"${it}"`).join(' | '),
    // );

    function filter(equip: EquipmentAttributes): boolean {
      if (type === undefined) return true;
      if (type === equip.type) return true;
      return false;
    }

    return list.filter((it) => filter(it));
  }, [type]);

  return (
    <Flex justify="center">
      <Flex vertical style={{ width: 1024 }} gap={8}>
        <Flex align="center" gap={8}>
          <div style={{ width: 5, height: 32, backgroundColor: '#ff0000' }} />
          <h2 className="quality base">基础装备</h2>
        </Flex>
        <Flex align="center" gap={8}>
          类型：
          <Select
            placeholder="请选择类型"
            options={typeOptions}
            value={type}
            style={{ width: 160 }}
            onChange={(value) => setType(value)}
            allowClear
          />
          <Flex justify="end" flex={1}>
            <Button
              variant="solid"
              color="primary"
              onClick={() => {
                //
              }}
            >
              导出
            </Button>
          </Flex>
        </Flex>
        <Table
          className="d2tk-table"
          columns={columns}
          dataSource={dataSource}
          size="small"
          pagination={false}
          rowKey={'code'}
        />
      </Flex>
    </Flex>
  );
};

export default Page;
