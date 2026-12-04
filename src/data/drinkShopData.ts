export type DrinkStationId =
  | 'cup'
  | 'ice'
  | 'coffee'
  | 'blender'
  | 'tea-classic'
  | 'tea-matcha'
  | 'tea-taro'
  | 'tea-peach'
  | 'fruit-strawberry'
  | 'fruit-mango'
  | 'fruit-peach'
  | 'fruit-orange'
  | 'fruit-avocado'
  | 'topping-boba'
  | 'topping-jelly'
  | 'topping-pudding'
  | 'topping-cheese'
  | 'lid'
  | 'straw'
  | 'bag'
  | 'serve';

export type TeaFlavorId = 'tea-classic' | 'tea-matcha' | 'tea-taro' | 'tea-peach';
export type FruitKindId =
  | 'fruit-strawberry'
  | 'fruit-mango'
  | 'fruit-peach'
  | 'fruit-orange'
  | 'fruit-avocado';
export type ToppingKindId =
  | 'topping-boba'
  | 'topping-jelly'
  | 'topping-pudding'
  | 'topping-cheese';

export interface DrinkStep {
  stationId: DrinkStationId;
  instruction: string;
  shortLabel: string;
}

export interface DrinkRecipe {
  id: string;
  name: string;
  category: 'tea' | 'smoothie' | 'coffee';
  basePrice: number;
  patienceSec: number;
  liquidColor: string;
  liquidHighlight: string;
  strawColor: string;
  badgeText: string;
  fruitKind?: FruitKindId;
  teaFlavor?: TeaFlavorId;
  toppingKind: ToppingKindId;
  steps: DrinkStep[];
}

export interface DrinkCustomerProfile {
  id: string;
  name: string;
  hairColor: string;
  shirtColor: string;
  accentColor: string;
  skinColor: string;
  style: 'bob' | 'spiky' | 'twin' | 'glasses' | 'beret' | 'ponytail';
  happyQuote: string;
  impatientQuote: string;
}

export interface TeaTapMeta {
  id: TeaFlavorId;
  name: string;
  shortName: string;
  liquidHex: string;
  tankHex: string;
  badgeBg: string;
  signLabel: string;
}

export interface FruitBasketItemMeta {
  id: FruitKindId;
  name: string;
  colorHex: string;
  bgTint: string;
}

export interface ToppingTrayItemMeta {
  id: ToppingKindId;
  name: string;
  shortName: string;
  colorHex: string;
  bgTint: string;
}

export interface DrinkShopSessionState {
  sessionRevenue: number;
  sessionPoints: number;
  cupsServed: number;
  bestCombo: number;
}

export const INITIAL_DRINK_SHOP_STATE: DrinkShopSessionState = {
  sessionRevenue: 0,
  sessionPoints: 0,
  cupsServed: 0,
  bestCombo: 0,
};

export const TEA_TAP_METAS: TeaTapMeta[] = [
  {
    id: 'tea-classic',
    name: 'Trà Sữa Truyền Thống',
    shortName: 'Truyền Thống',
    liquidHex: '#D99B66',
    tankHex: '#C6824B',
    badgeBg: '#FEF3C7',
    signLabel: 'Hồng Trà',
  },
  {
    id: 'tea-matcha',
    name: 'Trà Sữa Matcha',
    shortName: 'Matcha',
    liquidHex: '#65C466',
    tankHex: '#43A047',
    badgeBg: '#DCFCE7',
    signLabel: 'Matcha',
  },
  {
    id: 'tea-taro',
    name: 'Trà Sữa Khoai Môn',
    shortName: 'Khoai Môn',
    liquidHex: '#B794F4',
    tankHex: '#9368E0',
    badgeBg: '#F3E8FF',
    signLabel: 'Khoai Môn',
  },
  {
    id: 'tea-peach',
    name: 'Trà Đào Nhiệt Đới',
    shortName: 'Trà Đào',
    liquidHex: '#FB923C',
    tankHex: '#EA580C',
    badgeBg: '#FFEDD5',
    signLabel: 'Trà Đào',
  },
];

export const FRUIT_BASKET_METAS: FruitBasketItemMeta[] = [
  { id: 'fruit-strawberry', name: 'Dâu', colorHex: '#F43F5E', bgTint: '#FFE4E6' },
  { id: 'fruit-mango', name: 'Xoài', colorHex: '#F59E0B', bgTint: '#FEF3C7' },
  { id: 'fruit-peach', name: 'Đào', colorHex: '#FB7185', bgTint: '#FFEDD5' },
  { id: 'fruit-orange', name: 'Cam', colorHex: '#EA580C', bgTint: '#FFEDD5' },
  { id: 'fruit-avocado', name: 'Bơ', colorHex: '#65A30D', bgTint: '#ECFCCB' },
];

export const TOPPING_TRAY_METAS: ToppingTrayItemMeta[] = [
  {
    id: 'topping-boba',
    name: 'Trân châu đen',
    shortName: 'Trân châu',
    colorHex: '#3B2314',
    bgTint: '#FDE68A',
  },
  {
    id: 'topping-jelly',
    name: 'Thạch trái cây',
    shortName: 'Thạch',
    colorHex: '#EC4899',
    bgTint: '#FCE7F3',
  },
  {
    id: 'topping-pudding',
    name: 'Pudding trứng',
    shortName: 'Pudding',
    colorHex: '#FBBF24',
    bgTint: '#FEF9C3',
  },
  {
    id: 'topping-cheese',
    name: 'Kem Cheese',
    shortName: 'Kem Cheese',
    colorHex: '#FFFBEB',
    bgTint: '#E0F2FE',
  },
];

export const DRINK_CUSTOMERS: DrinkCustomerProfile[] = [
  {
    id: 'cust-linh',
    name: 'Bé Mây',
    hairColor: '#4C1D95',
    shirtColor: '#F472B6',
    accentColor: '#FDE047',
    skinColor: '#FDE2C8',
    style: 'twin',
    happyQuote: 'Ngon xuất sắc luôn!',
    impatientQuote: 'Mình hơi vội chút xíu...',
  },
  {
    id: 'cust-minh',
    name: 'Anh Khoa',
    hairColor: '#1E293B',
    shirtColor: '#38BDF8',
    accentColor: '#0EA5E9',
    skinColor: '#F8D4B4',
    style: 'glasses',
    happyQuote: 'Chuẩn vị quán ruột!',
    impatientQuote: 'Sắp tới giờ họp rồi bạn ơi!',
  },
  {
    id: 'cust-vy',
    name: 'Chị Đào',
    hairColor: '#9A3412',
    shirtColor: '#FB923C',
    accentColor: '#FEF08A',
    skinColor: '#FDE7D4',
    style: 'beret',
    happyQuote: 'Ly nước xinh xỉu!',
    impatientQuote: 'Chờ lâu quá mất ngon mất...',
  },
  {
    id: 'cust-huy',
    name: 'Bảo Nam',
    hairColor: '#0F172A',
    shirtColor: '#10B981',
    accentColor: '#A7F3D0',
    skinColor: '#F5CBB0',
    style: 'spiky',
    happyQuote: 'Quá đã cơn khát!',
    impatientQuote: 'Nhanh tay giúp mình nhé!',
  },
  {
    id: 'cust-nhi',
    name: 'Tiểu Bạch',
    hairColor: '#312E81',
    shirtColor: '#A855F7',
    accentColor: '#99F6E4',
    skinColor: '#FFE8D6',
    style: 'bob',
    happyQuote: 'Ngọt dịu đúng gu Tần Nhi!',
    impatientQuote: 'Bụng đói meo luôn rồi nè...',
  },
  {
    id: 'cust-an',
    name: 'Hạ Vy',
    hairColor: '#7C2D12',
    shirtColor: '#F43F5E',
    accentColor: '#FBCFE8',
    skinColor: '#FDE4CF',
    style: 'ponytail',
    happyQuote: 'Đỉnh nóc, lần sau ghé tiếp!',
    impatientQuote: 'Xe đang chờ ngoài cửa đó!',
  },
];

function buildSteps(
  prepSteps: DrinkStep[],
  toppingStep: DrinkStep
): DrinkStep[] {
  return [
    { stationId: 'cup', instruction: 'Chạm Dàn Cốc để lấy ly', shortLabel: 'Lấy cốc' },
    { stationId: 'ice', instruction: 'Chạm Thùng Đá để thêm đá viên', shortLabel: 'Thêm đá' },
    ...prepSteps,
    toppingStep,
    { stationId: 'lid', instruction: 'Chạm Nắp Ly để đậy nắp', shortLabel: 'Đậy nắp' },
    { stationId: 'straw', instruction: 'Chạm Ống Hút để cắm ống hút', shortLabel: 'Ống hút' },
    { stationId: 'bag', instruction: 'Chạm Bịch Đựng để đóng gói', shortLabel: 'Đóng bịch' },
    { stationId: 'serve', instruction: 'Chạm vào Khách để giao ly nước!', shortLabel: 'Giao khách' },
  ];
}

export const DRINK_RECIPES: DrinkRecipe[] = [
  {
    id: 'classic-boba',
    name: 'Trà Sữa Trân Châu',
    category: 'tea',
    basePrice: 15,
    patienceSec: 38,
    liquidColor: '#D99B66',
    liquidHighlight: '#F3C99F',
    strawColor: '#7C2D12',
    badgeText: 'Hồng Trà · Trân châu',
    teaFlavor: 'tea-classic',
    toppingKind: 'topping-boba',
    steps: buildSteps(
      [
        {
          stationId: 'tea-classic',
          instruction: 'Gạt vòi Trà Sữa Truyền Thống',
          shortLabel: 'Rót trà sữa',
        },
      ],
      {
        stationId: 'topping-boba',
        instruction: 'Thêm Trân Châu Đen từ khay topping',
        shortLabel: 'Trân châu',
      }
    ),
  },
  {
    id: 'matcha-cheese',
    name: 'Matcha Kem Cheese',
    category: 'tea',
    basePrice: 18,
    patienceSec: 38,
    liquidColor: '#65C466',
    liquidHighlight: '#A7F3A8',
    strawColor: '#15803D',
    badgeText: 'Matcha · Kem Cheese',
    teaFlavor: 'tea-matcha',
    toppingKind: 'topping-cheese',
    steps: buildSteps(
      [
        {
          stationId: 'tea-matcha',
          instruction: 'Gạt vòi Trà Sữa Matcha',
          shortLabel: 'Rót Matcha',
        },
      ],
      {
        stationId: 'topping-cheese',
        instruction: 'Phủ Kem Cheese béo mịn',
        shortLabel: 'Kem Cheese',
      }
    ),
  },
  {
    id: 'taro-pudding',
    name: 'Khoai Môn Pudding',
    category: 'tea',
    basePrice: 17,
    patienceSec: 38,
    liquidColor: '#B794F4',
    liquidHighlight: '#DDD6FE',
    strawColor: '#7E22CE',
    badgeText: 'Khoai Môn · Pudding',
    teaFlavor: 'tea-taro',
    toppingKind: 'topping-pudding',
    steps: buildSteps(
      [
        {
          stationId: 'tea-taro',
          instruction: 'Gạt vòi Trà Sữa Khoai Môn',
          shortLabel: 'Rót Khoai Môn',
        },
      ],
      {
        stationId: 'topping-pudding',
        instruction: 'Thêm Pudding Trứng vàng óng',
        shortLabel: 'Pudding',
      }
    ),
  },
  {
    id: 'peach-tea-jelly',
    name: 'Trà Đào Thạch Sắc',
    category: 'tea',
    basePrice: 16,
    patienceSec: 38,
    liquidColor: '#FB923C',
    liquidHighlight: '#FED7AA',
    strawColor: '#EA580C',
    badgeText: 'Trà Đào · Thạch',
    teaFlavor: 'tea-peach',
    toppingKind: 'topping-jelly',
    steps: buildSteps(
      [
        {
          stationId: 'tea-peach',
          instruction: 'Gạt vòi Trà Đào Nhiệt Đới',
          shortLabel: 'Rót Trà Đào',
        },
      ],
      {
        stationId: 'topping-jelly',
        instruction: 'Thêm Thạch Trái Cây giòn mát',
        shortLabel: 'Thạch',
      }
    ),
  },
  {
    id: 'strawberry-smoothie',
    name: 'Sinh Tố Dâu Kem Cheese',
    category: 'smoothie',
    basePrice: 20,
    patienceSec: 42,
    liquidColor: '#FB7185',
    liquidHighlight: '#FECDD3',
    strawColor: '#E11D48',
    badgeText: 'Dâu · Máy Xay · Cheese',
    fruitKind: 'fruit-strawberry',
    toppingKind: 'topping-cheese',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-strawberry',
          instruction: 'Chọn Dâu Tây trong rổ trái cây',
          shortLabel: 'Lấy Dâu',
        },
        {
          stationId: 'blender',
          instruction: 'Chạm Máy Xay Sinh Tố để xay & rót',
          shortLabel: 'Xay Dâu',
        },
      ],
      {
        stationId: 'topping-cheese',
        instruction: 'Phủ Kem Cheese lên sinh tố dâu',
        shortLabel: 'Kem Cheese',
      }
    ),
  },
  {
    id: 'mango-smoothie',
    name: 'Sinh Tố Xoài Thạch',
    category: 'smoothie',
    basePrice: 19,
    patienceSec: 42,
    liquidColor: '#FBBF24',
    liquidHighlight: '#FEF08A',
    strawColor: '#D97706',
    badgeText: 'Xoài · Máy Xay · Thạch',
    fruitKind: 'fruit-mango',
    toppingKind: 'topping-jelly',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-mango',
          instruction: 'Chọn Xoài Chín trong rổ trái cây',
          shortLabel: 'Lấy Xoài',
        },
        {
          stationId: 'blender',
          instruction: 'Chạm Máy Xay Sinh Tố để xay xoài',
          shortLabel: 'Xay Xoài',
        },
      ],
      {
        stationId: 'topping-jelly',
        instruction: 'Thêm Thạch Trái Cây ngũ sắc',
        shortLabel: 'Thạch',
      }
    ),
  },
  {
    id: 'avocado-smoothie',
    name: 'Sinh Tố Bơ Trân Châu',
    category: 'smoothie',
    basePrice: 21,
    patienceSec: 42,
    liquidColor: '#84CC16',
    liquidHighlight: '#D9F99D',
    strawColor: '#4D7C0F',
    badgeText: 'Bơ · Máy Xay · Trân châu',
    fruitKind: 'fruit-avocado',
    toppingKind: 'topping-boba',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-avocado',
          instruction: 'Chọn Bơ Sáp trong rổ trái cây',
          shortLabel: 'Lấy Bơ',
        },
        {
          stationId: 'blender',
          instruction: 'Chạm Máy Xay Sinh Tố để xay bơ',
          shortLabel: 'Xay Bơ',
        },
      ],
      {
        stationId: 'topping-boba',
        instruction: 'Thêm Trân Châu Đen dẻo dai',
        shortLabel: 'Trân châu',
      }
    ),
  },
  {
    id: 'orange-smoothie',
    name: 'Cam Tươi Đá Xay Thạch',
    category: 'smoothie',
    basePrice: 18,
    patienceSec: 42,
    liquidColor: '#F97316',
    liquidHighlight: '#FDBA74',
    strawColor: '#C2410C',
    badgeText: 'Cam · Máy Xay · Thạch',
    fruitKind: 'fruit-orange',
    toppingKind: 'topping-jelly',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-orange',
          instruction: 'Chọn Cam Tươi trong rổ trái cây',
          shortLabel: 'Lấy Cam',
        },
        {
          stationId: 'blender',
          instruction: 'Chạm Máy Xay Sinh Tố để xay cam',
          shortLabel: 'Xay Cam',
        },
      ],
      {
        stationId: 'topping-jelly',
        instruction: 'Thêm Thạch Trái Cây tươi mát',
        shortLabel: 'Thạch',
      }
    ),
  },
  {
    id: 'peach-smoothie-pudding',
    name: 'Đào Xay Pudding Trứng',
    category: 'smoothie',
    basePrice: 20,
    patienceSec: 42,
    liquidColor: '#FB7185',
    liquidHighlight: '#FED7AA',
    strawColor: '#EA580C',
    badgeText: 'Đào · Máy Xay · Pudding',
    fruitKind: 'fruit-peach',
    toppingKind: 'topping-pudding',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-peach',
          instruction: 'Chọn Đào Tiên trong rổ trái cây',
          shortLabel: 'Lấy Đào',
        },
        {
          stationId: 'blender',
          instruction: 'Chạm Máy Xay Sinh Tố để xay đào',
          shortLabel: 'Xay Đào',
        },
      ],
      {
        stationId: 'topping-pudding',
        instruction: 'Thêm Pudding Trứng mềm mịn',
        shortLabel: 'Pudding',
      }
    ),
  },
  {
    id: 'coffee-cheese',
    name: 'Cà Phê Kem Cheese',
    category: 'coffee',
    basePrice: 17,
    patienceSec: 36,
    liquidColor: '#78350F',
    liquidHighlight: '#B45309',
    strawColor: '#451A03',
    badgeText: 'Cà Phê · Kem Cheese',
    toppingKind: 'topping-cheese',
    steps: buildSteps(
      [
        {
          stationId: 'coffee',
          instruction: 'Chạm Máy Pha Cà Phê để chiết xuất',
          shortLabel: 'Pha Cà Phê',
        },
      ],
      {
        stationId: 'topping-cheese',
        instruction: 'Phủ Kem Cheese mặn ngọt béo ngậy',
        shortLabel: 'Kem Cheese',
      }
    ),
  },
  {
    id: 'bac-xiu-boba',
    name: 'Bạc Xỉu Trân Châu',
    category: 'coffee',
    basePrice: 16,
    patienceSec: 36,
    liquidColor: '#A16207',
    liquidHighlight: '#FDE68A',
    strawColor: '#78350F',
    badgeText: 'Cà Phê · Trân châu',
    toppingKind: 'topping-boba',
    steps: buildSteps(
      [
        {
          stationId: 'coffee',
          instruction: 'Chạm Máy Pha Cà Phê để pha Bạc Xỉu',
          shortLabel: 'Pha Cà Phê',
        },
      ],
      {
        stationId: 'topping-boba',
        instruction: 'Thêm Trân Châu Đen thơm ngậy',
        shortLabel: 'Trân châu',
      }
    ),
  },
  {
    id: 'orange-espresso',
    name: 'Espresso Cam Tươi',
    category: 'coffee',
    basePrice: 22,
    patienceSec: 42,
    liquidColor: '#9A3412',
    liquidHighlight: '#FB923C',
    strawColor: '#EA580C',
    badgeText: 'Cam · Cà Phê · Thạch',
    fruitKind: 'fruit-orange',
    toppingKind: 'topping-jelly',
    steps: buildSteps(
      [
        {
          stationId: 'fruit-orange',
          instruction: 'Chọn Cam Tươi làm nền cam',
          shortLabel: 'Lấy Cam',
        },
        {
          stationId: 'coffee',
          instruction: 'Chạm Máy Pha Cà Phê để rót Espresso',
          shortLabel: 'Rót Espresso',
        },
      ],
      {
        stationId: 'topping-jelly',
        instruction: 'Thêm Thạch Trái Cây thanh mát',
        shortLabel: 'Thạch',
      }
    ),
  },
];
