export type FishRarity = 'trash' | 'common' | 'epic' | 'legendary' | 'mythic';

export interface RarityMeta {
  id: FishRarity;
  label: string;
  shortLabel: string;
  accentHex: string;
  surfaceTint: string;
  borderTint: string;
  textColor: string;
  glowRgba: string;
  order: number;
}

export const FISH_RARITY_META: Record<FishRarity, RarityMeta> = {
  trash: {
    id: 'trash',
    label: 'Rác Hồ',
    shortLabel: 'Rác',
    accentHex: '#94A3B8',
    surfaceTint: 'rgba(148, 163, 184, 0.12)',
    borderTint: 'rgba(148, 163, 184, 0.34)',
    textColor: '#CBD5E1',
    glowRgba: 'rgba(148, 163, 184, 0.16)',
    order: 0,
  },
  common: {
    id: 'common',
    label: 'Thường',
    shortLabel: 'Thường',
    accentHex: '#E2DCF2',
    surfaceTint: 'rgba(226, 220, 242, 0.12)',
    borderTint: 'rgba(226, 220, 242, 0.36)',
    textColor: '#EBE5F6',
    glowRgba: 'rgba(235, 229, 246, 0.2)',
    order: 1,
  },
  epic: {
    id: 'epic',
    label: 'Epic',
    shortLabel: 'Epic',
    accentHex: '#B794F4',
    surfaceTint: 'rgba(158, 131, 199, 0.2)',
    borderTint: 'rgba(183, 148, 244, 0.55)',
    textColor: '#E9D8FD',
    glowRgba: 'rgba(158, 131, 199, 0.32)',
    order: 2,
  },
  legendary: {
    id: 'legendary',
    label: 'Huyền Thoại',
    shortLabel: 'Huyền Thoại',
    accentHex: '#9ED3BD',
    surfaceTint: 'rgba(158, 211, 189, 0.18)',
    borderTint: 'rgba(158, 211, 189, 0.58)',
    textColor: '#D1FAE5',
    glowRgba: 'rgba(158, 211, 189, 0.34)',
    order: 3,
  },
  mythic: {
    id: 'mythic',
    label: 'Vĩ Đại',
    shortLabel: 'Vĩ Đại',
    accentHex: '#F3C6E8',
    surfaceTint: 'rgba(243, 198, 232, 0.2)',
    borderTint: 'rgba(243, 198, 232, 0.68)',
    textColor: '#FCE7F3',
    glowRgba: 'rgba(243, 198, 232, 0.4)',
    order: 4,
  },
};

export type FishingSpriteKind =
  | 'slipper'
  | 'can'
  | 'bag'
  | 'twig'
  | 'boot'
  | 'silver-fish'
  | 'jade-carp'
  | 'shrimp'
  | 'loach'
  | 'koi-purple'
  | 'seahorse'
  | 'jellyfish'
  | 'swordfish'
  | 'moon-dragon'
  | 'phoenix-fish'
  | 'white-serpent'
  | 'crane-fish'
  | 'ancient-serpent'
  | 'abyss-leviathan'
  | 'emperor-serpent';

export interface FishSpecies {
  id: string;
  name: string;
  rarity: FishRarity;
  basePrice: number;
  minWeightKg: number;
  maxWeightKg: number;
  lore: string;
  sprite: FishingSpriteKind;
}

export const FISHING_SPECIES: FishSpecies[] = [
  // --- Rác (Trash) ---
  {
    id: 'trash-dep-rach',
    name: 'Dép Rách Bờ Hồ',
    rarity: 'trash',
    basePrice: 0,
    minWeightKg: 0.2,
    maxWeightKg: 0.4,
    lore: 'Chiếc dép mất đôi trôi dạt từ bến gỗ cũ, không bán được đồng nào.',
    sprite: 'slipper',
  },
  {
    id: 'trash-lon-rong',
    name: 'Lon Rỗng Móp Méo',
    rarity: 'trash',
    basePrice: 1,
    minWeightKg: 0.1,
    maxWeightKg: 0.2,
    lore: 'Vỏ lon bạc xỉn lấp lánh dưới ánh trăng, bán ve chai gỡ gạc $1.',
    sprite: 'can',
  },
  {
    id: 'trash-tui-nilon',
    name: 'Túi Nilon Trôi Nổi',
    rarity: 'trash',
    basePrice: 0,
    minWeightKg: 0.05,
    maxWeightKg: 0.1,
    lore: 'Tưởng sứa ngọc bích từ xa, kéo lên hóa ra túi nilon mắc rong rêu.',
    sprite: 'bag',
  },
  {
    id: 'trash-canh-cui',
    name: 'Cành Củi Mục Ngâm Nước',
    rarity: 'trash',
    basePrice: 1,
    minWeightKg: 0.6,
    maxWeightKg: 1.4,
    lore: 'Khúc gỗ nặng trịch khiến phao chìm sâu tưởng cá lớn.',
    sprite: 'twig',
  },
  {
    id: 'trash-giay-le',
    name: 'Chiếc Ủng Đêm Đầy Bùn',
    rarity: 'trash',
    basePrice: 2,
    minWeightKg: 0.8,
    maxWeightKg: 1.5,
    lore: 'Ai đó đánh rơi bên bờ hồ tự bao giờ, lau sạch bán tạm $2.',
    sprite: 'boot',
  },

  // --- Thường (Common) ---
  {
    id: 'common-ca-ro-bac',
    name: 'Cá Rô Bạc Ánh Trăng',
    rarity: 'common',
    basePrice: 9,
    minWeightKg: 0.4,
    maxWeightKg: 1.1,
    lore: 'Loài cá nhỏ thân ánh bạc, hay bơi sát mặt nước tìm sương đêm.',
    sprite: 'silver-fish',
  },
  {
    id: 'common-ca-diec-suong',
    name: 'Cá Diếc Sương Tím',
    rarity: 'common',
    basePrice: 12,
    minWeightKg: 0.5,
    maxWeightKg: 1.3,
    lore: 'Vảy phản chiếu sắc tím khói rất dịu mắt dưới ánh đèn lồng.',
    sprite: 'silver-fish',
  },
  {
    id: 'common-ca-chep-ngoc',
    name: 'Cá Chép Cỏ Ngọc Bích',
    rarity: 'common',
    basePrice: 15,
    minWeightKg: 0.9,
    maxWeightKg: 2.1,
    lore: 'Quẫy đuôi khỏe khoắn quanh khóm lau sậy xanh ngọc nhạt.',
    sprite: 'jade-carp',
  },
  {
    id: 'common-tom-thuy-tinh',
    name: 'Tôm Pha Lê Khói',
    rarity: 'common',
    basePrice: 16,
    minWeightKg: 0.2,
    maxWeightKg: 0.5,
    lore: 'Thân trong suốt lấp lánh như thủy tinh tím giữa đáy hồ êm.',
    sprite: 'shrimp',
  },
  {
    id: 'common-ca-bong-luoi',
    name: 'Cá Bống Đá Lười Biếng',
    rarity: 'common',
    basePrice: 13,
    minWeightKg: 0.3,
    maxWeightKg: 0.9,
    lore: 'Suốt ngày nằm lì trên phiến đá rêu, chỉ cắn câu khi thấy mồi thơm.',
    sprite: 'loach',
  },

  // --- Epic ---
  {
    id: 'epic-koi-tim-khoi',
    name: 'Cá Chép Koi Tím Khói',
    rarity: 'epic',
    basePrice: 34,
    minWeightKg: 2.0,
    maxWeightKg: 4.5,
    lore: 'Dải vây lụa tím bạc lướt nhẹ trong màn sương như cánh bướm đêm.',
    sprite: 'koi-purple',
  },
  {
    id: 'epic-hai-ma-bac',
    name: 'Hải Mã Pha Lê Bạc',
    rarity: 'epic',
    basePrice: 42,
    minWeightKg: 0.6,
    maxWeightKg: 1.4,
    lore: 'Sinh vật nhỏ kiêu kỳ phát ra tiếng ngân khẽ mỗi khi mặt trăng lên cao.',
    sprite: 'seahorse',
  },
  {
    id: 'epic-sua-ngoc-bich',
    name: 'Sứa Ngọc Bích Phát Sáng',
    rarity: 'epic',
    basePrice: 48,
    minWeightKg: 1.1,
    maxWeightKg: 2.6,
    lore: 'Xúc tu mềm mại tỏa ánh sáng xanh ngọc nhạt dịu dàng giữa tầng nước sâu.',
    sprite: 'jellyfish',
  },
  {
    id: 'epic-ca-kiem-dem',
    name: 'Cá Kiếm Màn Đêm',
    rarity: 'epic',
    basePrice: 56,
    minWeightKg: 3.2,
    maxWeightKg: 6.4,
    lore: 'Nhanh như mũi tên bạc rẽ sóng, cần phản xạ chắc tay mới kéo lên bờ.',
    sprite: 'swordfish',
  },

  // --- Huyền Thoại (Legendary) ---
  {
    id: 'legendary-rong-trang',
    name: 'Ngư Long Ánh Trăng',
    rarity: 'legendary',
    basePrice: 98,
    minWeightKg: 5.5,
    maxWeightKg: 11.2,
    lore: 'Mang râu rồng ánh bạc và dải vảy ngọc, hiếm khi lộ diện trước bình minh.',
    sprite: 'moon-dragon',
  },
  {
    id: 'legendary-phuong-hoang',
    name: 'Cá Phượng Hoàng Tần Lâu',
    rarity: 'legendary',
    basePrice: 126,
    minWeightKg: 4.2,
    maxWeightKg: 8.8,
    lore: 'Đuôi xòe rực rỡ sắc tím huyền hòa ánh bạc, được giới sưu tầm săn đón.',
    sprite: 'phoenix-fish',
  },
  {
    id: 'legendary-bach-xa-thuy',
    name: 'Bạch Xà Thủy Cung',
    rarity: 'legendary',
    basePrice: 148,
    minWeightKg: 6.0,
    maxWeightKg: 12.5,
    lore: 'Linh vật nước sâu mang dáng rắn thanh thoát, mắt ánh ngọc lục bảo.',
    sprite: 'white-serpent',
  },
  {
    id: 'legendary-hac-bach-ngoc',
    name: 'Cá Hạc Bạch Ngọc',
    rarity: 'legendary',
    basePrice: 165,
    minWeightKg: 4.8,
    maxWeightKg: 9.6,
    lore: 'Thân trắng muốt tựa ngọc điền hoàng hòa viền bạc thanh tao.',
    sprite: 'crane-fish',
  },

  // --- Vĩ Đại (Mythic) ---
  {
    id: 'mythic-co-long-xa-than',
    name: 'Cổ Long Xà Thần Ổ Đêm',
    rarity: 'mythic',
    basePrice: 320,
    minWeightKg: 14.0,
    maxWeightKg: 28.0,
    lore: 'Truyền thuyết kể rằng nó ngủ say dưới đáy Ổ Rắn suốt trăm mùa trăng.',
    sprite: 'ancient-serpent',
  },
  {
    id: 'mythic-huyen-vu-vo-cuc',
    name: 'Thần Ngư Huyền Vũ Vô Cực',
    rarity: 'mythic',
    basePrice: 410,
    minWeightKg: 18.5,
    maxWeightKg: 35.0,
    lore: 'Vảy mang hoa văn tinh tú tím bạc và hơi thở sương ngọc bích ngàn năm.',
    sprite: 'abyss-leviathan',
  },
  {
    id: 'mythic-hoang-de-bach-xa',
    name: 'Hoàng Đế Bạch Xà Vương',
    rarity: 'mythic',
    basePrice: 540,
    minWeightKg: 22.0,
    maxWeightKg: 42.0,
    lore: 'Báu vật tối thượng của Hồ Đêm Trăng — chỉ kẻ kiên nhẫn mới chiêm ngưỡng được.',
    sprite: 'emperor-serpent',
  },
];

export interface FishingRod {
  id: string;
  name: string;
  price: number;
  rarityBonus: number; // Điểm cộng tỉ lệ gặp cá hiếm
  trashReduction: number; // 0 -> 0.95 giảm tỉ lệ gặp rác
  priceMultiplier: number; // Hệ số nhân giá bán $
  biteWindowMs: number; // Thời gian cửa sổ giật cá
  waitReductionMs: number; // Giảm thời gian chờ cắn
  rodColor: string;
  trimColor: string;
  description: string;
}

export const FISHING_RODS: FishingRod[] = [
  {
    id: 'rod-truc-dem',
    name: 'Cần Trúc Đêm',
    price: 0,
    rarityBonus: 0,
    trashReduction: 0,
    priceMultiplier: 1.0,
    biteWindowMs: 2500,
    waitReductionMs: 0,
    rodColor: '#8B799E',
    trimColor: '#CBD5E1',
    description: 'Cần trúc cơ bản mộc mạc, đủ sức làm quen với mặt hồ đêm.',
  },
  {
    id: 'rod-bac-anh-trang',
    name: 'Cần Bạc Ánh Trăng',
    price: 85,
    rarityBonus: 14,
    trashReduction: 0.3,
    priceMultiplier: 1.18,
    biteWindowMs: 2800,
    waitReductionMs: 300,
    rodColor: '#C4B5FD',
    trimColor: '#EBE5F6',
    description: 'Thân bạc khắc vân trăng khuyết · Giảm 30% rác · Giá cá +18%.',
  },
  {
    id: 'rod-ngoc-bich',
    name: 'Cần Ngọc Bích Uốn Lượn',
    price: 230,
    rarityBonus: 32,
    trashReduction: 0.55,
    priceMultiplier: 1.4,
    biteWindowMs: 3100,
    waitReductionMs: 550,
    rodColor: '#6EE7B7',
    trimColor: '#9ED3BD',
    description: 'Dẻo dai như thân xà ngọc · Giảm 55% rác · Giá cá x1.4.',
  },
  {
    id: 'rod-huyen-xa-vuong',
    name: 'Cần Huyền Xà Vương',
    price: 540,
    rarityBonus: 58,
    trashReduction: 0.78,
    priceMultiplier: 1.72,
    biteWindowMs: 3400,
    waitReductionMs: 800,
    rodColor: '#9E83C7',
    trimColor: '#F3C6E8',
    description: 'Đúc từ vảy huyền xà · Tỉ lệ Huyền Thoại & Vĩ Đại tăng mạnh · Giá x1.72.',
  },
  {
    id: 'rod-than-thoai-o-ran',
    name: 'Cần Thần Thoại Ổ Rắn',
    price: 1150,
    rarityBonus: 92,
    trashReduction: 0.94,
    priceMultiplier: 2.15,
    biteWindowMs: 3800,
    waitReductionMs: 1050,
    rodColor: '#E9D5FF',
    trimColor: '#9ED3BD',
    description: 'Thần binh trấn hồ · Gần như miễn nhiễm rác · Giá cá x2.15.',
  },
];

export interface FishingBait {
  id: string;
  name: string;
  price: number;
  packUses: number;
  rarityBonus: number;
  trashReduction: number;
  valueBonus: number; // Cộng thêm % giá trị cá
  badgeHex: string;
  description: string;
}

export const FISHING_BAITS: FishingBait[] = [
  {
    id: 'bait-trun-tim',
    name: 'Mồi Trùn Tím Đêm',
    price: 18,
    packUses: 5,
    rarityBonus: 16,
    trashReduction: 0.25,
    valueBonus: 0.05,
    badgeHex: '#B794F4',
    description: 'Mua 1 lần dùng 5 lượt · Giảm rác & tăng cơ hội gặp cá Epic.',
  },
  {
    id: 'bait-bot-ngoc',
    name: 'Mồi Bột Ngọc Trai',
    price: 48,
    packUses: 5,
    rarityBonus: 36,
    trashReduction: 0.55,
    valueBonus: 0.14,
    badgeHex: '#9ED3BD',
    description: 'Mua 1 lần dùng 5 lượt · Thu hút cá Epic & Huyền Thoại · Giá cá +14%.',
  },
  {
    id: 'bait-tinh-dau-xa',
    name: 'Mồi Tinh Dầu Huyền Xà',
    price: 115,
    packUses: 4,
    rarityBonus: 68,
    trashReduction: 0.8,
    valueBonus: 0.25,
    badgeHex: '#EBE5F6',
    description: 'Mua 1 lần dùng 4 lượt · Tăng mạnh tỉ lệ Huyền Thoại & Vĩ Đại · Giá +25%.',
  },
  {
    id: 'bait-huyet-nguyet',
    name: 'Mồi Huyết Nguyệt Thần Vật',
    price: 250,
    packUses: 3,
    rarityBonus: 115,
    trashReduction: 0.95,
    valueBonus: 0.4,
    badgeHex: '#F3C6E8',
    description: 'Mua 1 lần dùng 3 lượt · Cực phẩm chuyên săn bậc Vĩ Đại · Giá +40%.',
  },
];

export interface CaughtFishItem {
  uid: string;
  speciesId: string;
  name: string;
  rarity: FishRarity;
  sprite: FishingSpriteKind;
  lore: string;
  weightKg: number;
  sellPrice: number;
  isFavorite: boolean;
  caughtAt: number;
}

export interface FishingSessionState {
  money: number;
  ownedRodIds: string[];
  equippedRodId: string;
  baitInventory: Record<string, number>;
  equippedBaitId: string | null;
  backpack: CaughtFishItem[];
  totalCaughtCount: number;
  totalEarned: number;
}

export const INITIAL_FISHING_STATE: FishingSessionState = {
  money: 120,
  ownedRodIds: ['rod-truc-dem'],
  equippedRodId: 'rod-truc-dem',
  baitInventory: {
    'bait-trun-tim': 2,
  },
  equippedBaitId: null,
  backpack: [],
  totalCaughtCount: 0,
  totalEarned: 0,
};

export function rollFishingCatch(
  rod: FishingRod,
  bait: FishingBait | null
): CaughtFishItem {
  const totalBonus = rod.rarityBonus + (bait?.rarityBonus ?? 0);
  const trashFactor = (1 - rod.trashReduction) * (1 - (bait?.trashReduction ?? 0));

  // Trọng số độ hiếm thay đổi theo Cần và Mồi
  const trashWeight = Math.max(0.8, 15 * trashFactor);
  const commonWeight = Math.max(18, 56 - totalBonus * 0.22);
  const epicWeight = 21 + totalBonus * 0.48;
  const legendaryWeight = 6.5 + totalBonus * 0.34;
  const mythicWeight = 1.6 + totalBonus * 0.16;

  const totalWeight =
    trashWeight + commonWeight + epicWeight + legendaryWeight + mythicWeight;
  let roll = Math.random() * totalWeight;

  let chosenRarity: FishRarity = 'common';
  if (roll < trashWeight) {
    chosenRarity = 'trash';
  } else {
    roll -= trashWeight;
    if (roll < commonWeight) {
      chosenRarity = 'common';
    } else {
      roll -= commonWeight;
      if (roll < epicWeight) {
        chosenRarity = 'epic';
      } else {
        roll -= epicWeight;
        if (roll < legendaryWeight) {
          chosenRarity = 'legendary';
        } else {
          chosenRarity = 'mythic';
        }
      }
    }
  }

  const pool = FISHING_SPECIES.filter((s) => s.rarity === chosenRarity);
  const species = pool[Math.floor(Math.random() * pool.length)] || FISHING_SPECIES[0];

  const weightRatio = Math.random();
  const weightKg = Number(
    (
      species.minWeightKg +
      weightRatio * (species.maxWeightKg - species.minWeightKg)
    ).toFixed(2)
  );

  let sellPrice = species.basePrice;
  if (species.rarity !== 'trash') {
    const sizeBonus = 0.88 + weightRatio * 0.34; // 0.88 -> 1.22
    const baitValueMult = 1 + (bait?.valueBonus ?? 0);
    sellPrice = Math.max(
      1,
      Math.round(species.basePrice * sizeBonus * rod.priceMultiplier * baitValueMult)
    );
  }

  return {
    uid: `catch-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    speciesId: species.id,
    name: species.name,
    rarity: species.rarity,
    sprite: species.sprite,
    lore: species.lore,
    weightKg,
    sellPrice,
    isFavorite: false,
    caughtAt: Date.now(),
  };
}
