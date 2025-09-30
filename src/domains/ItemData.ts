/**
 * 武器类型
 */
export type WeaponType =
  | 'axe'
  | 'swor'
  | 'staf'
  | 'bow'
  | 'xbow'
  | 'h2h2'
  | 'taxe'
  | 'tkni'
  | 'knif'
  | 'spea'
  | 'wand'
  | 'club'
  | 'mace'
  | 'jave'
  | 'hamm'
  | 'pole'
  | 'scep'
  | 'h2h'
  | 'abow'
  | 'aspe'
  | 'ajav'
  | 'tpot'
  | 'orb';
export const WEAPON_TYPES = [
  'axe',
  'swor',
  'staf',
  'bow',
  'xbow',
  'h2h2',
  'taxe',
  'tkni',
  'knif',
  'spea',
  'wand',
  'club',
  'mace',
  'jave',
  'hamm',
  'pole',
  'scep',
  'h2h',
  'abow',
  'aspe',
  'ajav',
  'tpot',
  'orb',
];

/**
 * 护甲类型
 */
export type ArmorType =
  | 'tors'
  | 'phlm'
  | 'helm'
  | 'shie'
  | 'circ'
  | 'pelt'
  | 'belt'
  | 'boot'
  | 'glov'
  | 'head'
  | 'ashd';
export const ARMOR_TYPES = [
  'tors',
  'phlm',
  'helm',
  'shie',
  'circ',
  'pelt',
  'belt',
  'boot',
  'glov',
  'head',
  'ashd',
];

/**
 * 装备类型（武器+护甲）
 */
export type EquipmentType = WeaponType | ArmorType;
export const EQUIPMENT_TYPES = [...WEAPON_TYPES, ...ARMOR_TYPES];

/**
 * 物品类型（装备+其他）
 */
export type ItemType = EquipmentType | string;

/**
 * 基础物品属性
 */
export type BaseItemAttributes = {
  /**
   * 名称（内部）
   */
  name: string;

  /**
   * 类型
   */
  type: ItemType;

  /**
   * 物品代码
   */
  code: string;

  /**
   * 名称（i18n键）
   */
  namestr: string;

  /**
   * 稀有度
   */
  rarity: number;

  /**
   * 物品等级（qlvl）
   */
  level: number;

  /**
   * 价格
   */
  cost: number;

  /**
   * 赌博价格
   */
  'gamble cost': number;

  /**
   * ?
   */
  component: number;

  /**
   * 宽度
   */
  invwidth: number;

  /**
   * 高度
   */
  invheight: number;

  /**
   * 最大孔数
   */
  gemsockets: number;
};

/**
 * 装备属性
 */
export type EquipmentAttributes = BaseItemAttributes & {
  /**
   * 装备类型
   */
  type: EquipmentType;

  /**
   * 耐久度
   */
  durability: number;

  /**
   * 是否没有耐久度
   */
  nodurability?: number;

  /**
   * 力量需求
   */
  reqstr: number;

  /**
   * 等级需求
   */
  levelreq: number;

  /**
   * 普通级物品代码
   */
  normcode: string;

  /**
   * 扩展级物品代码
   */
  ubercode: string;

  /**
   * 精华级物品代码
   */
  ultracode: string;
};

/**
 * 护甲属性
 */
export type ArmorAttributes = EquipmentAttributes & {
  /**
   * 护甲类型
   */
  type: ArmorType;

  /**
   * 最小防御
   */
  minac: number;

  /**
   * 最大防御
   */
  maxac: number;
};

/**
 * 武器属性
 */
export type WeaponAttributes = EquipmentAttributes & {
  /**
   * 武器类型
   */
  type: WeaponType;

  /**
   * 最小伤害
   */
  mindam: number;

  /**
   * 最大伤害
   */
  maxdam: number;
};

export type ExtraAttributes = Record<string, string | number>;
