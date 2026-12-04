export type RoomThemeId =
  | 'bedroom'
  | 'living-room'
  | 'tea-room'
  | 'chill-nook'
  | 'garden-house'
  | 'mystic-villa';

export interface RoomThemeMeta {
  id: RoomThemeId;
  name: string;
  subtitle: string;
  accentHex: string;
  wallTopHex: string;
  wallBottomHex: string;
  floorHex: string;
}

export const ROOM_THEMES: Record<RoomThemeId, RoomThemeMeta> = {
  bedroom: {
    id: 'bedroom',
    name: 'Phòng Ngủ Ánh Trăng',
    subtitle: 'Giường êm, đèn ngủ & bức tranh màn đêm',
    accentHex: '#B794F4',
    wallTopHex: '#151024',
    wallBottomHex: '#201836',
    floorHex: '#110D1B',
  },
  'living-room': {
    id: 'living-room',
    name: 'Phòng Khách Tím Khói',
    subtitle: 'Sofa nhung, thảm bạc & góc tiếp khách ấm cúng',
    accentHex: '#EBE5F6',
    wallTopHex: '#121322',
    wallBottomHex: '#1A1C30',
    floorHex: '#0D0E18',
  },
  'tea-room': {
    id: 'tea-room',
    name: 'Phòng Trà Ngọc Bích',
    subtitle: 'Bàn trà thấp, bình phong & hương trầm tĩnh lặng',
    accentHex: '#9ED3BD',
    wallTopHex: '#0F1B1D',
    wallBottomHex: '#17282A',
    floorHex: '#0B1315',
  },
  'chill-nook': {
    id: 'chill-nook',
    name: 'Góc Thư Giãn Của Tần Nhi',
    subtitle: 'Ghế lười, máy đĩa than & bầu trời sao',
    accentHex: '#C5B1E6',
    wallTopHex: '#171122',
    wallBottomHex: '#231A33',
    floorHex: '#100C18',
  },
  'garden-house': {
    id: 'garden-house',
    name: 'Nhà Sân Vườn Đêm Sương',
    subtitle: 'Hiên gỗ, giàn hoa, đèn lồng & hồ cá nhỏ',
    accentHex: '#6EE7B7',
    wallTopHex: '#0B171A',
    wallBottomHex: '#132426',
    floorHex: '#0A1214',
  },
  'mystic-villa': {
    id: 'mystic-villa',
    name: 'Nhà Tối Huyền Bí Ổ Rắn',
    subtitle: 'Tượng xà ngọc, quả cầu sao & rèm nhung đêm',
    accentHex: '#F3C6E8',
    wallTopHex: '#120B1C',
    wallBottomHex: '#1D122C',
    floorHex: '#09060E',
  },
};

export type DecorItemKind =
  | 'bed'
  | 'nightstand'
  | 'desk-lamp'
  | 'pendant-light'
  | 'wall-clock'
  | 'moon-painting'
  | 'curtain'
  | 'bookshelf'
  | 'wardrobe'
  | 'vanity-mirror'
  | 'sofa'
  | 'armchair'
  | 'coffee-table'
  | 'floor-rug'
  | 'floor-lamp'
  | 'tv-console'
  | 'tea-table'
  | 'tea-set'
  | 'incense-burner'
  | 'folding-screen'
  | 'floor-cushion'
  | 'bonsai'
  | 'hanging-lantern'
  | 'cat-bed'
  | 'record-player'
  | 'telescope'
  | 'terrarium'
  | 'garden-bench'
  | 'fountain'
  | 'flower-arch'
  | 'crystal-ball'
  | 'snake-statue'
  | 'candle-stand'
  | 'potted-plant';

export interface DecorCatalogItem {
  id: DecorItemKind;
  name: string;
  zoneLabel: string;
  widthPx: number;
  heightPx: number;
}

export const DECOR_ITEMS: Record<DecorItemKind, DecorCatalogItem> = {
  bed: { id: 'bed', name: 'Giường Ngủ Tím Bạc', zoneLabel: 'Sàn phòng', widthPx: 112, heightPx: 74 },
  nightstand: { id: 'nightstand', name: 'Tủ Đầu Giường', zoneLabel: 'Cạnh giường', widthPx: 54, heightPx: 54 },
  'desk-lamp': { id: 'desk-lamp', name: 'Đèn Ngủ Pha Lê', zoneLabel: 'Mặt tủ / bàn', widthPx: 42, heightPx: 46 },
  'pendant-light': { id: 'pendant-light', name: 'Đèn Chùm Ánh Trăng', zoneLabel: 'Trần nhà', widthPx: 64, heightPx: 58 },
  'wall-clock': { id: 'wall-clock', name: 'Đồng Hồ Treo Tường', zoneLabel: 'Trên tường', widthPx: 48, heightPx: 48 },
  'moon-painting': { id: 'moon-painting', name: 'Tranh Trăng Khuyết', zoneLabel: 'Giữa tường', widthPx: 72, heightPx: 52 },
  curtain: { id: 'curtain', name: 'Rèm Cửa Sổ Tím Khói', zoneLabel: 'Cửa sổ', widthPx: 78, heightPx: 82 },
  bookshelf: { id: 'bookshelf', name: 'Kệ Sách Gỗ Đêm', zoneLabel: 'Sát tường', widthPx: 68, heightPx: 92 },
  wardrobe: { id: 'wardrobe', name: 'Tủ Quần Áo Cổ Điển', zoneLabel: 'Góc tường', widthPx: 74, heightPx: 96 },
  'vanity-mirror': { id: 'vanity-mirror', name: 'Gương Đứng Viền Bạc', zoneLabel: 'Góc phòng', widthPx: 54, heightPx: 88 },
  sofa: { id: 'sofa', name: 'Ghế Sofa Nhung Tím', zoneLabel: 'Sàn giữa', widthPx: 118, heightPx: 68 },
  armchair: { id: 'armchair', name: 'Ghế Bành Thư Giãn', zoneLabel: 'Cạnh sofa', widthPx: 66, heightPx: 64 },
  'coffee-table': { id: 'coffee-table', name: 'Bàn Trà Kính Đêm', zoneLabel: 'Trước sofa', widthPx: 84, heightPx: 48 },
  'floor-rug': { id: 'floor-rug', name: 'Thảm Lông Tím Bạc', zoneLabel: 'Giữa sàn', widthPx: 126, heightPx: 46 },
  'floor-lamp': { id: 'floor-lamp', name: 'Đèn Cây Đứng', zoneLabel: 'Góc sáng', widthPx: 44, heightPx: 94 },
  'tv-console': { id: 'tv-console', name: 'Kệ Trang Trí Đêm', zoneLabel: 'Tường chính', widthPx: 98, heightPx: 64 },
  'tea-table': { id: 'tea-table', name: 'Bàn Trà Thấp Gỗ Mộc', zoneLabel: 'Giữa thảm', widthPx: 92, heightPx: 48 },
  'tea-set': { id: 'tea-set', name: 'Bộ Ấm Chén Ngọc Bích', zoneLabel: 'Trên bàn trà', widthPx: 50, heightPx: 38 },
  'incense-burner': { id: 'incense-burner', name: 'Lư Trầm Hương Bạc', zoneLabel: 'Trên kệ / bàn', widthPx: 40, heightPx: 42 },
  'folding-screen': { id: 'folding-screen', name: 'Bình Phong Thủy Mặc', zoneLabel: 'Nền tường', widthPx: 86, heightPx: 90 },
  'floor-cushion': { id: 'floor-cushion', name: 'Đệm Ngồi Bệt', zoneLabel: 'Bên bàn trà', widthPx: 54, heightPx: 34 },
  bonsai: { id: 'bonsai', name: 'Chậu Bonsai Ngọc Diệp', zoneLabel: 'Góc phòng / kệ', widthPx: 56, heightPx: 62 },
  'hanging-lantern': { id: 'hanging-lantern', name: 'Đèn Lồng Treo Hiên', zoneLabel: 'Mái hiên / trần', widthPx: 48, heightPx: 62 },
  'cat-bed': { id: 'cat-bed', name: 'Ổ Mèo Lười Biếng', zoneLabel: 'Góc sàn ấm', widthPx: 64, heightPx: 42 },
  'record-player': { id: 'record-player', name: 'Máy Đĩa Than Cổ', zoneLabel: 'Mặt tủ / kệ', widthPx: 56, heightPx: 48 },
  telescope: { id: 'telescope', name: 'Kính Viễn Vọng Ngắm Sao', zoneLabel: 'Bên cửa sổ', widthPx: 62, heightPx: 78 },
  terrarium: { id: 'terrarium', name: 'Bình Rêu Phát Sáng', zoneLabel: 'Bàn / bệ cửa', widthPx: 44, heightPx: 48 },
  'garden-bench': { id: 'garden-bench', name: 'Ghế Dài Sân Vườn', zoneLabel: 'Hiên vườn', widthPx: 108, heightPx: 64 },
  fountain: { id: 'fountain', name: 'Đài Phun Nước Nhỏ', zoneLabel: 'Sân vườn', widthPx: 76, heightPx: 72 },
  'flower-arch': { id: 'flower-arch', name: 'Vòm Hoa Tím Đêm', zoneLabel: 'Lối vào vườn', widthPx: 104, heightPx: 102 },
  'crystal-ball': { id: 'crystal-ball', name: 'Quả Cầu Pha Lê Tiên Tri', zoneLabel: 'Trên bàn', widthPx: 46, heightPx: 50 },
  'snake-statue': { id: 'snake-statue', name: 'Tượng Rắn Lười Bạc Ngọc', zoneLabel: 'Bệ trưng bày', widthPx: 58, heightPx: 68 },
  'candle-stand': { id: 'candle-stand', name: 'Chân Nến Bạc Ba Nhánh', zoneLabel: 'Góc bàn / sàn', widthPx: 48, heightPx: 64 },
  'potted-plant': { id: 'potted-plant', name: 'Chậu Cây Lá Ngọc', zoneLabel: 'Góc phòng', widthPx: 54, heightPx: 76 },
};

export interface DecorSlotSpec {
  slotId: string;
  xPct: number; // Tọa độ tâm X (%) trong khung phòng
  yPct: number; // Tọa độ tâm Y (%) trong khung phòng
  correctItemId: DecorItemKind;
  layerZ: number;
  hintTag: string;
}

export interface DecorLevelDefinition {
  level: number;
  title: string;
  roomTheme: RoomThemeId;
  difficultyLabel: 'Dễ' | 'Trung Bình' | 'Khó' | 'Siêu Khó';
  rewardPoints: number;
  showSilhouetteHint: boolean; // Level 1-2: true, Level 3-50: false
  slots: DecorSlotSpec[];
}

interface SlotAnchor {
  slotId: string;
  xPct: number;
  yPct: number;
  layerZ: number;
  hintTag: string;
  candidates: DecorItemKind[];
}

// Các vị trí neo chuẩn theo không gian kiến trúc của từng loại phòng (không bị chồng chéo hoặc mơ hồ vị trí)
const ROOM_ANCHOR_POOLS: Record<RoomThemeId, SlotAnchor[]> = {
  bedroom: [
    { slotId: 'bed-center', xPct: 36, yPct: 72, layerZ: 2, hintTag: 'Sàn giường ngủ', candidates: ['bed'] },
    { slotId: 'rug-floor', xPct: 48, yPct: 87, layerZ: 1, hintTag: 'Giữa sàn nhà', candidates: ['floor-rug'] },
    { slotId: 'nightstand-right', xPct: 58, yPct: 73, layerZ: 2, hintTag: 'Cạnh đầu giường', candidates: ['nightstand'] },
    { slotId: 'lamp-on-stand', xPct: 58, yPct: 60, layerZ: 4, hintTag: 'Trên tủ đầu giường', candidates: ['desk-lamp', 'terrarium', 'candle-stand'] },
    { slotId: 'ceiling-light', xPct: 50, yPct: 16, layerZ: 3, hintTag: 'Trần phòng', candidates: ['pendant-light', 'hanging-lantern'] },
    { slotId: 'painting-wall', xPct: 34, yPct: 38, layerZ: 1, hintTag: 'Mảng tường trái', candidates: ['moon-painting', 'wall-clock'] },
    { slotId: 'window-curtain', xPct: 74, yPct: 35, layerZ: 2, hintTag: 'Khung cửa sổ', candidates: ['curtain'] },
    { slotId: 'wardrobe-right', xPct: 86, yPct: 62, layerZ: 2, hintTag: 'Góc tường phải', candidates: ['wardrobe', 'bookshelf', 'vanity-mirror'] },
    { slotId: 'floor-left-corner', xPct: 14, yPct: 74, layerZ: 3, hintTag: 'Góc trái phòng', candidates: ['potted-plant', 'floor-lamp', 'cat-bed'] },
    { slotId: 'clock-wall-mid', xPct: 53, yPct: 31, layerZ: 1, hintTag: 'Trên tường giữa', candidates: ['wall-clock', 'moon-painting'] },
    { slotId: 'mirror-left', xPct: 19, yPct: 60, layerZ: 2, hintTag: 'Cạnh góc trái', candidates: ['vanity-mirror', 'bookshelf'] },
    { slotId: 'pet-corner', xPct: 74, yPct: 84, layerZ: 3, hintTag: 'Góc sàn gần cửa', candidates: ['cat-bed', 'bonsai', 'floor-cushion'] },
  ],
  'living-room': [
    { slotId: 'sofa-main', xPct: 48, yPct: 68, layerZ: 2, hintTag: 'Sàn chính', candidates: ['sofa'] },
    { slotId: 'rug-living', xPct: 50, yPct: 86, layerZ: 1, hintTag: 'Thảm sàn giữa', candidates: ['floor-rug'] },
    { slotId: 'coffee-table-front', xPct: 50, yPct: 80, layerZ: 3, hintTag: 'Trước ghế sofa', candidates: ['coffee-table'] },
    { slotId: 'table-decor', xPct: 50, yPct: 70, layerZ: 4, hintTag: 'Mặt bàn trà', candidates: ['tea-set', 'candle-stand', 'terrarium'] },
    { slotId: 'ceiling-chandelier', xPct: 50, yPct: 15, layerZ: 3, hintTag: 'Giữa trần nhà', candidates: ['pendant-light'] },
    { slotId: 'wall-art', xPct: 48, yPct: 37, layerZ: 1, hintTag: 'Trên tường sau sofa', candidates: ['moon-painting', 'wall-clock'] },
    { slotId: 'left-stand-lamp', xPct: 17, yPct: 62, layerZ: 2, hintTag: 'Góc tường trái', candidates: ['floor-lamp', 'bookshelf', 'potted-plant'] },
    { slotId: 'right-armchair', xPct: 80, yPct: 72, layerZ: 2, hintTag: 'Cạnh phải phòng', candidates: ['armchair', 'cat-bed'] },
    { slotId: 'window-drapes', xPct: 81, yPct: 35, layerZ: 1, hintTag: 'Cửa sổ bên phải', candidates: ['curtain'] },
    { slotId: 'left-clock', xPct: 22, yPct: 34, layerZ: 1, hintTag: 'Tường trên bên trái', candidates: ['wall-clock', 'moon-painting'] },
    { slotId: 'corner-console', xPct: 14, yPct: 79, layerZ: 3, hintTag: 'Góc sàn trái', candidates: ['potted-plant', 'cat-bed', 'bonsai'] },
    { slotId: 'console-record', xPct: 85, yPct: 84, layerZ: 3, hintTag: 'Góc dưới phải', candidates: ['record-player', 'bonsai', 'floor-cushion'] },
  ],
  'tea-room': [
    { slotId: 'tea-table-mid', xPct: 50, yPct: 76, layerZ: 2, hintTag: 'Giữa chiếu trà', candidates: ['tea-table'] },
    { slotId: 'tea-set-top', xPct: 46, yPct: 66, layerZ: 4, hintTag: 'Trên mặt bàn trà', candidates: ['tea-set'] },
    { slotId: 'incense-top', xPct: 58, yPct: 66, layerZ: 4, hintTag: 'Góc phải bàn trà', candidates: ['incense-burner', 'terrarium'] },
    { slotId: 'cushion-left', xPct: 28, yPct: 81, layerZ: 2, hintTag: 'Bên trái bàn trà', candidates: ['floor-cushion'] },
    { slotId: 'screen-back', xPct: 50, yPct: 44, layerZ: 1, hintTag: 'Tường sau bàn trà', candidates: ['folding-screen'] },
    { slotId: 'lantern-top', xPct: 50, yPct: 16, layerZ: 3, hintTag: 'Trần phòng trà', candidates: ['hanging-lantern', 'pendant-light'] },
    { slotId: 'bonsai-right', xPct: 80, yPct: 72, layerZ: 2, hintTag: 'Góc kệ phải', candidates: ['bonsai', 'potted-plant'] },
    { slotId: 'shelf-left', xPct: 16, yPct: 58, layerZ: 2, hintTag: 'Tường bên trái', candidates: ['bookshelf', 'snake-statue'] },
    { slotId: 'curtain-right', xPct: 83, yPct: 34, layerZ: 1, hintTag: 'Ô cửa sổ phải', candidates: ['curtain'] },
    { slotId: 'painting-left', xPct: 21, yPct: 33, layerZ: 1, hintTag: 'Tường trên trái', candidates: ['moon-painting', 'wall-clock'] },
    { slotId: 'rug-under', xPct: 50, yPct: 87, layerZ: 1, hintTag: 'Sàn dưới bàn trà', candidates: ['floor-rug'] },
    { slotId: 'pet-nook', xPct: 76, yPct: 86, layerZ: 3, hintTag: 'Góc sàn phải', candidates: ['cat-bed', 'candle-stand'] },
  ],
  'chill-nook': [
    { slotId: 'armchair-chill', xPct: 34, yPct: 73, layerZ: 2, hintTag: 'Góc ngồi đọc sách', candidates: ['armchair', 'sofa'] },
    { slotId: 'shelf-chill', xPct: 17, yPct: 58, layerZ: 2, hintTag: 'Tường bên trái', candidates: ['bookshelf'] },
    { slotId: 'table-chill', xPct: 56, yPct: 76, layerZ: 2, hintTag: 'Bàn thấp bên ghế', candidates: ['coffee-table', 'nightstand'] },
    { slotId: 'vinyl-on-table', xPct: 56, yPct: 65, layerZ: 4, hintTag: 'Trên bàn thấp', candidates: ['record-player', 'tea-set'] },
    { slotId: 'window-star', xPct: 74, yPct: 35, layerZ: 1, hintTag: 'Cửa sổ ngắm đêm', candidates: ['curtain'] },
    { slotId: 'scope-window', xPct: 76, yPct: 71, layerZ: 3, hintTag: 'Trước cửa sổ', candidates: ['telescope', 'floor-lamp'] },
    { slotId: 'lamp-ceiling', xPct: 48, yPct: 16, layerZ: 3, hintTag: 'Trần góc thư giãn', candidates: ['pendant-light', 'hanging-lantern'] },
    { slotId: 'art-mid', xPct: 45, yPct: 36, layerZ: 1, hintTag: 'Mảng tường giữa', candidates: ['moon-painting', 'wall-clock'] },
    { slotId: 'rug-chill', xPct: 47, yPct: 87, layerZ: 1, hintTag: 'Giữa sàn gỗ', candidates: ['floor-rug'] },
    { slotId: 'cat-chill', xPct: 24, yPct: 85, layerZ: 3, hintTag: 'Góc dưới trái', candidates: ['cat-bed', 'floor-cushion'] },
    { slotId: 'plant-right', xPct: 87, yPct: 74, layerZ: 2, hintTag: 'Góc tường phải', candidates: ['potted-plant', 'bonsai'] },
    { slotId: 'terrarium-shelf', xPct: 17, yPct: 34, layerZ: 3, hintTag: 'Nóc kệ trái', candidates: ['terrarium', 'candle-stand'] },
  ],
  'garden-house': [
    { slotId: 'arch-entry', xPct: 50, yPct: 47, layerZ: 1, hintTag: 'Lối vòm giữa vườn', candidates: ['flower-arch'] },
    { slotId: 'bench-left', xPct: 24, yPct: 73, layerZ: 2, hintTag: 'Bên trái sân vườn', candidates: ['garden-bench'] },
    { slotId: 'fountain-right', xPct: 77, yPct: 72, layerZ: 2, hintTag: 'Bên phải sân vườn', candidates: ['fountain'] },
    { slotId: 'lantern-left', xPct: 22, yPct: 20, layerZ: 3, hintTag: 'Mái hiên trái', candidates: ['hanging-lantern'] },
    { slotId: 'bonsai-patio', xPct: 48, yPct: 77, layerZ: 3, hintTag: 'Bục đá trung tâm', candidates: ['bonsai', 'terrarium'] },
    { slotId: 'plant-edge', xPct: 12, yPct: 82, layerZ: 3, hintTag: 'Góc rìa trái', candidates: ['potted-plant'] },
    { slotId: 'cushion-garden', xPct: 60, yPct: 85, layerZ: 3, hintTag: 'Thảm cỏ giữa', candidates: ['floor-cushion', 'cat-bed'] },
    { slotId: 'lamp-garden', xPct: 87, yPct: 66, layerZ: 2, hintTag: 'Góc đèn phải', candidates: ['floor-lamp', 'candle-stand'] },
    { slotId: 'tea-garden', xPct: 38, yPct: 84, layerZ: 3, hintTag: 'Cạnh ghế vườn', candidates: ['tea-table'] },
    { slotId: 'teacup-garden', xPct: 38, yPct: 74, layerZ: 4, hintTag: 'Trên bàn sân vườn', candidates: ['tea-set', 'incense-burner'] },
    { slotId: 'statue-right', xPct: 84, yPct: 83, layerZ: 3, hintTag: 'Góc rìa phải', candidates: ['snake-statue', 'terrarium'] },
    { slotId: 'scope-terrace', xPct: 78, yPct: 22, layerZ: 3, hintTag: 'Mái hiên phải', candidates: ['pendant-light', 'wall-clock'] },
  ],
  'mystic-villa': [
    { slotId: 'snake-center', xPct: 50, yPct: 66, layerZ: 2, hintTag: 'Bệ trung tâm', candidates: ['snake-statue'] },
    { slotId: 'console-mystic', xPct: 22, yPct: 73, layerZ: 2, hintTag: 'Bàn nghi thức trái', candidates: ['tv-console', 'nightstand'] },
    { slotId: 'crystal-on-table', xPct: 22, yPct: 61, layerZ: 4, hintTag: 'Trên bàn trái', candidates: ['crystal-ball'] },
    { slotId: 'candle-right', xPct: 79, yPct: 72, layerZ: 2, hintTag: 'Bệ nến bên phải', candidates: ['candle-stand', 'floor-lamp'] },
    { slotId: 'chandelier-mystic', xPct: 50, yPct: 16, layerZ: 3, hintTag: 'Trần sảnh huyền bí', candidates: ['pendant-light'] },
    { slotId: 'drapes-mystic', xPct: 77, yPct: 35, layerZ: 1, hintTag: 'Cửa vòm phải', candidates: ['curtain'] },
    { slotId: 'screen-mystic', xPct: 23, yPct: 39, layerZ: 1, hintTag: 'Tường vòm trái', candidates: ['moon-painting', 'folding-screen'] },
    { slotId: 'rug-mystic', xPct: 50, yPct: 86, layerZ: 1, hintTag: 'Thảm nghi thức', candidates: ['floor-rug'] },
    { slotId: 'incense-mystic', xPct: 67, yPct: 82, layerZ: 3, hintTag: 'Góc sàn trầm hương', candidates: ['incense-burner', 'terrarium'] },
    { slotId: 'shelf-mystic', xPct: 87, yPct: 59, layerZ: 2, hintTag: 'Góc tường phải', candidates: ['bookshelf', 'wardrobe'] },
    { slotId: 'mirror-mystic', xPct: 12, yPct: 61, layerZ: 2, hintTag: 'Góc gương trái', candidates: ['vanity-mirror'] },
    { slotId: 'sofa-mystic', xPct: 36, yPct: 83, layerZ: 3, hintTag: 'Góc đệm nghỉ', candidates: ['cat-bed', 'floor-cushion'] },
  ],
};

const ROOM_CYCLE: RoomThemeId[] = [
  'bedroom',
  'living-room',
  'tea-room',
  'chill-nook',
  'garden-house',
  'mystic-villa',
];

const LEVEL_SUBTITLES = [
  'Khởi Đầu Êm Ái',
  'Chỉnh Trang Gọn Gàng',
  'Tư Duy Không Gợi Ý',
  'Ánh Trăng Tím Khói',
  'Hương Trà Đêm Khuya',
  'Góc Riêng Của Tần Nhi',
  'Sân Vườn Đọng Sương',
  'Sảnh Nhung Huyền Bí',
  'Bố Cục Đa Tầng',
  'Thử Thách Kiến Trúc',
];

function buildAllFiftyLevels(): DecorLevelDefinition[] {
  const levels: DecorLevelDefinition[] = [];

  for (let lv = 1; lv <= 50; lv += 1) {
    // Level 1: Phòng Ngủ (3 đồ, có đen mờ gợi ý)
    // Level 2: Phòng Khách (4 đồ, có đen mờ gợi ý)
    // Từ Level 3 -> 50: không đen mờ gợi ý, luân phiên đa dạng 6 loại phòng/nhà và tăng dần số đồ từ 4 -> 12
    const roomTheme = ROOM_CYCLE[(lv - 1) % ROOM_CYCLE.length];
    const pool = ROOM_ANCHOR_POOLS[roomTheme];

    let itemCount: number;
    if (lv === 1) itemCount = 3;
    else if (lv <= 4) itemCount = 4;
    else if (lv <= 9) itemCount = 5;
    else if (lv <= 16) itemCount = 6;
    else if (lv <= 24) itemCount = 7;
    else if (lv <= 32) itemCount = 8;
    else if (lv <= 39) itemCount = 9;
    else if (lv <= 45) itemCount = 10;
    else if (lv <= 48) itemCount = 11;
    else itemCount = 12;

    itemCount = Math.min(itemCount, pool.length);

    // Xoay nhẹ thứ tự chọn neo ở các màn sau để cùng 1 kiểu phòng vẫn có tổ hợp đồ đa dạng
    const rotation = Math.floor((lv - 1) / ROOM_CYCLE.length);
    const chosenAnchors: SlotAnchor[] = [];
    const usedItemIds = new Set<DecorItemKind>();

    // Luôn ưu tiên chọn các neo chính trước để phòng cân đối hợp lý
    for (let i = 0; i < pool.length && chosenAnchors.length < itemCount; i += 1) {
      const idx = (i + rotation * 2) % pool.length;
      const anchor = pool[idx];
      // Tránh lấy đồ đặt trên bàn mà chưa có cái bàn ở dưới
      const requiresParentTable =
        anchor.slotId === 'lamp-on-stand' ||
        anchor.slotId === 'table-decor' ||
        anchor.slotId === 'tea-set-top' ||
        anchor.slotId === 'incense-top' ||
        anchor.slotId === 'vinyl-on-table' ||
        anchor.slotId === 'teacup-garden' ||
        anchor.slotId === 'crystal-on-table';

      if (requiresParentTable && itemCount < 6 && i > itemCount) {
        continue;
      }
      chosenAnchors.push(anchor);
    }

    // Đảm bảo nếu có món đặt trên bàn thì bàn nền cũng nằm trong danh sách slot của màn đó
    const ensureParentPair = (childId: string, parentId: string) => {
      const hasChild = chosenAnchors.some((a) => a.slotId === childId);
      const hasParent = chosenAnchors.some((a) => a.slotId === parentId);
      if (hasChild && !hasParent) {
        const parentAnchor = pool.find((a) => a.slotId === parentId);
        if (parentAnchor) {
          chosenAnchors[chosenAnchors.length - 1] = parentAnchor;
        }
      }
    };

    ensureParentPair('lamp-on-stand', 'nightstand-right');
    ensureParentPair('table-decor', 'coffee-table-front');
    ensureParentPair('tea-set-top', 'tea-table-mid');
    ensureParentPair('incense-top', 'tea-table-mid');
    ensureParentPair('vinyl-on-table', 'table-chill');
    ensureParentPair('teacup-garden', 'tea-garden');
    ensureParentPair('crystal-on-table', 'console-mystic');

    const slots: DecorSlotSpec[] = chosenAnchors.map((anchor, idx) => {
      const candidatePick =
        anchor.candidates.find((c) => !usedItemIds.has(c)) ??
        anchor.candidates[(lv + idx) % anchor.candidates.length];
      usedItemIds.add(candidatePick);
      return {
        slotId: anchor.slotId,
        xPct: anchor.xPct,
        yPct: anchor.yPct,
        correctItemId: candidatePick,
        layerZ: anchor.layerZ,
        hintTag: anchor.hintTag,
      };
    });

    const difficultyLabel: DecorLevelDefinition['difficultyLabel'] =
      lv <= 5 ? 'Dễ' : lv <= 20 ? 'Trung Bình' : lv <= 38 ? 'Khó' : 'Siêu Khó';

    const roomMeta = ROOM_THEMES[roomTheme];
    const flavor = LEVEL_SUBTITLES[(lv - 1) % LEVEL_SUBTITLES.length];

    levels.push({
      level: lv,
      title: lv <= 2 ? `${roomMeta.name}` : `${roomMeta.name} · ${flavor}`,
      roomTheme,
      difficultyLabel,
      rewardPoints: 50 + lv * 10 + itemCount * 5,
      showSilhouetteHint: lv <= 2,
      slots,
    });
  }

  return levels;
}

export const DECOR_HOME_LEVELS: DecorLevelDefinition[] = buildAllFiftyLevels();

export interface DecorHomeSessionState {
  totalPoints: number;
  completedLevels: Record<number, number>; // level number -> best points earned
  highestUnlockedLevel: number;
  lastPlayedLevel: number;
}

export const INITIAL_DECOR_HOME_STATE: DecorHomeSessionState = {
  totalPoints: 0,
  completedLevels: {},
  highestUnlockedLevel: 1,
  lastPlayedLevel: 1,
};
