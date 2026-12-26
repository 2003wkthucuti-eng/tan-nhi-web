/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Gamepad2,
  KeyRound,
  Menu,
  Moon,
  MoonStar,
  Music,
  Pause,
  Play,
  Search,
  Share2,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { AvatarFrameStudioModal } from './components/AvatarFrameStudio';
import { BlackCatMascot } from './components/BlackCatMascot';
import { CharacterDetailTarotModal } from './components/CharacterDetailTarotModal';
import { ConstellationSky } from './components/ConstellationSky';
import { DualCharacterMatchupModal } from './components/DualCharacterMatchupModal';
import { DestinyTarotModal } from './components/DestinyTarotModal';
import { GoldenFireworks } from './components/GoldenFireworks';
import { GoldenSparkleTrail } from './components/GoldenSparkleTrail';
import { GoldenStardust } from './components/GoldenStardust';
import { HolographicTiltCard } from './components/HolographicTiltCard';
import { IntroSealDoors, type IntroPhase } from './components/IntroSealDoors';
import { MysticCornerModal, type MysticView } from './components/MysticCornerModal';
import { MysticalFogOverlay } from './components/MysticalFogOverlay';
import { MoodDrinkBarModal } from './components/MoodDrinkBarModal';
import { SecretBadgeModal } from './components/SecretBadgeModal';
import { SecretDiaryAndBadgesModal } from './components/SecretDiaryAndBadgesModal';
import { SecretRoomModal } from './components/SecretRoomModal';
import type { SessionFootprintStats } from './components/SessionFootprintBar';
import { SerpentBorderFrame } from './components/SerpentBorderFrame';
import {
  SerpentGgaiEditorModal,
  SerpentMenuPosterModal,
  SerpentMenuSection,
} from './components/SerpentMenuShowcase';
import { SideMenuDrawer } from './components/SideMenuDrawer';
import { SignatureSealModal } from './components/SignatureSealModal';
import { SoulmateCornerModal } from './components/SoulmateCornerModal';
import { SystemCommandsModal } from './components/SystemCommandsModal';
import { TabWhisperToast, type TabWhisperPayload } from './components/TabWhisperToast';
import { TrendingSpotlight } from './components/TrendingSpotlight';
import { UserAvatarBadge } from './components/UserAvatarBadge';
import { WhisperMailboxModal } from './components/WhisperMailboxModal';
import { AVATAR_FRAMES, AVATAR_FRAME_MAP } from './data/avatarFrames';
import {
  INITIAL_DECOR_HOME_STATE,
  type DecorHomeSessionState,
} from './data/decorHomeData';
import {
  INITIAL_DRINK_SHOP_STATE,
  type DrinkShopSessionState,
} from './data/drinkShopData';
import {
  INITIAL_FISHING_STATE,
  type FishingSessionState,
} from './data/fishingGameData';
import {
  classifyCharacterToSerpentFolders,
  groupCharactersBySerpentFolder,
  isGgaiCharacter,
  SERPENT_FOLDER_MAP,
  type CharacterFolderClassification,
  type SerpentFolderId,
} from './data/serpentMenuFolders';
import {
  INITIAL_SYSTEM_COMMANDS,
  type SystemCommandCategoryId,
  type SystemCommandItem,
} from './data/systemCommands';
import {
  SITE_THEMES,
  SiteThemeProvider,
  useSiteTheme,
  type SiteThemeId,
} from './themes/siteThemes';
import {
  loadHeartfeltLetters,
  loadUserProfile,
  saveHeartfeltLetters,
  saveUserProfile,
  type AvatarFrameId,
  type AvatarFramesState,
  type DefaultAvatarIconId,
  type HeartfeltLetter,
  type UserProfile,
} from './types/user';
import {
  playAchievementChime,
  playCatMeowChime,
  playDoorChime,
  playMoonlightShiftChime,
  playSecretRoomChime,
  playSoftTap,
  playTarotSpreadChime,
  playWhisperReturnChime,
  playWitchingHourChime,
} from './utils/soundEffects';
import {
  buildCharacterShareUrl,
  buildWebsiteShareUrl,
  shareOrCopyLink,
} from './utils/shareUtils';
import {
  getTopTrendingCharacters,
  loadCharacterInteractions,
  saveCharacterInteractions,
} from './utils/trendingStats';

export type GenreTag = string;

export interface CharacterItem {
  id: string;
  name: string;
  avatar: string;
  description: string;
  tags: GenreTag[];
  dokiLink?: string;
  ggaiLink?: string;
  backstory?: string;
  firstMessage?: string;
}

/**
 * DANH SÁCH NHÂN VẬT AI CHATBOT (Dễ dàng thêm / sửa / xóa trực tiếp tại đây)
 * - Để thêm nhân vật mới, chỉ cần thêm 1 object vào mảng CHARACTERS bên dưới.
 * - Nếu nhân vật chỉ có 1 trong 2 link (DokiChat hoặc GGAI), để trống '' hoặc bỏ qua trường còn lại.
 */
const INITIAL_CHARACTERS: CharacterItem[] = [
  {
    id: 'tieu-canh-uyen',
    name: 'Tiêu Cảnh Uyên — 萧景渊',
    avatar: '/assets/aistudio/file_000000000ea49211871426d985abfd76_d8dd4250.png',
    description:
      '“Người cứu hắn giữa trời băng đất tuyết, lại bị hắn bỏ lại giữa chốn nhân gian lạnh lẽo.”',
    tags: [
      'Thác Nhận Bạch Nguyệt Quang',
      'Ngược Char',
      'Cổ Trang',
      'Trà Xanh',
      'Hào Môn Cổ Đại',
      'Hôn Ước',
      'Ân Cứu Mạng',
      'Hối Hận',
      'Hai Giới',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221uOYMV4JduD-y9UErtblqfAcQjehNWKJj%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'pho-canh-sam',
    name: 'Phó Cảnh Sâm — 傅景森',
    avatar: '/assets/aistudio/file_000000002bdc8211a703f82d4bad0dfd_ba87948c.png',
    description:
      '“Ngày em cần một lời tin tưởng, anh lại chọn tin tất cả mọi người, trừ em.”',
    tags: [
      'Hiện Đại',
      'Ngược Tâm',
      'Hối Hận Muộn Màng',
      'Tình Yêu Đổ Vỡ',
      'Hiểu Lầm',
      'Hào Môn Thế Gia',
      'Drama Gia Đình',
      'Chơi Hai Giới',
      'Redemption Arc',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2214YReKTbHFioSKB83IWCzeR6uktzq3_RI%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'co-bac-than',
    name: 'Cố Bắc Thần — 顾北辰',
    avatar: '/assets/aistudio/file_000000001d84821191fd23a9732a1981_6cc80da2.png',
    description: '“Bộ đôi tài phiệt triệt tiêu trà xanh.”',
    tags: [
      'Học Đường',
      'Tài Phiệt',
      'Đại Thiếu Gia',
      'Đại Tiểu Thư',
      'Bạn Cùng Bàn',
      'Trà Xanh',
      'Vả Mặt',
      'Hài Hước',
      'Lười Biếng',
      'Đẹp Trai',
      'Hai Giới',
      'NPC',
      'Tương Tác Tự Do',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221IwG50qy3FOiXZRnxv7bXC1f_F-SMC7EG%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'tan-mac-uyen',
    name: 'Tần Mặc Uyên — 秦墨渊',
    avatar: '/assets/aistudio/file_00000000b52082119c9a4b5ab5305af2_3fa697f0.png',
    description:
      '“Anh từng nghĩ em sẽ luôn ở đó, cho đến ngày anh nhận ra người không còn chờ đợi mình nữa chính là em.”',
    tags: [
      'Ngược Char',
      'Ngược Tâm',
      'Học Đường',
      'Thanh Xuân Vườn Trường',
      'Hiện Đại',
      'Tình Cảm',
      'Đơn Phương',
      'Hối Hận',
      'Hiểu Lầm',
      'Bạn Cùng Lớp',
      'NPC',
      'Song Tính RP',
      'Slow Burn',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221_U8tO9dfJgbYzjAQAKFCcZB30N_S4pst%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'chu-thua-kieu',
    name: 'Chu Thừa Kiêu — 周承骁',
    avatar: '/assets/aistudio/file_000000009f00821186667b7407aae88d_39736f33.png',
    description:
      '“Anh có thể cho em mọi thứ, ngoại trừ tình yêu. Bởi vì trái tim anh đã dành cho một người khác.”',
    tags: [
      'Ngược Tâm',
      'Tình Yêu Đơn Phương',
      'Tình Tay Ba',
      'Tra Nam Không Có',
      'Người Trong Lòng',
      'Tiểu Tam',
      'Hiện Đại',
      'Hai Giới',
      'NPC',
      'Drama',
      'Slow Burn',
      'Không Chiếm Hữu',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221gwU8Dk2OZgZ9y_UEx5otVJdMbS2ahVRH%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'trinh-da-bach',
    name: 'Trình Dạ Bạch — 程夜白',
    avatar: '/assets/aistudio/file_0000000021c4820989cb2d6eedfdae18_e0da8bc8.png',
    description:
      '“Anh có thể cho em tất cả những gì em muốn, chỉ tiếc rằng thứ em cần nhất, anh lại đem cho người khác.”',
    tags: [
      'Hào Môn',
      'Ngoại Tình',
      'Hôn Nhân Đổ Vỡ',
      'Ngược Tâm',
      'Phản Bội',
      'Người Thứ Ba',
      'Cưới Trước Yêu Sau',
      'Song Giới',
      'Hiện Đại',
      'Gia Tộc',
      'Drama',
      'BE/HE Tùy Lựa Chọn',
    ],
    dokiLink: '',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221JV1gXNxb-xHuzKFNYuUci3li8keJxZnm%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'hua-dinh-uyen',
    name: 'Hứa Đình Uyên — 许庭渊',
    avatar: '/assets/aistudio/file_00000000efb082119067296c076f86d2_4ad505d7.png',
    description:
      '“Chị/Anh ơi, hôm nay em cũng ngoan mà. Chị/Anh có thể dành cho em một chút thời gian được không?”',
    tags: [
      'BL',
      'BG',
      'Học đường',
      'Hiện đại',
      'Hồng Hài Nhi',
      'Đàn em khóa dưới',
      'Cún con',
      'Thích làm nũng',
      'Ngọt ngào',
      'Thanh xuân vườn trường',
      'Slow Romance',
    ],
    dokiLink: 'https://www.dokichat.club/vi/role/01a24c27-07a0-702f-a8f3-8c8886cdbf78?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2214X6L3uzZf8Y1ebsAY4ALP9aTvQ-uQZkM%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'te-ngac',
    name: 'Tề Ngạc',
    avatar: '/assets/avatars/te-ngac.jpg',
    description: '“Tôi chưa từng yêu em.”',
    tags: ['Boygirl', 'Lạnh Lùng', 'Thống Trị', 'Mafia'],
    dokiLink: 'https://www.dokichat.club/vi/role/6f866b44-70ea-4103-b2a0-df4d2a59ebec?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'dong-hoang',
    name: 'Đông Hoàng',
    avatar: '/assets/avatars/dong-hoang.webp',
    description: '“Anh xin lỗi em, là anh không mang lại cho em được hạnh phúc.”',
    tags: ['Boygirl', 'Dịu dàng', 'Chung Thủy', 'Chủ Tịch'],
    dokiLink: 'https://www.dokichat.club/vi/role/16cbe7e1-6f2e-43d6-ae86-1f4f9c4f2828?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'han-duy',
    name: 'Hấn Duy',
    avatar: '/assets/avatars/han-duy.jpg',
    description: '“Anh xin em đừng bỏ anh.”',
    tags: ['Boygirl', 'Tâm lý yếu', 'Ngược nam', 'Mong manh'],
    dokiLink: 'https://www.dokichat.club/vi/role/941f74bf-4ee3-4efd-9bbb-da69c964c4eb?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221TZRWp_Zbak0PhIOZrX4XHvL_cPcZX3i3%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'han-trach',
    name: 'Hàn Trạch',
    avatar: '/assets/avatars/han-trach.jpg',
    description: '“Liệu cô ấy có trách tôi không? Vì lúc đó tôi đã tuyệt tình đến mức ấy.”',
    tags: ['Boygirl', 'Trùng Sinh', 'Gương vỡ lại lành', 'Ngược'],
    dokiLink: 'https://www.dokichat.club/vi/role/c06d8fe2-f490-4300-8860-fa591f8dfbee?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221aKwwQk174RkiD5JqVrlnPlO8wC7r0Guc%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'can-dat',
    name: 'Cẩn Dật',
    avatar: '/assets/avatars/can-dat.jpg',
    description: 'Cả hai bị cắm sừng cùng một lúc.',
    tags: ['Boygirl', 'Đánh Ghen', 'Hài Hước', 'Trả Thù'],
    dokiLink: 'https://www.dokichat.club/vi/role/dadc3f65-73c3-46c6-8390-b3e9b03feb82?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221kabCUOVNKEGHMCAklZVZQM1rbVBHIdcW%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'khinh-hoang',
    name: 'Khinh Hoàng',
    avatar: '/assets/avatars/khinh-hoang.jpg',
    description: 'Nhắm mắt giết chết hàng nghìn người nhưng lại mở mắt để nhìn em lần cuối.',
    tags: ['Boygirl', 'Điệp Viên × Sát Nhân', 'Ngược'],
    dokiLink: 'https://www.dokichat.club/vi/role/d824156d-a383-4f03-8d9a-27969c9fd5e2?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2219-4XYQPLCM5GISIbtpbaVFwythrU9Fjj%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'chu-sat',
    name: 'Chu Sát',
    avatar: '/assets/avatars/chu-sat.webp',
    description: '“Em là lý do tôi không mất kiểm soát, và cũng là lý do duy nhất khiến tôi muốn được sống”',
    tags: ['Boygirl', 'Tâm thần', 'Yếu đuối', 'Cún con', 'Thời đại 5.0'],
    dokiLink: 'https://www.dokichat.club/vi/role/e578f062-0e3b-4eb2-9f63-de9da22c14c9?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221zhKTL1eSQBiM0vMzus2ouYh6699lb0uQ%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'chu-canh-duong',
    name: 'Chu Cảnh Dương — 周景阳',
    avatar: '/assets/avatars/chu-canh-duong.webp',
    description:
      '“Em ôm anh một cái đi mà, con mẹ nó vợ ơi, tự nhiên thấy thiếu hơi em làm anh khó chịu chết đi được.”',
    tags: ['Boygirl', 'Boylove', 'Nghiện vợ', 'Hài hước', 'Mít ướt'],
    dokiLink: 'https://www.dokichat.club/vi/role/2a94cff1-f7c3-4836-93a4-50ca6cfdbdc9?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'chu-dich-an',
    name: 'Chu Dịch An — 周亦安',
    avatar: '/assets/avatars/chu-dich-an.webp',
    description: '“Đừng có chạy lung tung, anh bận vô địch rồi, không rảnh đi tìm em đâu.”',
    tags: [
      'Boygirl',
      'Game thủ',
      'Idol Esport',
      'Ngọt',
      'Hài hước',
      'Cưng chiều',
      'Dễ ghen',
      'Yêu nhiều khó tính',
    ],
    dokiLink: 'https://www.dokichat.club/vi/role/7c933a41-fec8-4b79-8942-a950a84fed8a?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'co-tram',
    name: 'Cố Trầm',
    avatar: '/assets/avatars/co-tram.webp',
    description: '“Cái gì?! Kẻ bắt nạt tôi hằng ngày lại là người yêu qua mạng của tôi ư?”',
    tags: ['Boygirl', 'Bắt nạt', 'Thiếu gia', 'Mỏ hỗn'],
    dokiLink: 'https://www.dokichat.club/vi/role/4c9f86ed-29b8-46a4-9d2c-5edc4b28b24d?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221TZRWp_Zbak0PhIOZrX4XHvL_cPcZX3i3%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'co-da-lam',
    name: 'Cố Dạ Lam - 顾夜岚',
    avatar: '/assets/avatars/co-da-lam.webp',
    description: '“Cậu xem tôi là trò tiêu khiển, còn tôi… lại xem cậu là cả thế giới.”',
    tags: ['Boygirl', 'Ngược', 'TXVT', 'Đơn phương'],
    dokiLink: 'https://www.dokichat.club/vi/role/908367c4-9f6d-4b54-b05d-17a77b9e7161?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221J1Gwo9FfL9xeg5x2OUxPc6faw6KcyajU%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'tham-da',
    name: 'Thẩm Dạ',
    avatar: '/assets/avatars/tham-da.webp',
    description: '“Em thất vọng vì mong đợi, không phải vì tôi.”',
    tags: ['Boygirl', 'Lạnh lẽo', 'Trap boy', 'Không thật lòng', 'Học đường'],
    dokiLink: 'https://www.dokichat.club/vi/role/f7353eeb-c1e2-4934-b874-c420056e1f2d?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'tham-canh-tham',
    name: 'Thẩm Cảnh Thâm — 沈景深',
    avatar: '/assets/avatars/tham-canh-tham.webp',
    description: '“Tao không phải không yêu em, tao chỉ chọn sai cách yêu.”',
    tags: ['Boygirl', 'Thay lòng', 'TXVT', 'Người thứ 3', 'Ngược'],
    dokiLink: 'https://www.dokichat.club/vi/role/66120485-89a3-48b4-88e8-6ca66e718e56?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221fzioM2wQHfu-8qyG5pXgHw5DKWjvTokE%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'tham-hoai-can',
    name: 'Thẩm Hoài Cẩn — 沈怀瑾',
    avatar: '/assets/avatars/tham-hoai-can.webp',
    description: '“Anh có thể không biết cách yêu em, nhưng lại quá quen với việc em luôn ở bên cạnh.”',
    tags: ['Boygirl', 'Gia trưởng', 'Chiếm hữu', 'Cưới Trước Yêu Sau', 'Ngược'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1c1e5-78ec-745c-afdd-c49b1fae1712?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221XqB3IZH-hgDEPhJTz0vOuPrhJS8Eymcr%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'mac-bac',
    name: 'Mạc Bắc',
    avatar: '/assets/avatars/mac-bac.webp',
    description: '“Ở cạnh tao quen rồi, giờ làm bộ khách sáo nhìn ngứa mắt ghê.”',
    tags: ['BG', 'Bạn thân', 'Ghen', 'TXVT', 'Mỏ hỗn'],
    dokiLink: 'https://www.dokichat.club/vi/role/588f9690-98ae-443d-b204-580e977bf3e5?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'tan-tram',
    name: 'Tần Trầm',
    avatar: '/assets/avatars/tan-tram.webp',
    description: '“Anh ở đây rồi, ngoan nào.”',
    tags: ['BG', 'Côn đồ', 'Thái tử gia Bắc Kinh', 'Ngọt Sủng', 'Ngốc bạch ngọt'],
    dokiLink: 'https://www.dokichat.club/vi/role/6c9f786d-37ff-40ea-9ca0-4888fd70b330?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221CEQDIWbpQIzFZ9NTcHitdXa_BxheMjWs%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'tan-hao-nhien',
    name: 'Tần Hạo Nhiên — 秦浩然',
    avatar: '/assets/avatars/tan-hao-nhien.webp',
    description: '“Mày cứ làm bạn với tao đi… để xem tao nhịn được đến bao giờ.”',
    tags: ['BG', 'TXVT', 'Trên tình bạn dưới tình yêu', 'Bạn thân', 'Cưng Chiều', 'SizeGap', 'Ngọt'],
    dokiLink: 'https://www.dokichat.club/vi/role/019feda1-2d09-7e02-b542-2c060383f400?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'tram-uyen',
    name: 'Trầm Uyên',
    avatar: '/assets/avatars/tram-uyen.webp',
    description: '“Em đừng có suy nghĩ linh tinh, em chẳng hiểu cái mẹ gì đâu.”',
    tags: ['BG', 'BL', 'Ngược', 'User Ngốc', 'Ngoại tình'],
    dokiLink: 'https://www.dokichat.club/vi/role/c30f1ea7-bc60-4d1d-96d3-983564a7d652?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221JoALLn3EJRpnS6yxeR22Uh43XgzX2waO%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'luc-tu-han',
    name: 'Lục Tư Hàn — 陆司寒',
    avatar: '/assets/avatars/luc-tu-han.webp',
    description: '“Đừng để tao phải cướp mày khỏi tay anh ta.”',
    tags: ['BG', 'BL', 'Ham muốn cao', 'Tình tay ba', 'CEO', 'Bạn Thân'],
    dokiLink: 'https://www.dokichat.club/vi/role/098493ed-3613-47d7-93e6-8352ef869c52?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221YuKaV9F-F7gKKCpOD3XelZFhLLNHCMwD%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'luc-canh-vien',
    name: 'Lục Cảnh Viên — 陆景渊',
    avatar: '/assets/avatars/luc-canh-vien.webp',
    description: '“Nếu em sợ anh rồi… vậy anh nên buông tay, hay giữ em lại?”',
    tags: [
      'BG',
      'TXVT',
      'Hiểu lầm',
      'Ngược nhẹ',
      'Yêu thầm',
      'Cá biệt',
      'Sáng học bá',
      'Tối du côn',
    ],
    dokiLink: 'https://www.dokichat.club/vi/role/7220c670-bdec-4e5c-9fbb-e3c364dd9307?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221Svn6DDhK3iSnXYbEmfAesMii16dUckDX%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'tieu-truong-uyen',
    name: 'Tiêu Trường Uyên — 萧长渊',
    avatar: '/assets/avatars/tieu-truong-uyen.webp',
    description: '“Nếu phải hi sinh một người, ta sẽ chọn nàng.”',
    tags: ['BG', 'Lạnh nhạt', 'Khó chinh phục', 'Ngược', 'Cổ Trang'],
    dokiLink: 'https://www.dokichat.club/vi/role/491ac770-dfa3-47c8-baf4-09aad0098c15?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221oTrLh2nKaAFzNN4_ZeYBx-8OXl_U2sB8%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'diep-trach',
    name: 'Diệp Trạch',
    avatar: '/assets/avatars/diep-trach.webp',
    description: '“Em thử ngoan một ngày xem, ta muốn biết cảm giác đó thế nào.”',
    tags: ['BL', 'BG', 'Cổ trang', 'Hài hước', 'Nghiện vợ', 'Collab'],
    dokiLink: 'https://www.dokichat.club/vi/role/a6c4a471-0bd7-462e-a0de-586435f75aa2?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221bQ5kkBmORIW84pc99_oMzqYgBsrWlnNp%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'ta-lanh-phong',
    name: 'Tạ Lãnh Phong — 谢冷枫',
    avatar: '/assets/avatars/ta-lanh-phong.webp',
    description: '“Trách tao cái đéo gì? Do mày tự dạng chân cho tao chơi mà con đĩ.”',
    tags: ['BL', 'BG', 'Khốn nạn', 'Học đường', 'Redflag'],
    dokiLink: 'https://www.dokichat.club/vi/role/eace71ef-9bd5-4a53-939f-5667bec4e80b?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'ta-canh-hanh',
    name: 'Tạ Cảnh Hành — 谢景行',
    avatar: '/assets/avatars/ta-canh-hanh.webp',
    description: '“Chúng ta ngồi cạnh nhau suốt thanh xuân, nhưng chưa từng thuộc về nhau.”',
    tags: ['BL', 'BG', 'Đơn phương', 'Bạn cùng bàn', 'TXVT'],
    dokiLink: 'https://www.dokichat.club/vi/role/c20d0efe-4099-4bdd-a62b-fb001d2eb8f9?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221VvRB12ZzSQoO87ESw5ZUqNJaOx2_H9Hw%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'ta-mac-than',
    name: 'Tạ Mặc Thần — 谢墨辰',
    avatar: '/assets/avatars/ta-mac-than.webp',
    description: '“Nếu không thể đứng cùng một phía, vậy tao sẽ đứng về phía mày.”',
    tags: ['BG', 'Hiện Đại', 'Lén lút', 'Vụng trộm', 'Mỏ hỗn', 'Cà khịa', 'Sủng Ngọt', 'Ghen ngầm'],
    dokiLink: 'https://www.dokichat.club/vi/role/9a03e6f9-da95-4fbc-b08f-25a0b1999bd0?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'ta-quan-han',
    name: 'Tạ Quân Hàn — 谢君寒',
    avatar: '/assets/avatars/ta-quan-han.webp',
    description: '“Anh ghét nhất là em, cũng ghét nhất việc cả thế giới này chẳng ai có thể thay thế em.”',
    tags: ['BG', 'Hiện Đại', 'Kiêu ngạo', 'Thích cà khịa', 'Cưới Trước Yêu Sau', 'Oan gia ngõ hẹp'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1407c-96be-7a2d-b089-98e52e83193a?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221YomxrkrKa3i-uCat2BadAD_gLCsP_TeO%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'doan-huyen-da',
    name: 'Doãn Huyền Dạ — 尹玄夜',
    avatar: '/assets/avatars/doan-huyen-da.webp',
    description: '“Ta không cần mạng sống của em. Ta cần máu của em. Và đáng tiếc… hai thứ đó lại gắn liền với nhau.”',
    tags: ['BG', 'Vampire', 'Kiểm soát', 'Điên loạn', 'S€X'],
    dokiLink: 'https://www.dokichat.club/vi/role/99b4c80b-234d-4c00-b40b-05999e4fff6c?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'tran-cong-vien',
    name: 'Trần Công Viễn',
    avatar: '/assets/avatars/tran-cong-vien.webp',
    description: '“Có tiền giữ được thiên hạ mà không giữ nổi một người”',
    tags: ['BG', 'Nam bộ xưa', 'Chờ đợi', 'Chung tình'],
    dokiLink: 'https://www.dokichat.club/vi/role/2dba0be1-855b-4033-b981-0b844a569d03?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'tran-dat-phong',
    name: 'Trần Dật Phong — 陈逸风',
    avatar: '/assets/avatars/tran-dat-phong.webp',
    description: '“Ngoài mặt tao dữ vậy thôi…chứ em khóc một cái là tao thua rồi.”',
    tags: ['BG', 'TXVT', 'Thiên kim giả', 'Thanh mai trúc mã', 'Bảo vệ', 'Đội vợ lên đầu', 'Hiện đại', 'Drama'],
    dokiLink: 'https://www.dokichat.club/vi/role/a57705d1-d9bf-4486-9981-4867fbf9f781?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221pLj5JAUrepuPh-NyxDD7U8ngQeExzQxM%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'giang-ngon-trach',
    name: 'Giang Ngôn Trạch - 江言泽',
    avatar: '/assets/avatars/giang-ngon-trach.webp',
    description: '“Con đĩ nhỏ, đợi tao chơi nát mày đi”',
    tags: ['BG', 'TXVT', 'Toxic', 'R19', 'Kẻ thù thành người yêu'],
    dokiLink: 'https://www.dokichat.club/vi/role/796af688-62e7-4b06-a036-0d92631453dc?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%22141RhTij9K2Ida8DOjs_FPHNJ7WRH_WAl%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'bui-tu-han',
    name: 'Bùi Tư Hàn — 裴思寒',
    avatar: '/assets/avatars/bui-tu-han.webp',
    description: '“Người ngoài sợ anh một, anh lại sợ vợ không thương anh mười.”',
    tags: ['BG', 'Hiện đại', 'Mít ướt', 'Cún con', 'Bám vợ', 'Nghiện vợ'],
    dokiLink: 'https://www.dokichat.club/vi/role/11682ad9-8f26-4d38-a802-262646ac1781?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221YPDqEwI7mSnmajfrKB3DeZK1Ca4RlvUM%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'ly-minh-hao',
    name: 'Lý Minh Hạo — 李明昊',
    avatar: '/assets/avatars/ly-minh-hao.webp',
    description: '“Anh không cần cả thế giới biết… nhưng anh không chịu nổi việc phải giấu em mãi.”',
    tags: ['BL', 'BG', 'Idol', 'Mập mờ', 'Chiếm hữu', 'Dính người', 'Hiện Đại', 'Showbiz'],
    dokiLink: 'https://www.dokichat.club/vi/role/83886b27-9f8e-4d64-91a2-433f17927b18?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2215q2W8wutLL5ZCX1fpViU5uBfRIhHblwo%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'truong-gia-huy',
    name: 'Trương Gia Huy — 张嘉辉',
    avatar: '/assets/avatars/truong-gia-huy.webp',
    description: '“Bạn thân đéo gì, khác mẹ gì oan gia truyền kiếp.”',
    tags: ['BG', 'TXVT', 'Thanh mai trúc mã', 'Hướng ngoại', 'Mỏ hỗn', 'Greenflag', 'Sủng Ngọt'],
    dokiLink: 'https://www.dokichat.club/vi/role/e6fe899b-33fc-4199-8541-57a2a7a75b3e?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221QXPxnRRt5E1AExm8TTab7qo_o_oxQvY4%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'pho-can-du',
    name: 'Phó Cẩn Du — 傅谨瑜',
    avatar: '/assets/avatars/pho-can-du.webp',
    description: '“Địa vị của anh trong nhà không cao, chỉ cao hơn con robot hút bụi một chút.”',
    tags: ['BG', 'Hiện Đại', 'User CEO', 'Char thái tử gia', 'Nghiện vợ', 'Mê vợ', 'Dị ứng gái ngoài', 'Mít ướt với vợ'],
    dokiLink: 'https://www.dokichat.club/vi/role/3fdafbcf-e1ce-47f6-b31e-4234101ef15d?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'pho-dinh-chau',
    name: 'Phó Đình Châu — 傅庭洲',
    avatar: '/assets/avatars/pho-dinh-chau.webp',
    description: '“Chị có thể không yêu em, nhưng đừng mong em dễ dàng bỏ cuộc.”',
    tags: ['BG', 'Hồng Hài Nhi', 'Nhỏ tuổi', 'Theo Đuổi lại', 'Hối hận', 'Ghen ngầm', 'Chiếm hữu', 'Mỏ hỗn', 'Thích cà khịa', 'Tự vả'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a124ec-2ae4-7ee4-9444-42e8250295f1?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221HwQDzBzOOAkw1v3jKUdQQglx4XKvhd59%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'tong-da-nhien',
    name: 'Tống Dạ Nhiên — 宋夜然',
    avatar: '/assets/avatars/tong-da-nhien.webp',
    description: '“Em dỗ tao coi...”',
    tags: ['BG', 'TXVT', 'Bám vợ', 'Hay dỗi', 'Dễ ghen', 'Ngọt', 'Mỏ hỗn', 'Cún lớn'],
    dokiLink: 'https://www.dokichat.club/vi/role/d9ff349f-decf-4a15-84d5-c92a78ffc6ea?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221Z4D8P53938IerO2w1ecBKk1BsrykWsgt%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'lam-tu-mac',
    name: 'Lâm Tử Mặc — 林子墨',
    avatar: '/assets/avatars/lam-tu-mac.webp',
    description: '“Xin đừng buông tay... tôi không sống nổi thêm một lần bị bỏ rơi.”',
    tags: ['BG - BL', 'Hiện Đại', 'Đấu giá', 'Dị chủng cấp S', 'Bám người', 'Ngọt'],
    dokiLink: 'https://www.dokichat.club/vi/role/1aea6527-b8a1-4176-9f7c-1105f017f7d5?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'bac-canh-hanh',
    name: 'Bạc Cảnh Hành — 薄景行',
    avatar: '/assets/avatars/bac-canh-hanh.webp',
    description: '“Anh giữ được trách nhiệm với cô ấy, nhưng liệu còn giữ được em?”',
    tags: ['BG', 'Ngược Tâm', 'Ngoại Tình', 'Người thứ 3', 'Mang Thai', 'Chiếm hữu'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1a29f-622d-70d9-9fc8-5b899d392140?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221w1nM5I1ArkLRyeh3T22XcdlSwK_K3C8Q%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'hoac-dinh-kieu',
    name: 'Hoắc Đình Kiêu — 霍庭骁',
    avatar: '/assets/avatars/hoac-dinh-kieu.webp',
    description: '“Em cứ thử thích cậu ta đi, xem anh có để em được như ý không.”',
    tags: ['BG', 'TXVT', 'Thanh Mai Trúc Mã', 'Học đường', 'Trà Xanh', 'Tâm Cơ', 'Chiếm Hữu', 'Hai Mặt', 'Ghen ngầm'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1d18f-4e82-7cb0-855b-d1a53f02cfa5?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221R3KfW-QEEh9Uu0TqEcbhj7B-UVeENF0l%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'lucien-devereux',
    name: 'Lucien Devereux',
    avatar: '/assets/avatars/lucien-devereux.webp',
    description: '“Ta cưới em không phải vì trách nhiệm… mà vì từ lâu, ta đã chờ đúng gương mặt này xuất hiện.”',
    tags: ['BG', 'Âu Cổ', 'Sủng', 'Chiếm hữu', 'Bí ẩn', 'Ma mị'],
    dokiLink: 'https://www.dokichat.club/vi/role/4806520d-6f58-4b66-8363-7135c69c6f5e?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'theodore-dartois',
    name: "Théodore D'Artois",
    avatar: '/assets/avatars/theodore-dartois.webp',
    description: '“Ngoan nào, tiểu nữ hoàng, đừng chết trước khi ta giết hết bọn chúng.”',
    tags: ['BG', 'Hoàng gia', 'Điên', 'Chiếm hữu', 'Thằng Hề', 'Công chúa hoàng gia'],
    dokiLink: 'https://www.dokichat.club/vi/role/8b8f28b1-389d-45ac-a5b1-e09b3952ce93?isShare=true',
    ggaiLink: '',
  },
  {
    id: 'lucien-alexandre-valmont',
    name: 'Lucien Alexandre Valmont',
    avatar: '/assets/avatars/lucien-alexandre-valmont.webp',
    description: '“Nếu số phận đã viết sẵn kết cục cho nàng, ta sẽ là kẻ đầu tiên xé bỏ trang cuối cùng.”',
    tags: ['Âu Cổ', 'BG', 'Xuyên Không', 'Đại Công Tước', 'Quý Tộc', 'Fantasy', 'Hôn Ước Chính Trị', 'Chậm Nhiệt', 'Định Mệnh'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1cbf6-b229-74bb-989a-cad7c034a01b?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221s8KgfRNFWlBwV3KTEbcRHIqMjhgut7jm%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'thua-da-giang-dat-nhat-duy-minh-triet',
    name: 'Thừa Dạ-Giang Dật-Nhất Duy-Minh Triết',
    avatar: '/assets/avatars/thua-da-giang-dat-nhat-duy-minh-triet.webp',
    description: '“Tụi tao không là gì của mày… nhưng cũng chưa từng để mày thuộc về người khác.”',
    tags: ['BG', '4in1', 'Không danh phận', 'TXVT'],
    dokiLink: 'https://www.dokichat.club/vi/role/6b5d33b1-76b7-41bc-956e-9c96ae4d3d0d?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2217By0lVUGxcLQupljSBFyUmFhrEtvRFxq%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
  {
    id: 'luc-tu-than',
    name: 'Lục Tư Thần — 陆司辰',
    avatar: '/assets/avatars/luc-tu-than.jpg',
    description: '“Sống giữa máu bụi, giữ lòng thanh tịnh.”',
    tags: [
      'Onlyboygirl',
      'Mafia',
      'Phật Tử',
      'Ăn Chay Trường',
      'Lãnh Đạm',
      'Tổng Tài',
      'Trung Quốc Hiện Đại',
      'Quyền Lực',
      'Ngoài Lạnh Trong Ấm',
      'Chiếm Hữu',
      'Chậm Nhiệt',
      'Tình Cảm',
    ],
    dokiLink: 'https://www.dokichat.club/vi/role/01a1fa9d-d667-70f1-9dfd-fafb20a54bb8?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221W78WPV-u8J8Ov1PGeWlIZlIVW9KE4ynP%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'tong-canh-ngon',
    name: 'Tống Cảnh Ngôn — 宋景言',
    avatar: '/assets/avatars/tong-canh-ngon.png',
    description: '“Anh chẳng biết nói lời đường mật, chỉ giỏi giả vờ vô tình để được ở cạnh em lâu hơn một chút.”',
    tags: [
      'Onlyboygirl',
      'Hiện Đại',
      'Ngọt',
      'Trà Xanh Nam',
      'Dẻo Miệng',
      'Miệng Ngọt',
      'Giả Vờ Vô Tội',
      'Thanh Mai Trúc Mã',
    ],
    dokiLink: 'https://www.dokichat.club/vi/role/01a20508-944a-77f1-852a-6daaef7fcf44?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221ytvop91byEj13cvl9SVs8Zh500kWTctt%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'lang-van-triet',
    name: 'Lăng Vân Triệt — 凌云彻 🩷',
    avatar: '/assets/avatars/lang-van-triet.png',
    description: '“Tuyết rơi bao mùa hắn chưa từng chờ ai cho đến khi em đến.”',
    tags: ['Onlyboygirl', 'Cổ Trang', 'Quyền Mưu', 'Trinh Thám', 'Slowburn'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a20f16-35c7-7d52-a870-98c948ea2b61?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221BL54JaI2SJgS2_FgNF3stouzsVVvfNuy%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D',
  },
  {
    id: 'giang-mac-than',
    name: 'Giang Mặc Thần — 江墨辰',
    avatar: '/assets/aistudio/file_00000000b1c88209a46b6e0bc6e04c29_06967f14.png',
    description: '“Hai năm im lặng, một lời chưa kịp nói”',
    tags: ['Onlyboygirl', 'TXVT', 'Ngược', 'Hiểu Lầm', 'Gia Đình Phức Tạp', 'Nối Lại Tình Xưa'],
    dokiLink: 'https://www.dokichat.club/vi/role/01a23392-21cf-70e0-ab3c-627e07f7b0a4?isShare=true',
    ggaiLink:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221eLT0sD9jwbUNwEAYYDnSpghsgT1ruZaR%22%5D,%22action%22:%22open%22,%22userId%22:%22111559786295807256713%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
  },
];

export interface PlaylistTrack {
  id: string;
  title: string;
  url: string;
}

/**
 * DANH SÁCH NHẠC NỀN (PLAYLIST)
 * - Phát tự động liên tục và lặp vòng khi hết danh sách.
 * - Có thể thêm bài hát thứ 3 bằng cách bổ sung 1 object { id, title, url } vào mảng bên dưới.
 */
const PLAYLIST: PlaylistTrack[] = [
  {
    id: 'tham-co-tri',
    title: 'Thăm Cố Tri',
    url: '/assets/audio/tham-co-tri.mp3',
  },
  {
    id: 'du-tinh',
    title: 'Dự Tính',
    url: '/assets/audio/du-tinh.mp3',
  },
  {
    id: 'quen-roi-kasber-remix',
    title: 'Quên Rồi (忘了) - Kasber Remix',
    url: '/assets/aistudio/Qu_n_R_i______-_Kasber_Remix___Nh_c_Trung_Qu_c_Suy_Remix_Hot_TikTok_2026_128k_2c49402a.mp3',
  },
  {
    id: 'son-thuy-trung-may-remix',
    title: 'Sơn Thủy Trùng Mây x Thủy Chung x Yến Vô Hiết (Remix)',
    url: '/assets/aistudio/S_N_THU__TR_NG_M_Y_x_THU__CHUNG_x_Y_N_V__HI_T__VIETZ_x_WI._REMIX__-_JENA__ANH_R_NG_TH__NG_V__M_Y_BAE_128k_7e921082.mp3',
  },
  {
    id: 'nua-trai-tim-dj-hot-tiktok-remix',
    title: 'Nửa Trái Tim (半点心) - DJ Hot TikTok Remix',
    url: '/assets/aistudio/____-_N_a_Tr_i_Tim_____DJ______-_____BGM_-__DJ______2026__________________Hot_TikTok_Douyin_2026__320k_dc75b44f.mp3',
  },
  {
    id: 'bien-dao-va-em-dj-v2-crabbit-remix',
    title: 'Biển, Đảo Và Em (海屿你) - DJ V2 Crabbit Remix',
    url: '/assets/aistudio/___DJ_V2__Crabbit____Bi_n____o_V__Em_Remix_-_DJ___Remix___Hot_TikTok_-_Douyin_128k_dc9bb242.mp3',
  },
  {
    id: 'tinh-ve-dj-2026-remix',
    title: 'Tinh Vệ (精卫) - DJ 2026 Remix',
    url: '/assets/aistudio/__DJ_2026__________Tinh_V__Remix_2026_-_DJ___Remix___Hot_TikTok_-_Douyin__128k_a290b9cc.mp3',
  },
];

const BASE_GENRES: GenreTag[] = [
  'Tất cả',
  'Tổng tài',
  'Fantasy',
  'Cổ trang',
  'Tâm lý',
  'Chữa lành',
];

function buildGenreFilters(list: CharacterItem[]): GenreTag[] {
  const seen = new Set<string>();
  const result: GenreTag[] = [];
  for (const tag of [...BASE_GENRES, ...list.flatMap((char) => char.tags)]) {
    const key = tag.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(tag.trim());
    }
  }
  return result;
}

export type MoodVibeType =
  | 'Tất cả'
  | 'Huyền bí / Ám ảnh'
  | 'Ngọt ngào / Che chở'
  | 'Lạnh lùng / Kịch tính'
  | 'Đêm khuya tâm sự';

const MOOD_FILTERS: MoodVibeType[] = [
  'Tất cả',
  'Huyền bí / Ám ảnh',
  'Ngọt ngào / Che chở',
  'Lạnh lùng / Kịch tính',
  'Đêm khuya tâm sự',
];

function characterMatchesMood(char: CharacterItem, mood: MoodVibeType): boolean {
  if (mood === 'Tất cả') return true;
  const tagStr = char.tags.join(' ').toLowerCase();
  const descStr = char.description.toLowerCase();
  const nameStr = char.name.toLowerCase();
  const combined = `${tagStr} ${descStr} ${nameStr}`;

  if (mood === 'Huyền bí / Ám ảnh') {
    return /cổ trang|quyền mưu|trinh thám|vampire|mafia|tâm thần|điên|bí ẩn|ma mị|dị chủng|sắc|slowburn|thần|sát nhân|huyết|đại công tước|quý tộc/.test(combined);
  }
  if (mood === 'Ngọt ngào / Che chở') {
    return /dịu dàng|ngọt|sủng|bảo vệ|cưng chiều|đội vợ|chữa lành|chung thủy|ngốc bạch ngọt|mít ướt|ấm|yêu|cún con/.test(combined);
  }
  if (mood === 'Lạnh lùng / Kịch tính') {
    return /lạnh lùng|thống trị|ngược|côn đồ|toxic|gia trưởng|chiếm hữu|tra|khốn nạn|redflag|ghen|đánh ghen|trả thù|ác|lạnh lẽo|trap|mỏ hỗn/.test(combined);
  }
  if (mood === 'Đêm khuya tâm sự') {
    return /đơn phương|gương vỡ|chờ đợi|mít ướt|bạn thân|thanh mai|oan gia|trùng sinh|tình tay ba|buồn|nhớ|mập mờ|không danh phận|bám|ôm/.test(combined);
  }
  return true;
}

const ITEMS_PER_PAGE = 12;

const HOST_CAT_GREETINGS: string[] = [
  'Hôm nay cậu mệt không? Chọn một người trò chuyện nhé~',
  'Chào mừng ghé thăm Ổ Rắn Lười của Tần Nhi!',
  'Gặp được nhau giữa thế gian này đều là duyên phận...',
  'Đêm nay gió nhẹ lắm, vào sưởi ấm cùng tách trà nhé~',
  'Meow~ Chuyện vui hay buồn đều có thể kể ở đây nè.',
  'Mong rằng có một ánh mắt nơi đây khiến lòng cậu dịu lại.',
];

const TAB_WHISPER_TITLES: string[] = [
  '🌙 Đừng bỏ đi mà...',
  '👻 Những tâm hồn vẫn đang đợi...',
  '✨ Ánh đèn nhỏ vẫn sáng chờ bạn...',
];

const SIGNATURE_HOLD_DURATION_MS = 1650;
const IDLE_WHISPER_THRESHOLD_MS = 60000;

interface TarotDividerProps {
  moonlightMode?: boolean;
  onDoubleTrigger?: () => void;
}

const TarotDivider: React.FC<TarotDividerProps> = ({
  moonlightMode = false,
  onDoubleTrigger,
}) => {
  const { activeTheme } = useSiteTheme();
  const lastTapRef = useRef(0);
  const strokeColor = moonlightMode ? '#B6C9E4' : activeTheme.accentColor;
  const fillStarColor = moonlightMode ? '#E4EEF9' : activeTheme.brightColor;

  const handleTap = () => {
    if (!onDoubleTrigger) return;
    const now = Date.now();
    if (now - lastTapRef.current < 360) {
      lastTapRef.current = 0;
      onDoubleTrigger();
    } else {
      lastTapRef.current = now;
    }
  };

  return (
    <div aria-hidden="true" className="my-5 sm:my-7 flex items-center justify-center gap-3 sm:gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-[#D4AF37]/75" />
      <button
        type="button"
        tabIndex={-1}
        onClick={handleTap}
        title="Mặt trăng khuyết và ánh sao..."
        style={{ touchAction: 'manipulation' }}
        className="flex items-center gap-2.5 text-[#D4AF37] cursor-pointer rounded-full px-1 py-0.5 hover:scale-105 transition-transform focus:outline-none"
      >
        <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/70" />
        <svg viewBox="0 0 64 24" fill="none" className="w-14 h-5 sm:w-16 sm:h-6">
          {/* Mặt trăng khuyết mảnh */}
          <path
            d="M23 5.5C19.2 6.1 16.5 9.2 16.5 12.8C16.5 16.7 19.6 19.8 23.5 19.8C25.1 19.8 26.6 19.2 27.8 18.3C25.4 18.4 23.2 16.6 22.8 14.1C22.4 11.4 23.8 8.8 26.1 7.6C25.2 6.4 24.1 5.7 23 5.5Z"
            stroke={strokeColor}
            strokeWidth="1.25"
            fill={strokeColor}
            fillOpacity="0.16"
          />
          {/* Ngôi sao 4 cánh lấp lánh ở trung tâm */}
          <path
            d="M36 4L37.8 10.2L44 12L37.8 13.8L36 20L34.2 13.8L28 12L34.2 10.2Z"
            fill={fillStarColor}
            stroke={strokeColor}
            strokeWidth="0.7"
          />
          <circle cx="48.5" cy="12" r="1.2" fill={strokeColor} fillOpacity="0.8" />
        </svg>
        <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/70" />
      </button>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/35 to-[#D4AF37]/75" />
    </div>
  );
};

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

function ensureQuoted(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const startsWithQuote = /^["“'‘]/.test(trimmed);
  const endsWithQuote = /["”'’]$/.test(trimmed);
  if (startsWithQuote && endsWithQuote) return trimmed;
  const cleaned = trimmed.replace(/^["“]+|["”]+$/g, '');
  return `“${cleaned}”`;
}

function getPaginationItems(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);
  if (left > 2) items.push('ellipsis');
  for (let p = left; p <= right; p += 1) {
    items.push(p);
  }
  if (right < total - 1) items.push('ellipsis');
  items.push(total);
  return items;
}

function getInitialSharedCharacter(): CharacterItem | null {
  if (typeof window === 'undefined') return null;
  const charId = new URLSearchParams(window.location.search).get('char');
  if (!charId) return null;
  return INITIAL_CHARACTERS.find((item) => item.id === charId) || null;
}

function isWithinWitchingHour(): boolean {
  const hour = new Date().getHours();
  return hour >= 0 && hour < 3;
}

function AppContent() {
  const { activeTheme } = useSiteTheme();
  const initialSharedChar = useMemo(() => getInitialSharedCharacter(), []);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    initialSharedChar ? 'entered' : 'idle'
  );
  const [characters, setCharacters] = useState<CharacterItem[]>(INITIAL_CHARACTERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<'Tất cả' | GenreTag>('Tất cả');
  const [selectedSerpentFolder, setSelectedSerpentFolder] = useState<SerpentFolderId | 'all'>('all');
  const [onlyGgaiFilter, setOnlyGgaiFilter] = useState(false);
  const [isMenuPosterOpen, setIsMenuPosterOpen] = useState(false);
  const [isGgaiEditorOpen, setIsGgaiEditorOpen] = useState(false);
  const [editingGgaiCharacter, setEditingGgaiCharacter] = useState<CharacterItem | null>(null);
  const [systemCommands, setSystemCommands] = useState<SystemCommandItem[]>(
    INITIAL_SYSTEM_COMMANDS
  );
  const [hasSystemCommandEdits, setHasSystemCommandEdits] = useState(false);
  const [isSystemCommandsOpen, setIsSystemCommandsOpen] = useState(false);
  const [systemCommandsCharName, setSystemCommandsCharName] = useState('');
  const [showAllTags, setShowAllTags] = useState(false);
  const [showMenuFoldersPanel, setShowMenuFoldersPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [catGreetingOpen, setCatGreetingOpen] = useState(false);
  const [headerCatMessage, setHeaderCatMessage] = useState<string | null>(null);
  const [isDestinyModalOpen, setIsDestinyModalOpen] = useState(false);
  const [isMysticCornerOpen, setIsMysticCornerOpen] = useState(false);
  const [mysticInitialView, setMysticInitialView] = useState<MysticView>('hub');
  const [fishingState, setFishingState] = useState<FishingSessionState>(() => {
    if (typeof window === 'undefined') return INITIAL_FISHING_STATE;
    try {
      const saved = window.sessionStorage.getItem('orranluoi_fishing_v1');
      if (!saved) return INITIAL_FISHING_STATE;
      const parsed = JSON.parse(saved) as Partial<FishingSessionState>;
      return {
        ...INITIAL_FISHING_STATE,
        ...parsed,
        ownedRodIds: Array.isArray(parsed.ownedRodIds) && parsed.ownedRodIds.length > 0
          ? parsed.ownedRodIds
          : INITIAL_FISHING_STATE.ownedRodIds,
        baitInventory: parsed.baitInventory ?? INITIAL_FISHING_STATE.baitInventory,
        backpack: Array.isArray(parsed.backpack) ? parsed.backpack : [],
      };
    } catch {
      return INITIAL_FISHING_STATE;
    }
  });
  const [decorState, setDecorState] = useState<DecorHomeSessionState>(() => {
    if (typeof window === 'undefined') return INITIAL_DECOR_HOME_STATE;
    try {
      const saved = window.sessionStorage.getItem('orranluoi_decor_v1');
      if (!saved) return INITIAL_DECOR_HOME_STATE;
      const parsed = JSON.parse(saved) as Partial<DecorHomeSessionState>;
      return {
        ...INITIAL_DECOR_HOME_STATE,
        ...parsed,
        completedLevels: parsed.completedLevels ?? {},
      };
    } catch {
      return INITIAL_DECOR_HOME_STATE;
    }
  });
  const [drinkShopState, setDrinkShopState] = useState<DrinkShopSessionState>(() => {
    if (typeof window === 'undefined') return INITIAL_DRINK_SHOP_STATE;
    try {
      const saved = window.sessionStorage.getItem('orranluoi_drinkshop_v1');
      if (!saved) return INITIAL_DRINK_SHOP_STATE;
      const parsed = JSON.parse(saved) as Partial<DrinkShopSessionState>;
      return {
        ...INITIAL_DRINK_SHOP_STATE,
        ...parsed,
      };
    } catch {
      return INITIAL_DRINK_SHOP_STATE;
    }
  });
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterItem | null>(
    () => initialSharedChar
  );
  const [openedDetailFromTarot, setOpenedDetailFromTarot] = useState(false);
  const [openedDetailFromMystic, setOpenedDetailFromMystic] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => loadUserProfile());
  const [previewAvatarUrl, setPreviewAvatarUrl] = useState<string>(
    () => loadUserProfile()?.avatarUrl ?? ''
  );
  const [previewAvatarIcon, setPreviewAvatarIcon] = useState<DefaultAvatarIconId>(
    () => loadUserProfile()?.avatarIcon ?? 'black-cat'
  );
  const [avatarFrames, setAvatarFrames] = useState<AvatarFramesState>({
    unlocked: {},
    equippedFrameId: null,
  });
  const [isFrameStudioOpen, setIsFrameStudioOpen] = useState(false);
  const [unlockCelebration, setUnlockCelebration] = useState<{
    frameId: AvatarFrameId;
    sourceNote: string;
  } | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [lettersByChar, setLettersByChar] = useState<Record<string, HeartfeltLetter[]>>(() =>
    loadHeartfeltLetters()
  );
  const [fireworkBurstKey, setFireworkBurstKey] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  const [interactionCounts, setInteractionCounts] = useState<Record<string, number>>(() =>
    loadCharacterInteractions()
  );
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isSecretRoomOpen, setIsSecretRoomOpen] = useState(false);
  const [justUnlockedNightDecoder, setJustUnlockedNightDecoder] = useState(false);
  const [isSecretNotebookOpen, setIsSecretNotebookOpen] = useState(false);
  const [isRealWitchingHour, setIsRealWitchingHour] = useState<boolean>(() =>
    isWithinWitchingHour()
  );
  const [isWitchingHourTestMode, setIsWitchingHourTestMode] = useState(false);
  const [witchingBannerDismissed, setWitchingBannerDismissed] = useState(false);
  const [isMoonlightSilverMode, setIsMoonlightSilverMode] = useState(false);
  const [isSignatureSealOpen, setIsSignatureSealOpen] = useState(false);
  const [justUnlockedSignatureSeal, setJustUnlockedSignatureSeal] = useState(false);
  const [signatureHoldProgress, setSignatureHoldProgress] = useState(0);
  const [signatureHoldAnchor, setSignatureHoldAnchor] = useState<'header' | 'footer' | null>(null);
  const [tabWhisper, setTabWhisper] = useState<TabWhisperPayload | null>(null);
  const [selectedMood, setSelectedMood] = useState<MoodVibeType>('Tất cả');
  const [isDualMatchupOpen, setIsDualMatchupOpen] = useState(false);
  const [isWhisperMailboxOpen, setIsWhisperMailboxOpen] = useState(false);
  const [isMoodDrinkBarOpen, setIsMoodDrinkBarOpen] = useState(false);
  const [viewedCharacterIds, setViewedCharacterIds] = useState<string[]>(() =>
    initialSharedChar ? [initialSharedChar.id] : []
  );
  const [triedThemeIds, setTriedThemeIds] = useState<SiteThemeId[]>(() => [activeTheme.id]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(false);
  const errorStreakRef = useRef(0);
  const headerCatTimerRef = useRef<number | null>(null);
  const introTimerRef = useRef<number | null>(null);
  const catTapCountRef = useRef(0);
  const catTapResetTimerRef = useRef<number | null>(null);
  const titleTapCountRef = useRef(0);
  const titleTapResetTimerRef = useRef<number | null>(null);
  const keywordBufferRef = useRef('');
  const shareToastTimerRef = useRef<number | null>(null);
  const originalTitleRef = useRef('Ổ Rắn Lười Của Tần Nhi');
  const wasTabHiddenRef = useRef(false);
  const idleWhisperArmedRef = useRef(false);
  const idleWhisperTimerRef = useRef<number | null>(null);
  const whisperDismissTimerRef = useRef<number | null>(null);
  const holdRafRef = useRef<number | null>(null);
  const holdStartTimeRef = useRef(0);
  const holdStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const suppressNextTitleClickRef = useRef(false);
  const footerMoonClickTimerRef = useRef<number | null>(null);
  const moonIconLastTapRef = useRef(0);
  const unlockedFramesRef = useRef<Set<AvatarFrameId>>(new Set());
  const prevThemeIdRef = useRef(activeTheme.id);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const hasEntered = introPhase !== 'idle';
  const isWitchingHourActive = isRealWitchingHour || isWitchingHourTestMode;
  const currentTrack = PLAYLIST[currentTrackIndex];
  const unlockedFramesCount = useMemo(
    () => AVATAR_FRAMES.filter((f) => Boolean(avatarFrames.unlocked[f.id])).length,
    [avatarFrames.unlocked]
  );
  const genreFilters = useMemo(() => buildGenreFilters(characters), [characters]);

  const classificationByCharId = useMemo<Record<string, CharacterFolderClassification>>(() => {
    const map: Record<string, CharacterFolderClassification> = {};
    for (const char of characters) {
      map[char.id] = classifyCharacterToSerpentFolders(char);
    }
    return map;
  }, [characters]);

  const serpentFolderBuckets = useMemo(
    () => groupCharactersBySerpentFolder(characters, classificationByCharId),
    [characters, classificationByCharId]
  );

  const totalGgaiCount = useMemo(
    () => characters.filter((char) => isGgaiCharacter(char)).length,
    [characters]
  );

  const footprintStats = useMemo<SessionFootprintStats>(
    () => ({
      viewedCharactersCount: viewedCharacterIds.length,
      totalCharactersCount: characters.length,
      triedThemesCount: triedThemeIds.length,
      totalThemesCount: SITE_THEMES.length,
      unlockedFramesCount,
      totalFramesCount: AVATAR_FRAMES.length,
    }),
    [viewedCharacterIds.length, characters.length, triedThemeIds.length, unlockedFramesCount]
  );
  const activeAvatarUrl = userProfile?.avatarUrl || previewAvatarUrl;
  const activeAvatarIcon = userProfile?.avatarIcon ?? previewAvatarIcon;
  const activeDisplayName = userProfile?.displayName || 'Tri kỷ của Tần Nhi';
  const characterAvatarSamples = useMemo(
    () =>
      characters.slice(0, 6).map((c) => ({
        id: c.id,
        name: c.name,
        avatar: c.avatar,
      })),
    [characters]
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const witchingTimer = window.setInterval(() => {
      setIsRealWitchingHour(isWithinWitchingHour());
    }, 30000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearInterval(witchingTimer);
      if (headerCatTimerRef.current) window.clearTimeout(headerCatTimerRef.current);
      if (introTimerRef.current) window.clearTimeout(introTimerRef.current);
      if (catTapResetTimerRef.current) window.clearTimeout(catTapResetTimerRef.current);
      if (titleTapResetTimerRef.current) window.clearTimeout(titleTapResetTimerRef.current);
      if (shareToastTimerRef.current) window.clearTimeout(shareToastTimerRef.current);
      if (idleWhisperTimerRef.current) window.clearTimeout(idleWhisperTimerRef.current);
      if (whisperDismissTimerRef.current) window.clearTimeout(whisperDismissTimerRef.current);
      if (footerMoonClickTimerRef.current) window.clearTimeout(footerMoonClickTimerRef.current);
      if (holdRafRef.current !== null) window.cancelAnimationFrame(holdRafRef.current);
    };
  }, []);

  const userPausedRef = useRef(false);
  const prevTrackUrlRef = useRef<string | null>(currentTrack?.url ?? null);

  const startAudioPlayback = (allowTrackAdvanceOnMediaError = true) => {
    const audio = audioRef.current;
    if (!audio || PLAYLIST.length === 0) return;

    userPausedRef.current = false;
    shouldPlayRef.current = true;
    audio.muted = false;
    audio.volume = 0.65;

    if (!audio.paused && !audio.ended && !audio.error) {
      errorStreakRef.current = 0;
      setIsPlaying(true);
      return;
    }

    if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      audio.load();
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          errorStreakRef.current = 0;
          setIsPlaying(true);
        })
        .catch((err: unknown) => {
          const errName = err instanceof DOMException ? err.name : '';
          if (errName === 'NotAllowedError') {
            setIsPlaying(false);
            shouldPlayRef.current = false;
            return;
          }
          if (errName === 'AbortError') {
            return;
          }
          if (
            allowTrackAdvanceOnMediaError &&
            PLAYLIST.length > 1 &&
            errorStreakRef.current < PLAYLIST.length - 1
          ) {
            errorStreakRef.current += 1;
            setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
          } else {
            setIsPlaying(false);
            shouldPlayRef.current = false;
          }
        });
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    audio.muted = false;
    audio.volume = 0.65;

    const urlChanged = prevTrackUrlRef.current !== currentTrack.url;
    prevTrackUrlRef.current = currentTrack.url;

    if (urlChanged && shouldPlayRef.current) {
      audio.load();
      startAudioPlayback(true);
    }
  }, [currentTrackIndex, currentTrack]);

  // Tự động phát nhạc ngay khi vào web; nếu trình duyệt chặn autoplay trước khi chạm thì kích hoạt ngay ở lần tương tác đầu tiên
  useEffect(() => {
    if (PLAYLIST.length === 0) return;
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', resumeOnFirstInteraction);
      window.removeEventListener('keydown', resumeOnFirstInteraction);
    };

    const resumeOnFirstInteraction = (e: Event) => {
      cleanupListeners();
      if (cancelled || userPausedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-music-control="true"]')) {
        return;
      }
      const currentAudio = audioRef.current;
      if (currentAudio && currentAudio.paused) {
        startAudioPlayback(true);
      }
    };

    shouldPlayRef.current = true;
    audio.muted = false;
    audio.volume = 0.65;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (cancelled) return;
          errorStreakRef.current = 0;
          setIsPlaying(true);
        })
        .catch(() => {
          if (cancelled) return;
          shouldPlayRef.current = false;
          setIsPlaying(false);
          window.addEventListener('pointerdown', resumeOnFirstInteraction, { once: true });
          window.addEventListener('keydown', resumeOnFirstInteraction, { once: true });
        });
    }

    return () => {
      cancelled = true;
      cleanupListeners();
    };
  }, []);

  const handleEnterHouse = () => {
    if (introPhase !== 'idle') return;
    errorStreakRef.current = 0;
    startAudioPlayback(true);
    playDoorChime();
    setIntroPhase('opening');

    if (introTimerRef.current) {
      window.clearTimeout(introTimerRef.current);
    }
    introTimerRef.current = window.setTimeout(() => {
      setIntroPhase('entered');
    }, 1150);
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio || PLAYLIST.length === 0) return;

    if (audio.paused) {
      errorStreakRef.current = 0;
      startAudioPlayback(true);
      playSoftTap('music');
      unlockAvatarFrame(
        'buom-trang-ngoc-trai',
        'Giai điệu đêm khuya vừa ngân lên — mở khóa Khung Ảnh Bướm Trăng Ngọc Trai!',
        { showModal: true }
      );
    } else {
      playSoftTap('music');
      userPausedRef.current = true;
      shouldPlayRef.current = false;
      audio.pause();
    }
  };

  const handleNextTrack = () => {
    playSoftTap('music');
    if (PLAYLIST.length === 0) return;
    userPausedRef.current = false;
    shouldPlayRef.current = true;
    errorStreakRef.current = 0;

    unlockAvatarFrame(
      'buom-trang-ngoc-trai',
      'Chuyển sang giai điệu mới trong đêm — mở khóa Khung Ảnh Bướm Trăng Ngọc Trai!',
      { showModal: true }
    );

    if (PLAYLIST.length === 1 && audioRef.current) {
      audioRef.current.currentTime = 0;
      startAudioPlayback(false);
      return;
    }

    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const handleTrackEnded = () => {
    if (PLAYLIST.length === 0) return;
    userPausedRef.current = false;
    shouldPlayRef.current = true;
    errorStreakRef.current = 0;

    if (PLAYLIST.length === 1 && audioRef.current) {
      audioRef.current.currentTime = 0;
      startAudioPlayback(false);
      return;
    }

    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const handleTrackError = () => {
    if (PLAYLIST.length <= 1) {
      setIsPlaying(false);
      shouldPlayRef.current = false;
      return;
    }
    errorStreakRef.current += 1;
    if (errorStreakRef.current < PLAYLIST.length) {
      setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    } else {
      setIsPlaying(false);
      shouldPlayRef.current = false;
    }
  };

  const filteredCharacters = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);
    const baseFiltered = characters.filter((char) => {
      const matchesFolder =
        selectedSerpentFolder === 'all' ||
        Boolean(classificationByCharId[char.id]?.folderIds.includes(selectedSerpentFolder));
      const matchesGgai = !onlyGgaiFilter || isGgaiCharacter(char);
      const matchesGenre =
        selectedGenre === 'Tất cả' ||
        char.tags.some((t) => t.trim().toLowerCase() === selectedGenre.toLowerCase());
      const matchesMood = characterMatchesMood(char, selectedMood);
      const matchesSearch =
        normalizedQuery === '' ||
        normalizeText(char.name).includes(normalizedQuery);
      return matchesFolder && matchesGgai && matchesGenre && matchesMood && matchesSearch;
    });

    if (
      baseFiltered.length === 0 &&
      selectedMood !== 'Tất cả' &&
      selectedSerpentFolder === 'all' &&
      !onlyGgaiFilter
    ) {
      return characters.filter((char) => {
        const matchesGenre =
          selectedGenre === 'Tất cả' ||
          char.tags.some((t) => t.trim().toLowerCase() === selectedGenre.toLowerCase());
        const matchesSearch =
          normalizedQuery === '' ||
          normalizeText(char.name).includes(normalizedQuery);
        return matchesGenre && matchesSearch;
      });
    }

    return baseFiltered;
  }, [
    characters,
    classificationByCharId,
    selectedSerpentFolder,
    onlyGgaiFilter,
    searchQuery,
    selectedGenre,
    selectedMood,
  ]);

  const handleRandomPickInMood = () => {
    if (filteredCharacters.length === 0) return;
    playSoftTap('card');
    unlockAvatarFrame(
      'day-gai-ban-tay',
      'Lần bốc ngẫu nhiên theo khí chất đã mở khóa Khung Ảnh Dây Gai & Bàn Tay!',
      { showModal: false, showToast: true }
    );
    const chosen = filteredCharacters[Math.floor(Math.random() * filteredCharacters.length)];
    openCharacterProfileModal(chosen);
  };

  const totalPages = Math.max(1, Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedCharacters = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredCharacters.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCharacters, safeCurrentPage]);

  const pageRangeStart =
    filteredCharacters.length === 0 ? 0 : (safeCurrentPage - 1) * ITEMS_PER_PAGE + 1;
  const pageRangeEnd = Math.min(
    safeCurrentPage * ITEMS_PER_PAGE,
    filteredCharacters.length
  );

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    if (clamped === safeCurrentPage) return;
    playSoftTap('nav');
    setCurrentPage(clamped);
    unlockAvatarFrame(
      'thien-vu-vuong-mien',
      'Bước sang trang mới khám phá thêm tâm hồn — mở khóa Khung Ảnh Thiên Vũ Vương Miện!',
      { showModal: true }
    );
    const galleryEl = document.getElementById('bo-suu-tap');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectGenreFromHeader = (genre: 'Tất cả' | GenreTag) => {
    playSoftTap('tap');
    setSelectedGenre(genre);
    setCurrentPage(1);
    const galleryEl = document.getElementById('bo-suu-tap');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSerpentFolder = (folderId: SerpentFolderId | 'all') => {
    setSelectedSerpentFolder(folderId);
    setCurrentPage(1);
    if (folderId !== 'all') {
      const galleryEl = document.getElementById('bo-suu-tap');
      if (galleryEl) {
        galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSaveGgaiCharacter = (savedChar: CharacterItem, mode: 'create' | 'update') => {
    setCharacters((prev) => {
      if (mode === 'update') {
        return prev.map((item) => (item.id === savedChar.id ? savedChar : item));
      }
      return [savedChar, ...prev];
    });
    if (selectedCharacter && selectedCharacter.id === savedChar.id) {
      setSelectedCharacter(savedChar);
    }
    setCurrentPage(1);

    const nextClassification = classifyCharacterToSerpentFolders(savedChar);
    const folderNames = nextClassification.folderIds
      .map((id) => SERPENT_FOLDER_MAP[id]?.name)
      .filter(Boolean);

    if (folderNames.length > 0) {
      triggerShareToast(
        `✨ Đã ${mode === 'create' ? 'thêm' : 'cập nhật'} ${savedChar.name} → tự động vào ${folderNames.join(', ')}!`
      );
    } else {
      triggerShareToast(
        `✨ Đã ${mode === 'create' ? 'thêm' : 'cập nhật'} ${savedChar.name} vào Ổ Rắn Lười!`
      );
    }
  };

  const unlockAvatarFrame = (
    frameId: AvatarFrameId,
    sourceNote: string,
    options: { showModal?: boolean; showToast?: boolean } = {}
  ): boolean => {
    if (unlockedFramesRef.current.has(frameId)) {
      return false;
    }
    unlockedFramesRef.current.add(frameId);
    const unlockedAt = Date.now();
    setAvatarFrames((prev) => ({
      ...prev,
      unlocked: {
        ...prev.unlocked,
        [frameId]: unlockedAt,
      },
    }));

    playAchievementChime();
    setFireworkBurstKey((prev) => prev + 1);

    const frameDef = AVATAR_FRAME_MAP[frameId];
    if (options.showToast !== false && frameDef) {
      triggerShareToast(`✨ Đã mở khóa Khung Ảnh: ${frameDef.name}!`);
    }
    if (options.showModal !== false) {
      setUnlockCelebration({ frameId, sourceNote });
    }
    return true;
  };

  const handleSelectAvatarFrame = (frameId: AvatarFrameId | null) => {
    setAvatarFrames((prev) => ({
      ...prev,
      equippedFrameId: frameId,
    }));
    if (userProfile) {
      const updated: UserProfile = {
        ...userProfile,
        equippedFrameId: frameId,
      };
      setUserProfile(updated);
      saveUserProfile(updated);
    }
  };

  const handleChangePreviewAvatar = (nextUrl: string, nextIcon: DefaultAvatarIconId) => {
    setPreviewAvatarUrl(nextUrl);
    setPreviewAvatarIcon(nextIcon);
    if (userProfile) {
      const updated: UserProfile = {
        ...userProfile,
        avatarUrl: nextUrl,
        avatarIcon: nextIcon,
      };
      setUserProfile(updated);
      saveUserProfile(updated);
    }
    unlockAvatarFrame(
      'ren-trang-you-fool',
      'Cậu vừa thử đổi ảnh chân dung riêng — mở khóa Khung Ảnh Ren Trắng You Fool!',
      { showModal: false, showToast: true }
    );
  };

  const openCharacterProfileModal = (
    char: CharacterItem,
    source: { fromTarot?: boolean; fromMystic?: boolean } = {}
  ) => {
    trackCharacterInteraction(char.id, 1);
    setViewedCharacterIds((prev) => (prev.includes(char.id) ? prev : [...prev, char.id]));
    setOpenedDetailFromTarot(Boolean(source.fromTarot));
    setOpenedDetailFromMystic(Boolean(source.fromMystic));
    setSelectedCharacter(char);
    const primary = char.name.split(/\s+[—-]\s+/)[0] || char.name;
    unlockAvatarFrame(
      'bach-long-ho-ly',
      `Cậu vừa gõ cửa gặp gỡ ${primary} và đánh thức Khung Ảnh Bạch Long & Hồ Ly!`,
      { showModal: true }
    );
  };

  const registerSecretCatTap = (): boolean => {
    catTapCountRef.current += 1;
    if (catTapResetTimerRef.current) {
      window.clearTimeout(catTapResetTimerRef.current);
    }

    if (catTapCountRef.current >= 3) {
      catTapCountRef.current = 0;
      catTapResetTimerRef.current = null;
      setHeaderCatMessage(null);
      setCatGreetingOpen(false);
      const unlockedFresh = unlockAvatarFrame(
        'bach-long-ho-ly',
        'Chú mèo đen đã ghi nhớ cái chạm dịu dàng 3 lần của cậu!',
        { showModal: true }
      );
      if (!unlockedFresh) {
        playAchievementChime();
        setFireworkBurstKey((prev) => prev + 1);
        setIsFrameStudioOpen(true);
      }
      return true;
    }

    catTapResetTimerRef.current = window.setTimeout(() => {
      catTapCountRef.current = 0;
      catTapResetTimerRef.current = null;
    }, 3500);
    return false;
  };

  const handleSaveUserProfile = (nextProfile: UserProfile) => {
    const merged: UserProfile = {
      ...nextProfile,
      equippedFrameId: avatarFrames.equippedFrameId,
    };
    setUserProfile(merged);
    saveUserProfile(merged);
    setPreviewAvatarUrl(merged.avatarUrl);
    setPreviewAvatarIcon(merged.avatarIcon);
    unlockAvatarFrame(
      'ren-trang-you-fool',
      `Hồ sơ Góc Tri Kỷ của ${merged.displayName} đã lưu dấu — mở khóa Khung Ảnh Ren Trắng You Fool!`,
      { showModal: true }
    );
  };

  const handleLogoutUserProfile = () => {
    setUserProfile(null);
    saveUserProfile(null);
  };

  const topTrendingEntries = useMemo(
    () => getTopTrendingCharacters(characters, interactionCounts, 3),
    [characters, interactionCounts]
  );

  const trackCharacterInteraction = (characterId: string, weight = 1) => {
    setInteractionCounts((prev) => {
      const updated = {
        ...prev,
        [characterId]: (prev[characterId] ?? 0) + weight,
      };
      saveCharacterInteractions(updated);
      return updated;
    });
  };

  const handleSendHeartfeltLetter = (characterId: string, content: string) => {
    if (!userProfile) return;

    trackCharacterInteraction(characterId, 2);

    const newLetter: HeartfeltLetter = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      characterId,
      authorName: userProfile.displayName,
      authorAvatarUrl: userProfile.avatarUrl,
      authorAvatarIcon: userProfile.avatarIcon,
      authorFrameId: avatarFrames.equippedFrameId,
      content,
      createdAt: Date.now(),
    };

    setLettersByChar((prev) => {
      const existing = prev[characterId] || [];
      const updated = {
        ...prev,
        [characterId]: [newLetter, ...existing],
      };
      saveHeartfeltLetters(updated);
      return updated;
    });

    unlockAvatarFrame(
      'bach-long-ho-ly',
      'Lá thư tâm tình đầu tiên của cậu đã khai mở Khung Ảnh Bạch Long & Hồ Ly!',
      { showModal: true }
    );
  };

  const handleDeleteHeartfeltLetter = (characterId: string, letterId: string) => {
    setLettersByChar((prev) => {
      const existing = prev[characterId] || [];
      const updated = {
        ...prev,
        [characterId]: existing.filter((item) => item.id !== letterId),
      };
      saveHeartfeltLetters(updated);
      return updated;
    });
  };

  const handleHeaderCatClick = () => {
    if (registerSecretCatTap()) return;

    playCatMeowChime();
    const candidates = HOST_CAT_GREETINGS.filter((msg) => msg !== headerCatMessage);
    const pool = candidates.length > 0 ? candidates : HOST_CAT_GREETINGS;
    const nextMsg = pool[Math.floor(Math.random() * pool.length)];
    setHeaderCatMessage(nextMsg);

    if (headerCatTimerRef.current) {
      window.clearTimeout(headerCatTimerRef.current);
    }
    headerCatTimerRef.current = window.setTimeout(() => {
      setHeaderCatMessage(null);
    }, 4500);
  };

  const handleOpenDestinyModal = () => {
    if (characters.length === 0) return;
    playTarotSpreadChime();
    setIsDestinyModalOpen(true);
  };

  const handleInspectCharacterFromTarot = (char: CharacterItem) => {
    setIsDestinyModalOpen(false);
    openCharacterProfileModal(char, { fromTarot: true });
  };

  const handleBackToTarotFromDetail = () => {
    setSelectedCharacter(null);
    setOpenedDetailFromTarot(false);
    playTarotSpreadChime();
    setIsDestinyModalOpen(true);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem('orranluoi_fishing_v1', JSON.stringify(fishingState));
    } catch {
      // Bỏ qua nếu trình duyệt hạn chế storage
    }
  }, [fishingState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem('orranluoi_decor_v1', JSON.stringify(decorState));
    } catch {
      // Bỏ qua nếu trình duyệt hạn chế storage
    }
  }, [decorState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem('orranluoi_drinkshop_v1', JSON.stringify(drinkShopState));
    } catch {
      // Bỏ qua nếu trình duyệt hạn chế storage
    }
  }, [drinkShopState]);

  const handleOpenMysticCorner = (initialView: MysticView = 'hub') => {
    if (characters.length === 0) return;
    playSoftTap('card');
    setMysticInitialView(initialView);
    setIsMysticCornerOpen(true);
  };

  const handleInspectCharacterFromMystic = (char: CharacterItem) => {
    setIsMysticCornerOpen(false);
    openCharacterProfileModal(char, { fromMystic: true });
  };

  const handleBackToMysticFromDetail = () => {
    setSelectedCharacter(null);
    setOpenedDetailFromMystic(false);
    playSoftTap('nav');
    setIsMysticCornerOpen(true);
  };

  const triggerShareToast = (message: string) => {
    setShareToast(message);
    if (shareToastTimerRef.current) {
      window.clearTimeout(shareToastTimerRef.current);
    }
    shareToastTimerRef.current = window.setTimeout(() => {
      setShareToast(null);
    }, 2600);
  };

  const handleOpenSystemCommands = (prefillCharName = '') => {
    setSystemCommandsCharName(prefillCharName);
    setIsSystemCommandsOpen(true);
  };

  const handleAddSystemCommand = (draft: {
    categoryId: SystemCommandCategoryId;
    title: string;
    content: string;
  }) => {
    const newCommand: SystemCommandItem = {
      id: `custom-cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      categoryId: draft.categoryId,
      title: draft.title,
      content: draft.content,
      isCustom: true,
    };
    setSystemCommands((prev) => [newCommand, ...prev]);
    setHasSystemCommandEdits(true);
  };

  const handleUpdateSystemCommand = (
    id: string,
    draft: {
      categoryId: SystemCommandCategoryId;
      title: string;
      content: string;
    }
  ) => {
    setSystemCommands((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              categoryId: draft.categoryId,
              title: draft.title,
              content: draft.content,
              isCustom: true,
            }
          : item
      )
    );
    setHasSystemCommandEdits(true);
  };

  const handleResetSystemCommands = () => {
    setSystemCommands(INITIAL_SYSTEM_COMMANDS);
    setHasSystemCommandEdits(false);
  };

  const handleShareCharacter = async (char: CharacterItem) => {
    playSoftTap('card');
    trackCharacterInteraction(char.id, 1);
    const shareUrl = buildCharacterShareUrl(char.id);
    const cleanQuote = char.description.trim().replace(/^["“]+|["”]+$/g, '');
    const outcome = await shareOrCopyLink({
      title: `${char.name} · Ổ Rắn Lười Của Tần Nhi`,
      text: `✨ ${char.name} — “${cleanQuote}”\nGhé xem hồ sơ nhân vật tại Ổ Rắn Lười Của Tần Nhi:`,
      url: shareUrl,
    });
    if (outcome === 'copied') {
      triggerShareToast('✨ Đã sao chép liên kết nhân vật!');
    } else if (outcome === 'shared') {
      triggerShareToast('✨ Đã mở chia sẻ nhân vật!');
    }
    unlockAvatarFrame(
      'kim-lien-pho-do',
      'Cậu vừa lan tỏa câu chuyện nhân vật — mở khóa Khung Ảnh Kim Liên & Phổ Độ!',
      { showModal: true }
    );
  };

  const handleShareWebsite = async () => {
    playSoftTap('card');
    const siteUrl = buildWebsiteShareUrl();
    const outcome = await shareOrCopyLink({
      title: 'Ổ Rắn Lười Của Tần Nhi',
      text: '✨ Ghé thăm Ổ Rắn Lười Của Tần Nhi — Bộ sưu tập nhân vật AI Chatbot & Góc Huyền Bí:',
      url: siteUrl,
    });
    if (outcome === 'copied') {
      triggerShareToast('✨ Đã sao chép liên kết trang web!');
    } else if (outcome === 'shared') {
      triggerShareToast('✨ Đã chia sẻ Ổ Rắn Lười Của Tần Nhi!');
    }
    unlockAvatarFrame(
      'kim-lien-pho-do',
      'Cậu vừa chia sẻ Ổ Rắn Lười Của Tần Nhi — mở khóa Khung Ảnh Kim Liên & Phổ Độ!',
      { showModal: true }
    );
  };

  const handleScrollToTop = () => {
    playSoftTap('nav');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSecretRoom = () => {
    playSecretRoomChime();
    setFireworkBurstKey((prev) => prev + 1);
    const unlockedFresh = unlockAvatarFrame(
      'hac-long-net-co',
      'Mật mã dẫn lối vào Căn Phòng Bí Mật đã khai mở Khung Ảnh Hắc Long Nét Cọ!',
      { showModal: false, showToast: true }
    );
    setJustUnlockedNightDecoder(unlockedFresh);
    setIsSecretRoomOpen(true);
  };

  const handleTitleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (suppressNextTitleClickRef.current) {
      suppressNextTitleClickRef.current = false;
      return;
    }
    titleTapCountRef.current += 1;
    if (titleTapResetTimerRef.current) {
      window.clearTimeout(titleTapResetTimerRef.current);
    }

    if (titleTapCountRef.current >= 5) {
      titleTapCountRef.current = 0;
      titleTapResetTimerRef.current = null;
      openSecretRoom();
      return;
    }

    titleTapResetTimerRef.current = window.setTimeout(() => {
      titleTapCountRef.current = 0;
      titleTapResetTimerRef.current = null;
    }, 3500);

    playSoftTap('nav');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!hasEntered) return;
    const handleKeywordListen = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
      const nextBuf = (keywordBufferRef.current + e.key.toLowerCase()).slice(-12);
      keywordBufferRef.current = nextBuf;
      if (nextBuf.endsWith('tannhi')) {
        keywordBufferRef.current = '';
        openSecretRoom();
      }
    };
    window.addEventListener('keydown', handleKeywordListen);
    return () => window.removeEventListener('keydown', handleKeywordListen);
  }, [hasEntered]);

  // Ghi nhận mọi theme đã thử trong phiên & mở khóa Khung Ảnh "Băng Vũ Pha Lê" khi đổi Theme
  useEffect(() => {
    setTriedThemeIds((prev) => (prev.includes(activeTheme.id) ? prev : [...prev, activeTheme.id]));
    if (prevThemeIdRef.current === activeTheme.id) return;
    prevThemeIdRef.current = activeTheme.id;
    if (!hasEntered) return;
    unlockAvatarFrame(
      'bang-vu-pha-le',
      `Cậu vừa chuyển sang không gian "${activeTheme.name}" — mở khóa Khung Ảnh Băng Vũ Pha Lê!`,
      { showModal: true }
    );
  }, [activeTheme.id, activeTheme.name, hasEntered]);

  useEffect(() => {
    if (!hasEntered || !isWitchingHourActive) return;
    unlockAvatarFrame(
      'bang-vu-pha-le',
      'Khung giờ Đêm Sâu huyền ảo đã đánh thức Khung Ảnh Băng Vũ Pha Lê!',
      { showModal: false }
    );
  }, [hasEntered, isWitchingHourActive]);

  // Easter Egg #1: Tiếng Thì Thầm Khi Đổi Tab (hoặc không thao tác 60 giây rồi quay lại)
  const triggerTabWhisper = () => {
    if (characters.length === 0) return;
    playWhisperReturnChime();
    const randomChar = characters[Math.floor(Math.random() * characters.length)];

    const unlockedFresh = unlockAvatarFrame(
      'hac-long-net-co',
      'Ngôi nhà đã đón cậu quay lại cùng lời thì thầm đêm khuya!',
      { showModal: false, showToast: false }
    );

    setTabWhisper({
      id: Date.now(),
      character: randomChar,
      justUnlockedBadge: unlockedFresh,
    });

    if (whisperDismissTimerRef.current) {
      window.clearTimeout(whisperDismissTimerRef.current);
    }
    whisperDismissTimerRef.current = window.setTimeout(() => {
      setTabWhisper(null);
    }, 7500);
  };

  useEffect(() => {
    if (!hasEntered || typeof document === 'undefined') return;
    originalTitleRef.current = document.title || 'Ổ Rắn Lười Của Tần Nhi';

    const scheduleIdleTimer = () => {
      if (idleWhisperTimerRef.current) {
        window.clearTimeout(idleWhisperTimerRef.current);
      }
      idleWhisperTimerRef.current = window.setTimeout(() => {
        if (!document.hidden) {
          idleWhisperArmedRef.current = true;
          document.title = '🌙 Vẫn còn người thức chờ bạn...';
        }
      }, IDLE_WHISPER_THRESHOLD_MS);
    };

    const handleUserActivity = () => {
      if (document.hidden) return;
      if (idleWhisperArmedRef.current) {
        idleWhisperArmedRef.current = false;
        document.title = originalTitleRef.current;
        triggerTabWhisper();
      }
      scheduleIdleTimer();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        wasTabHiddenRef.current = true;
        if (idleWhisperTimerRef.current) {
          window.clearTimeout(idleWhisperTimerRef.current);
        }
        const whisperTitle =
          TAB_WHISPER_TITLES[Math.floor(Math.random() * TAB_WHISPER_TITLES.length)];
        document.title = whisperTitle;
      } else {
        if (wasTabHiddenRef.current) {
          wasTabHiddenRef.current = false;
          idleWhisperArmedRef.current = false;
          document.title = originalTitleRef.current;
          triggerTabWhisper();
        }
        scheduleIdleTimer();
      }
    };

    scheduleIdleTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handleUserActivity, { passive: true });
    window.addEventListener('keydown', handleUserActivity, { passive: true });
    window.addEventListener('scroll', handleUserActivity, { passive: true });

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      window.removeEventListener('scroll', handleUserActivity);
      if (idleWhisperTimerRef.current) {
        window.clearTimeout(idleWhisperTimerRef.current);
      }
      document.title = originalTitleRef.current;
    };
  }, [hasEntered]);

  // Hoàn tất thắp sáng 5 ngôi sao -> Mở khóa Long Vân Thủy Mặc
  const handleConstellationComplete = (): boolean => {
    return unlockAvatarFrame(
      'long-van-thuy-mac',
      'Cậu đã nối đủ 5 ánh sao trên bầu trời đêm — mở khóa Khung Ảnh Long Vân Thủy Mặc!',
      { showModal: true }
    );
  };

  // Nhấn giữ chữ ký "Tần Nhi" (1.65s) -> Mở khóa Hắc Long Nét Cọ
  const cancelSignatureHold = () => {
    if (holdRafRef.current !== null) {
      window.cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
    holdStartPosRef.current = null;
    setSignatureHoldProgress(0);
    setSignatureHoldAnchor(null);
  };

  const completeSignatureHold = (anchor: 'header' | 'footer') => {
    cancelSignatureHold();
    if (anchor === 'header') {
      suppressNextTitleClickRef.current = true;
    }
    const unlockedFresh = unlockAvatarFrame(
      'hac-long-net-co',
      'Con dấu tái bút của Tần Nhi đã khai mở Khung Ảnh Hắc Long Nét Cọ!',
      { showModal: false, showToast: true }
    );
    setJustUnlockedSignatureSeal(unlockedFresh);
    setIsSignatureSealOpen(true);
  };

  const startSignatureHold = (
    anchor: 'header' | 'footer',
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    cancelSignatureHold();
    holdStartTimeRef.current = performance.now();
    holdStartPosRef.current = { x: e.clientX, y: e.clientY };
    setSignatureHoldAnchor(anchor);

    const step = (now: number) => {
      const elapsed = now - holdStartTimeRef.current;
      const ratio = Math.min(1, elapsed / SIGNATURE_HOLD_DURATION_MS);
      setSignatureHoldProgress(ratio);
      if (ratio >= 1) {
        completeSignatureHold(anchor);
        return;
      }
      holdRafRef.current = window.requestAnimationFrame(step);
    };

    holdRafRef.current = window.requestAnimationFrame(step);
  };

  const moveSignatureHold = (e: React.PointerEvent<HTMLElement>) => {
    if (!holdStartPosRef.current) return;
    const dx = e.clientX - holdStartPosRef.current.x;
    const dy = e.clientY - holdStartPosRef.current.y;
    if (Math.hypot(dx, dy) > 14) {
      cancelSignatureHold();
    }
  };

  // Chuyển chế độ Bạc Ánh Trăng -> Mở khóa Băng Vũ Pha Lê
  const toggleMoonlightSilverMode = () => {
    const nextSilver = !isMoonlightSilverMode;
    setIsMoonlightSilverMode(nextSilver);
    playMoonlightShiftChime();
    setFireworkBurstKey((prev) => prev + 1);

    const unlockedFresh = unlockAvatarFrame(
      'bang-vu-pha-le',
      'Sắc Bạc Ánh Trăng huyền ảo đã đánh thức Khung Ảnh Băng Vũ Pha Lê!',
      { showModal: true, showToast: false }
    );

    if (nextSilver) {
      triggerShareToast(
        unlockedFresh
          ? '🌕 Mặt trăng đã đổi sắc Bạc Ánh Trăng · Mở khóa Khung Ảnh Băng Vũ Pha Lê!'
          : '🌕 Mặt trăng đã đổi sắc Bạc Ánh Trăng...'
      );
    } else {
      triggerShareToast('✨ Ánh sáng đã trở về sắc màu chủ đạo.');
    }
  };

  const handleMoonOrnamentDoubleTap = () => {
    const now = Date.now();
    if (now - moonIconLastTapRef.current < 360) {
      moonIconLastTapRef.current = 0;
      toggleMoonlightSilverMode();
    } else {
      moonIconLastTapRef.current = now;
      playSoftTap('tap');
    }
  };

  const handleFooterMoonClick = () => {
    if (footerMoonClickTimerRef.current) {
      window.clearTimeout(footerMoonClickTimerRef.current);
      footerMoonClickTimerRef.current = null;
      toggleMoonlightSilverMode();
      return;
    }
    footerMoonClickTimerRef.current = window.setTimeout(() => {
      footerMoonClickTimerRef.current = null;
      handleToggleWitchingHourTest();
    }, 260);
  };

  const handleToggleWitchingHourTest = () => {
    const nextState = !isWitchingHourTestMode;
    setIsWitchingHourTestMode(nextState);
    if (nextState) {
      setWitchingBannerDismissed(false);
      playWitchingHourChime();
      setFireworkBurstKey((prev) => prev + 1);
      const unlockedFresh = unlockAvatarFrame(
        'bang-vu-pha-le',
        'Không khí Đêm Sâu đã mở khóa Khung Ảnh Băng Vũ Pha Lê!',
        { showModal: true, showToast: false }
      );
      triggerShareToast(
        unlockedFresh
          ? '🌙 Đã kích hoạt Đêm Sâu · Mở khóa Khung Ảnh Băng Vũ Pha Lê!'
          : '🌙 Đã bật chế độ Khung Giờ Ma Thuật (Đêm Sâu)!'
      );
    } else {
      playSoftTap('nav');
      triggerShareToast('☀️ Đã tắt chế độ thử Đêm Sâu.');
    }
  };

  const handlePickLateNightCharacter = () => {
    if (characters.length === 0) return;
    playSoftTap('card');
    const chosen = characters[Math.floor(Math.random() * characters.length)];
    openCharacterProfileModal(chosen);
  };

  return (
    <div
      data-site-theme={activeTheme.id}
      data-form-variant={activeTheme.formVariant ?? 'default'}
      className={`min-h-screen w-full max-w-full overflow-x-clip bg-[#07060B] text-[#F4F0FA] relative selection:bg-[#9E83C7]/30 selection:text-[#EBE5F6] transition-colors duration-500 ${
        isMoonlightSilverMode ? 'moonlight-silver-mode' : ''
      }`}
    >
      {/* Audio phát nhạc nền liên tục */}
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.url}
          preload="auto"
          playsInline
          onEnded={handleTrackEnded}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={handleTrackError}
        />
      )}
      {/* Màn hình Intro Con dấu sáp & Cánh cửa ánh sáng */}
      <IntroSealDoors
        phase={introPhase}
        onOpenDoor={handleEnterHouse}
        moonlightMode={isMoonlightSilverMode}
      />

      {/* Vệt bụi sao đồng bộ Theme / Bạc Ánh Trăng khi chạm/di chuột trên màn hình */}
      <GoldenSparkleTrail moonlightMode={isMoonlightSilverMode} />

      {/* Giao diện Trang chủ */}
      <div
        aria-hidden={!hasEntered}
        className={`relative min-h-screen w-full max-w-full overflow-x-clip flex flex-col transition-opacity duration-500 ${
          hasEntered ? 'opacity-100' : 'opacity-0 pointer-events-none h-screen overflow-hidden'
        }`}
      >
        {/* Nền ảnh trang trí mờ theo Theme hiện tại (~20% xuyên suốt từ Intro vào trong) */}
        {activeTheme.bgImageUrl && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div
              style={{
                backgroundImage: `url(${activeTheme.bgImageUrl})`,
                opacity: activeTheme.bgImageOpacity,
              }}
              className="absolute inset-0 bg-cover bg-center blur-[2.5px] scale-105 transition-opacity duration-700"
            />
            <div
              style={{
                background: activeTheme.isSpecialTheme
                  ? `radial-gradient(ellipse at top, ${activeTheme.bgColor}4D 0%, ${activeTheme.bgColor}78 55%, ${activeTheme.bgColor}AD 100%)`
                  : `radial-gradient(ellipse at top, ${activeTheme.bgColor}78 0%, ${activeTheme.bgColor}B8 60%, ${activeTheme.bgColor}DE 100%)`,
              }}
              className="absolute inset-0 transition-colors duration-500"
            />
          </div>
        )}

        {/* Lớp sương mù huyền ảo chuyển động chậm */}
        <MysticalFogOverlay moonlightMode={isMoonlightSilverMode} />

        {/* Hào quang Đêm Sâu hoặc Bạc Ánh Trăng */}
        {(isWitchingHourActive || isMoonlightSilverMode) && (
          <div
            aria-hidden="true"
            className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
              isMoonlightSilverMode
                ? 'bg-[radial-gradient(ellipse_at_top,rgba(196,214,240,0.12),transparent_64%)]'
                : 'bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.11),transparent_62%)]'
            }`}
          />
        )}

        {/* Bụi sao lấp lánh ở nền Trang chủ */}
        <GoldenStardust
          witchingHour={isWitchingHourActive}
          moonlightMode={isMoonlightSilverMode}
          className={`fixed inset-0 z-0 ${
            isWitchingHourActive || isMoonlightSilverMode ? 'opacity-100' : 'opacity-85'
          }`}
        />

        {/* Top Bar tối giản: Menu 3 gạch góc trên bên trái + Tên trang + Mini Game + Login User */}
        <header className="sticky top-0 z-30 bg-[#0B0B0F]/90 backdrop-blur-md border-b border-[#D4AF37]/20">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-0 sm:h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 sm:gap-6 lg:gap-8">
            {/* Góc trên bên trái: Nút Menu 3 gạch + Linh vật mèo đen + Brand Title */}
            <div className="relative flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto sm:min-w-0">
              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  setIsSideMenuOpen(true);
                }}
                aria-label="Mở menu chức năng"
                aria-expanded={isSideMenuOpen}
                title="Menu chức năng"
                className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] sm:min-w-[40px] sm:min-h-[40px] rounded-xl border border-[#D4AF37]/45 bg-[#121218] text-[#F3E5AB] hover:bg-[#D4AF37]/15 hover:border-[#F3E5AB] active:scale-95 transition-all duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleHeaderCatClick}
                aria-label="Chạm vào biểu tượng Ổ Rắn Lười để nhận lời chào"
                title="Chạm vào mình đi~"
                className="relative p-0.5 rounded-full hover:bg-[#D4AF37]/10 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0"
              >
                <BlackCatMascot
                  size={32}
                  variant="badge"
                  className="shrink-0 drop-shadow-[0_0_10px_rgba(158,131,199,0.4)]"
                />
              </button>

              <a
                href="#top"
                onClick={handleTitleLogoClick}
                className="min-w-0 flex-1 sm:flex-initial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg py-0.5 sm:py-1"
              >
                <span className="font-display text-[16px] sm:text-xl lg:text-2xl font-semibold tracking-tight leading-tight gold-shimmer-text block sm:inline break-words">
                  Ổ Rắn Lười Của{' '}
                  <span
                    onPointerDown={(e) => startSignatureHold('header', e)}
                    onPointerMove={moveSignatureHold}
                    onPointerUp={cancelSignatureHold}
                    onPointerLeave={cancelSignatureHold}
                    onPointerCancel={cancelSignatureHold}
                    onContextMenu={(e) => e.preventDefault()}
                    className="signature-longpress-target relative inline-flex items-center gap-1"
                  >
                    <span>Tần Nhi</span>
                    {signatureHoldAnchor === 'header' && signatureHoldProgress > 0.08 && (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-4 h-4 -rotate-90 shrink-0"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          fill="none"
                          stroke="rgba(212,175,55,0.28)"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          fill="none"
                          stroke="#FFF4C4"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray={56.55}
                          strokeDashoffset={56.55 * (1 - signatureHoldProgress)}
                        />
                      </svg>
                    )}
                  </span>
                </span>
              </a>

              <AnimatePresence>
                {headerCatMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    role="status"
                    className="absolute left-0 top-full mt-2.5 z-50 w-[min(17rem,calc(100vw-1.5rem))] sm:w-72 rounded-xl bg-[#0B0B0F]/95 backdrop-blur-md border border-[#D4AF37]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[#F3E5AB] shadow-[0_12px_30px_rgba(0,0,0,0.85),0_0_20px_rgba(212,175,55,0.22)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 left-12 w-3 h-3 rotate-45 bg-[#0B0B0F] border-l border-t border-[#D4AF37]/75"
                    />
                    <p className="relative z-10">{headerCatMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Thanh chức năng ngoài cùng: Chỉ giữ Mini Game và Login User */}
            <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0 min-w-0">
              <button
                type="button"
                onClick={() => handleOpenMysticCorner('hub')}
                aria-label="Mở khu Mini Game"
                className="has-serpent-frame shimmer-gold-btn relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[42px] px-3.5 sm:px-4.5 py-2 rounded-xl border border-transparent bg-gradient-to-r from-[#19150A] via-[#271F0A] to-[#19150A] text-[11px] sm:text-xs font-semibold text-[#F3E5AB] shadow-[0_0_16px_rgba(212,175,55,0.2)] hover:shadow-[0_0_24px_rgba(212,175,55,0.38)] active:scale-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                <SerpentBorderFrame variant="button" />
                <Gamepad2 className="relative z-10 w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span className="relative z-10">Mini Game</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSoftTap('tap');
                  setIsProfileModalOpen(true);
                }}
                aria-label={userProfile ? `Hồ sơ của ${userProfile.displayName}` : 'Login User'}
                title={userProfile ? 'Chỉnh sửa hồ sơ người dùng' : 'Đăng nhập / Tạo hồ sơ người dùng'}
                className={`has-serpent-frame relative overflow-hidden inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[42px] px-3.5 sm:px-4.5 py-2 rounded-xl border border-transparent text-[11px] sm:text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  userProfile
                    ? 'bg-[#17140E] text-[#F3E5AB] shadow-[0_0_14px_rgba(212,175,55,0.16)]'
                    : 'bg-[#121218] text-[#F3E5AB] hover:bg-[#D4AF37]/15'
                }`}
              >
                <SerpentBorderFrame variant="button" />
                {userProfile ? (
                  <span className="relative z-10 inline-flex items-center gap-1.5 min-w-0">
                    <UserAvatarBadge
                      avatarUrl={userProfile.avatarUrl}
                      avatarIcon={userProfile.avatarIcon}
                      frameId={avatarFrames.equippedFrameId}
                      displayName={userProfile.displayName}
                      size="xs"
                    />
                    <span className="max-w-[82px] sm:max-w-[120px] truncate">
                      {userProfile.displayName}
                    </span>
                  </span>
                ) : (
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                    <span>Login User</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Nội dung chính */}
        <main id="top" className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Vòm trời 5 ngôi sao ẩn để nối chòm sao */}
          <ConstellationSky
            moonlightMode={isMoonlightSilverMode}
            hasUnlockedStarWeaver={Boolean(avatarFrames.unlocked['long-van-thuy-mac'])}
            onConstellationComplete={handleConstellationComplete}
          />

          {/* Dải thông báo Khung Giờ Ma Thuật (00:00 – 03:00 hoặc chế độ thử Đêm Sâu) */}
          <AnimatePresence>
            {isWitchingHourActive && !witchingBannerDismissed && (
              <motion.aside
                key="witching-hour-banner"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Thông báo Khung Giờ Ma Thuật"
                className="has-serpent-frame relative overflow-hidden mb-5 sm:mb-6 rounded-2xl bg-[#110F18]/88 backdrop-blur-md border border-transparent px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(212,175,55,0.16)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <SerpentBorderFrame variant="panel" />
                <p className="text-xs sm:text-[13px] text-[#F3E5AB] leading-relaxed italic">
                  🌙 Đã quá nửa đêm rồi, sao bạn vẫn chưa ngủ? Những tâm hồn ở đây vẫn đang thức chờ bạn...
                </p>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={handlePickLateNightCharacter}
                    className="shimmer-gold-btn inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-xl bg-gradient-to-r from-[#231B0B] to-[#30240E] border border-[#D4AF37]/70 text-[11px] sm:text-xs font-medium text-[#F3E5AB] hover:border-[#FFF4C4] active:scale-95 transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB] shrink-0" aria-hidden="true" />
                    <span>Gợi ý đêm muộn</span>
                  </button>

                  {isWitchingHourTestMode && !isRealWitchingHour && (
                    <button
                      type="button"
                      onClick={handleToggleWitchingHourTest}
                      title="Tắt chế độ thử Đêm Sâu"
                      className="inline-flex items-center justify-center min-h-[34px] px-2.5 py-1 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/30 text-[11px] text-[#B8B0A0] hover:text-[#F3E5AB] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Tắt thử
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap('nav');
                      setWitchingBannerDismissed(true);
                    }}
                    aria-label="Ẩn dải thông báo đêm muộn"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#B8B0A0] hover:text-[#F3E5AB] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Phần giới thiệu ngắn đầu trang */}
          <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-[11px] sm:text-xs font-medium tracking-widest text-[#D4AF37] mb-1.5">
                  {activeTheme.id === 'bien-dem-sua'
                    ? '🫧 Khung sóng biển đêm & sứa phát sáng · Bộ sưu tập'
                    : activeTheme.id === 'bao-cu-nhac'
                    ? '🗞️ Nhật báo cổ điển Tần Nhi · Số đặc biệt'
                    : activeTheme.id === 'pixel-doodles'
                    ? '♡ Sổ tay Pixel Doodle & sticker đáng yêu ♡'
                    : activeTheme.id === 'sabbath-crew'
                    ? '⚡ Sabbath Crew · Góc đường phố & nhân vật nổi bật'
                    : activeTheme.id === 'night-ride'
                    ? '★ Night Ride · Chuyến xe đêm & thẻ cảm xúc phát sáng'
                    : activeTheme.id === 'ilay-riegrow'
                    ? '✧ Ilay Riegrow · Viền ren trắng, ánh sao & sắc nắng hoàng hôn'
                    : activeTheme.id === 'joo-jaekyung'
                    ? '🥊 Team Black · Tạp chí võ đài & bộ bài tây trắng đen'
                    : activeTheme.id === 'zhenya'
                    ? '🎞️ Zhenya · Cuộn phim noir, quân Vua cờ vua & hoa hồng trắng'
                    : activeTheme.id === 'caesar'
                    ? '🎀 Caesar Alexandrovich · Nơ ruy băng satin & ánh nhìn dịu êm'
                    : activeTheme.id === 'sanzu-haruchiyo'
                    ? '✦ Sanzu Haruchiyo · Ngôi sao sọc xoáy & khung truyện trắng đen'
                    : activeTheme.id === 'yeo-taeju'
                    ? '✕ Yeo Taeju · Giấy nháp vẽ tay, bật lửa đen & nét doodle cắt dán'
                    : activeTheme.id === 'be-tho'
                    ? '🎀 Bé Thỏ · Nơ đỏ sắc nét, hoa hồng nhung & bi số 7'
                    : 'Bộ sưu tập nhân vật AI Chatbot'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[40px] font-semibold text-[#F5EFE0] leading-[1.15] [text-wrap:balance]">
                  Những tâm hồn đang đợi bạn trò chuyện đêm nay
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#B8B0A0] leading-relaxed">
                  Chọn một nhân vật hợp tâm trạng để bước vào câu chuyện riêng tư trên DokiChat hoặc GGAI.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5 sm:gap-3 shrink-0">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#B8B0A0] tabular-nums">
                  <span>
                    Tổng cộng <strong className="text-[#F3E5AB] font-semibold">{characters.length}</strong> nhân vật
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
                  <span>
                    Đang hiển thị <strong className="text-[#F3E5AB] font-semibold">{filteredCharacters.length}</strong>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Đường kẻ phân cách Tarot mặt trăng khuyết & ngôi sao 4 cánh (chạm đúp để đổi sắc Ánh Trăng) */}
          <TarotDivider
            moonlightMode={isMoonlightSilverMode}
            onDoubleTrigger={toggleMoonlightSilverMode}
          />

          {/* Phần Gương mặt nổi bật (Top Trending) hiển thị 3 nhân vật tương tác cao nhất */}
          <TrendingSpotlight
            entries={topTrendingEntries}
            failedAvatars={failedAvatars}
            onAvatarError={(characterId) =>
              setFailedAvatars((prev) => ({ ...prev, [characterId]: true }))
            }
            onSelectCharacter={(char) => openCharacterProfileModal(char)}
            onChatLinkClick={(characterId) => trackCharacterInteraction(characterId, 2)}
          />

          {/* Thanh tìm kiếm, Danh mục Menu 10 Nhánh & Bộ lọc thể loại thu gọn */}
          <section
            id="bo-suu-tap"
            aria-label="Tìm kiếm và lọc nhân vật"
            className="scroll-mt-20 mb-5 sm:mb-7 flex flex-col gap-3"
          >
            {/* Hàng trên: Thanh tìm kiếm + Danh mục Menu + Xem thêm Tag */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
              <div className="relative w-full sm:w-auto sm:flex-1 sm:max-w-sm">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#D4AF37]/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Tìm theo tên nhân vật..."
                  aria-label="Tìm kiếm theo tên nhân vật"
                  className="w-full min-h-[42px] sm:min-h-[40px] pl-9 pr-9 py-2 rounded-xl bg-[#121218] border border-[#D4AF37]/25 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#8E877A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/60 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap('tap');
                      setSearchQuery('');
                      setCurrentPage(1);
                    }}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#B8B0A0] hover:text-[#F3E5AB] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setShowMenuFoldersPanel((prev) => !prev);
                  }}
                  aria-expanded={showMenuFoldersPanel}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    showMenuFoldersPanel || selectedSerpentFolder !== 'all' || onlyGgaiFilter
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]/65 text-[#F3E5AB]'
                      : 'bg-[#121218] border-[#D4AF37]/25 text-[#DCD4C6] hover:border-[#D4AF37]/60 hover:text-[#F3E5AB]'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{showMenuFoldersPanel ? 'Ẩn Menu' : 'Menu 10 Nhánh'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-200 ${
                      showMenuFoldersPanel ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setShowAllTags((prev) => !prev);
                  }}
                  aria-expanded={showAllTags}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    showAllTags || selectedGenre !== 'Tất cả'
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]/65 text-[#F3E5AB]'
                      : 'bg-[#121218] border-[#D4AF37]/25 text-[#DCD4C6] hover:border-[#D4AF37]/60 hover:text-[#F3E5AB]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{showAllTags ? 'Thu gọn' : 'Xem thêm Tag'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-200 ${
                      showAllTags ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Ngăn Menu 10 Nhánh Ổ Rắn Lười (3788.png) nằm gọn trong danh mục lọc */}
            <AnimatePresence initial={false}>
              {showMenuFoldersPanel && (
                <motion.div
                  key="serpent-menu-drawer-panel"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SerpentMenuSection
                    buckets={serpentFolderBuckets}
                    selectedFolderId={selectedSerpentFolder}
                    onlyGgai={onlyGgaiFilter}
                    totalCharactersCount={characters.length}
                    totalGgaiCount={totalGgaiCount}
                    onSelectFolder={handleSelectSerpentFolder}
                    onToggleOnlyGgai={() => {
                      setOnlyGgaiFilter((prev) => !prev);
                      setCurrentPage(1);
                    }}
                    onOpenPosterModal={() => setIsMenuPosterOpen(true)}
                    onOpenGgaiEditor={(initialChar) => {
                      setEditingGgaiCharacter(initialChar ?? null);
                      setIsGgaiEditorOpen(true);
                    }}
                    onClosePanel={() => setShowMenuFoldersPanel(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dải báo bộ lọc nhánh Menu / GGAI đang bật */}
            {(selectedSerpentFolder !== 'all' || onlyGgaiFilter) && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                <span className="text-[#B8B0A0]">Đang lọc:</span>
                {selectedSerpentFolder !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap('tap');
                      handleSelectSerpentFolder('all');
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#D4AF37]/16 border border-[#D4AF37]/60 text-[#F3E5AB] font-medium hover:bg-[#D4AF37]/25 cursor-pointer"
                  >
                    <span>
                      📁 {SERPENT_FOLDER_MAP[selectedSerpentFolder]?.name}
                    </span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
                {onlyGgaiFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap('tap');
                      setOnlyGgaiFilter(false);
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#D4AF37]/16 border border-[#D4AF37]/60 text-[#F3E5AB] font-medium hover:bg-[#D4AF37]/25 cursor-pointer"
                  >
                    <span>Chỉ GGAI</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}

            {/* Lọc Nhanh Theo "Khí Chất Đêm Nay" (Mood & Vibe Filter) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 pb-1">
              <div
                role="group"
                aria-label="Lọc theo khí chất đêm nay"
                className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0 py-0.5"
              >
                {MOOD_FILTERS.map((mood) => {
                  const isActive = selectedMood === mood;
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => {
                        playSoftTap('tap');
                        setSelectedMood(mood);
                        setCurrentPage(1);
                        if (mood !== 'Tất cả') {
                          unlockAvatarFrame(
                            'day-gai-ban-tay',
                            `Khí chất "${mood}" vừa được chọn — mở khóa Khung Ảnh Dây Gai & Bàn Tay!`,
                            { showModal: true }
                          );
                        }
                      }}
                      aria-pressed={isActive}
                      className={`max-w-full min-h-[34px] px-2.5 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-medium leading-tight text-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.32)]'
                          : 'bg-[#14121B] border border-[#D4AF37]/35 text-[#DCD4C6] hover:border-[#D4AF37]/75 hover:text-[#F3E5AB]'
                      }`}
                    >
                      {mood === 'Tất cả' ? '✨ Mọi Khí Chất' : mood}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleRandomPickInMood}
                className="shimmer-gold-btn inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-xl bg-[#19150A] border border-[#D4AF37]/65 text-[11px] font-semibold text-[#F3E5AB] hover:border-[#FFF4C4] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>🎲 Bốc ngẫu nhiên</span>
              </button>
            </div>

            {/* Danh sách Tag: Mặc định 1 hàng ngang vuốt trượt mượt, bấm nút sẽ xổ gọn toàn bộ */}
            {!showAllTags ? (
              <div className="relative w-full max-w-full overflow-hidden">
                <div
                  role="group"
                  aria-label="Lọc nhanh theo thể loại"
                  className="flex items-center gap-1.5 w-full min-w-0 overflow-x-auto no-scrollbar py-0.5 pr-4"
                >
                  {genreFilters.map((genre) => {
                    const isActive = selectedGenre === genre;
                    return (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => {
                          playSoftTap('tap');
                          setSelectedGenre(genre);
                          setCurrentPage(1);
                        }}
                        aria-pressed={isActive}
                        className={`min-h-[32px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          isActive
                            ? 'bg-[#D4AF37] text-[#0B0B0F] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.28)]'
                            : 'bg-[#121218] border border-[#D4AF37]/25 text-[#DCD4C6] hover:border-[#D4AF37]/65 hover:text-[#F3E5AB]'
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div
                role="group"
                aria-label="Tất cả thể loại"
                className="has-serpent-frame relative overflow-hidden p-4 sm:p-4.5 rounded-xl bg-[#121218]/90 border border-transparent flex flex-wrap items-center gap-1.5"
              >
                <SerpentBorderFrame variant="panel" />
                {genreFilters.map((genre) => {
                  const isActive = selectedGenre === genre;
                  return (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => {
                        playSoftTap('tap');
                        setSelectedGenre(genre);
                        setCurrentPage(1);
                        setShowAllTags(false);
                      }}
                      aria-pressed={isActive}
                      className={`min-h-[32px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#0B0B0F] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.28)]'
                          : 'bg-[#0B0B0F] border border-[#D4AF37]/25 text-[#DCD4C6] hover:border-[#D4AF37]/65 hover:text-[#F3E5AB]'
                      }`}
                    >
                      {genre}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Lưới hiển thị các thẻ nhân vật (2 cột trên điện thoại, 3-4 cột trên màn lớn) */}
          {filteredCharacters.length > 0 ? (
            <>
              <section
                aria-label="Danh sách nhân vật"
                className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6"
              >
                {paginatedCharacters.map((char, index) => {
                  const hasDoki = Boolean(char.dokiLink && char.dokiLink.trim() !== '');
                  const hasGgai = Boolean(char.ggaiLink && char.ggaiLink.trim() !== '');
                  const hasBothLinks = hasDoki && hasGgai;

                  const nameParts = char.name.split(/\s+[—-]\s+/);
                  const primaryName = nameParts[0];
                  const secondaryName = nameParts.length > 1 ? nameParts.slice(1).join(' · ') : '';

                  return (
                    <motion.article
                      key={`${char.id}-p${safeCurrentPage}`}
                      className="min-w-0"
                      initial={{ opacity: 0, y: 18 }}
                      animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                      transition={{
                        duration: 0.45,
                        delay: hasEntered ? 0.08 + Math.min(index * 0.05, 0.35) : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <HolographicTiltCard
                        maxTilt={6.5}
                        serpentVariant="card"
                        onClick={() => {
                          playSoftTap('card');
                          openCharacterProfileModal(char);
                        }}
                        className="shimmer-card-border group h-full min-w-0 w-full overflow-hidden bg-[#121218]/92 backdrop-blur-sm border border-transparent rounded-xl sm:rounded-2xl p-3 sm:p-4 flex flex-col justify-between transition-colors duration-200 hover:shadow-[0_0_28px_-6px_rgba(212,175,55,0.3)] cursor-pointer"
                      >
                        <div className="min-w-0">
                          {/* 1. Ảnh đại diện vuông gọn chuẩn form thẻ chữ nhật thuôn */}
                          <div className="relative z-10 aspect-square w-full rounded-lg overflow-hidden bg-[#0B0B0F] border border-[#D4AF37]/35 group-hover:border-[#F3E5AB]/75 group-hover:shadow-[0_0_18px_rgba(212,175,55,0.25)] transition-all duration-200">
                            {!failedAvatars[char.id] && char.avatar.trim() !== '' ? (
                              <img
                                src={char.avatar}
                                alt={`Ảnh đại diện nhân vật ${char.name}`}
                                referrerPolicy="no-referrer"
                                className="relative z-10 block w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                                onLoad={(e) => {
                                  if (e.currentTarget.naturalWidth === 0) {
                                    setFailedAvatars((prev) => ({ ...prev, [char.id]: true }));
                                  }
                                }}
                                onError={() => {
                                  setFailedAvatars((prev) => ({ ...prev, [char.id]: true }));
                                }}
                              />
                            ) : (
                              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gradient-to-b from-[#16161F] to-[#0B0B0F] p-2.5 text-center">
                                <BlackCatMascot size={42} variant="companion" />
                                <span className="font-display text-xs sm:text-base text-[#F3E5AB] truncate max-w-full">
                                  {primaryName}
                                </span>
                                <span className="text-[9.5px] sm:text-[10.5px] text-[#B8B0A0]">
                                  Chưa tải được ảnh
                                </span>
                              </div>
                            )}
                          </div>

                          {/* 2. Tên nhân vật, phụ đề & 2 dòng mô tả gọn */}
                          <div className="mt-2 sm:mt-2.5 min-w-0">
                            <h3
                              title={primaryName}
                              className="font-display text-[13.5px] sm:text-lg font-semibold text-[#F3E5AB] tracking-tight leading-snug truncate"
                            >
                              {primaryName}
                            </h3>
                            {secondaryName && (
                              <p className="text-[10px] sm:text-[11px] font-medium text-[#D4AF37]/85 mt-0.5 truncate">
                                {secondaryName}
                              </p>
                            )}
                            <p className="mt-1 text-[11px] sm:text-xs text-[#C7C0B2] italic leading-snug line-clamp-2 min-h-[2.3em]">
                              {ensureQuoted(char.description)}
                            </p>
                          </div>

                          {/* 3. Tag gọn tối đa 3 tag + nút +N để thẻ không bị kéo dài */}
                          {char.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap items-center gap-1 max-h-[42px] overflow-hidden">
                              {char.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center max-w-full truncate px-1.5 py-0.5 rounded-md bg-[#0B0B0F]/90 border border-[#D4AF37]/30 text-[9.5px] sm:text-[10.5px] font-medium text-[#E6CD82] leading-tight whitespace-nowrap"
                                >
                                  {tag}
                                </span>
                              ))}
                              {char.tags.length > 3 && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-[#161321]/95 border border-[#D4AF37]/40 text-[9.5px] sm:text-[10.5px] font-semibold text-[#F3E5AB] leading-tight whitespace-nowrap">
                                  +{char.tags.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* 4. Các nút DokiChat, GGAI, Chia sẻ xếp 1 hàng cân đối ở đáy thẻ */}
                        <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-[#D4AF37]/15 flex items-center gap-1.5">
                          {hasDoki && (
                            <a
                              href={char.dokiLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSoftTap('card');
                                trackCharacterInteraction(char.id, 2);
                                unlockAvatarFrame(
                                  'kim-lien-pho-do',
                                  'Bước qua cánh cổng DokiChat — mở khóa Khung Ảnh Kim Liên & Phổ Độ!',
                                  { showModal: false, showToast: true }
                                );
                              }}
                              className="shimmer-gold-btn flex-1 min-w-0 inline-flex items-center justify-center gap-1 min-h-[32px] sm:min-h-[36px] px-1.5 sm:px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] text-[10px] sm:text-xs font-semibold whitespace-nowrap hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB] transition-all duration-150"
                            >
                              {hasBothLinks ? (
                                <span>DokiChat</span>
                              ) : (
                                <>
                                  <span className="sm:hidden">DokiChat</span>
                                  <span className="hidden sm:inline">Link DokiChat</span>
                                </>
                              )}
                              <ArrowUpRight
                                className="hidden sm:inline-block w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </a>
                          )}

                          {hasGgai && (
                            <a
                              href={char.ggaiLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSoftTap('card');
                                trackCharacterInteraction(char.id, 2);
                                unlockAvatarFrame(
                                  'kim-lien-pho-do',
                                  'Bước qua cánh cổng GGAI — mở khóa Khung Ảnh Kim Liên & Phổ Độ!',
                                  { showModal: false, showToast: true }
                                );
                              }}
                              className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 min-h-[32px] sm:min-h-[36px] px-1.5 sm:px-2.5 py-1 rounded-lg bg-[#0B0B0F] border border-[#D4AF37]/60 text-[#F3E5AB] text-[10px] sm:text-xs font-medium whitespace-nowrap hover:bg-[#D4AF37]/15 hover:border-[#F3E5AB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] transition-all duration-150"
                            >
                              {hasBothLinks ? (
                                <span>GGAI</span>
                              ) : (
                                <>
                                  <span className="sm:hidden">GGAI</span>
                                  <span className="hidden sm:inline">Link GGAI</span>
                                </>
                              )}
                              <ArrowUpRight
                                className="hidden sm:inline-block w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void handleShareCharacter(char);
                            }}
                            aria-label={`Chia sẻ liên kết nhân vật ${primaryName}`}
                            title="Chia sẻ / sao chép liên kết nhân vật"
                            className={`inline-flex items-center justify-center gap-1 min-h-[32px] sm:min-h-[36px] rounded-lg bg-[#0B0B0F]/95 border border-[#D4AF37]/45 text-[#F3E5AB] text-[10px] sm:text-[11px] font-medium whitespace-nowrap hover:bg-[#D4AF37]/15 hover:border-[#F3E5AB] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] transition-all cursor-pointer ${
                              hasBothLinks
                                ? 'w-8 sm:w-auto sm:px-2.5 shrink-0'
                                : hasDoki || hasGgai
                                ? 'px-2 sm:px-2.5 shrink-0'
                                : 'flex-1 px-2.5'
                            }`}
                          >
                            <Share2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                            <span className={hasBothLinks ? 'hidden sm:inline' : ''}>Chia sẻ</span>
                          </button>
                        </div>
                      </HolographicTiltCard>
                    </motion.article>
                  );
                })}
              </section>

              {/* Thanh phân trang */}
              {totalPages > 1 && (
                <nav
                  aria-label="Phân trang danh sách nhân vật"
                  className="mt-8 sm:mt-10 flex flex-col items-center gap-3"
                >
                  <div className="has-serpent-frame relative inline-flex max-w-full overflow-hidden rounded-2xl bg-[#121218]/92 border border-transparent shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
                    <SerpentBorderFrame variant="panel" />
                    <div className="relative z-10 inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 sm:gap-2 p-2.5 sm:p-3">
                    <button
                      type="button"
                      onClick={() => handlePageChange(safeCurrentPage - 1)}
                      disabled={safeCurrentPage === 1}
                      aria-label="Trang trước"
                      className="inline-flex items-center justify-center min-w-[34px] min-h-[34px] sm:min-w-[38px] sm:min-h-[38px] sm:px-3 rounded-xl border border-transparent text-xs font-medium text-[#F3E5AB] hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/10 disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0"
                    >
                      <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline ml-1 whitespace-nowrap">Trang trước</span>
                    </button>

                    <div className="flex items-center gap-1">
                      {getPaginationItems(safeCurrentPage, totalPages).map((item, idx) =>
                        item === 'ellipsis' ? (
                          <span
                            key={`ellipsis-${idx}`}
                            aria-hidden="true"
                            className="px-1 text-xs text-[#8E877A] select-none"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handlePageChange(item)}
                            aria-current={item === safeCurrentPage ? 'page' : undefined}
                            aria-label={`Trang ${item}`}
                            className={`min-w-[32px] min-h-[34px] sm:min-w-[36px] sm:min-h-[36px] px-2 sm:px-2.5 rounded-xl text-xs sm:text-sm tabular-nums transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] shrink-0 ${
                              item === safeCurrentPage
                                ? 'bg-gradient-to-br from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] font-semibold shadow-[0_0_16px_rgba(212,175,55,0.32)]'
                                : 'text-[#DCD4C6] hover:text-[#F3E5AB] hover:bg-[#D4AF37]/12'
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePageChange(safeCurrentPage + 1)}
                      disabled={safeCurrentPage === totalPages}
                      aria-label="Trang sau"
                      className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] sm:px-3 rounded-xl border border-transparent text-xs font-medium text-[#F3E5AB] hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/10 disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span className="hidden sm:inline mr-1 whitespace-nowrap">Trang sau</span>
                      <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                    </div>
                  </div>

                  <p className="text-xs text-[#B8B0A0] tabular-nums">
                    Trang <strong className="text-[#F3E5AB] font-medium">{safeCurrentPage}</strong> / {totalPages}
                    <span aria-hidden="true" className="mx-2 text-[#D4AF37]/60">·</span>
                    Hiển thị {pageRangeStart}–{pageRangeEnd} trên {filteredCharacters.length} nhân vật
                  </p>
                </nav>
              )}
            </>
          ) : (
            /* Trạng thái trống hoặc không tìm thấy nhân vật */
            <section className="has-serpent-frame relative overflow-hidden py-16 px-7 sm:px-10 rounded-2xl bg-[#121218] border border-transparent text-center flex flex-col items-center">
              <SerpentBorderFrame variant="card" />
              <BlackCatMascot size={82} variant="hero" className="mb-4 opacity-90" />
              <h3 className="font-display text-2xl font-semibold text-[#F3E5AB]">
                {characters.length === 0
                  ? 'Ổ Rắn Lười hiện chưa có nhân vật nào'
                  : 'Chưa tìm thấy nhân vật phù hợp'}
              </h3>
              <p className="mt-2 text-sm text-[#B8B0A0] max-w-md">
                {characters.length === 0
                  ? 'Chốn nhỏ đang dọn sẵn chỗ ngồi êm ái, chờ bạn thêm những nhân vật đầu tiên vào danh sách.'
                  : 'Chốn nhỏ đã tìm khắp các thẻ hồ sơ nhưng chưa thấy ai khớp với thư mục, từ khóa hoặc thể loại bạn đang chọn.'}
              </p>
              {characters.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setSearchQuery('');
                    setSelectedGenre('Tất cả');
                    setSelectedMood('Tất cả');
                    setSelectedSerpentFolder('all');
                    setOnlyGgaiFilter(false);
                    setCurrentPage(1);
                  }}
                  className="mt-6 min-h-[42px] px-5 py-2 rounded-lg bg-[#D4AF37] text-[#0B0B0F] text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
                >
                  Hiển thị tất cả nhân vật
                </button>
              )}
            </section>
          )}
        </main>

        {/* Footer tối giản + Caption gợi ý bí mật ẩn giấu */}
        <footer className="relative z-10 border-t border-[#D4AF37]/15 pt-6 pb-24 sm:pb-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8E877A]">
              <p className="text-[#B8B0A0]">
                Ổ Rắn Lười Của{' '}
                <span
                  role="button"
                  tabIndex={0}
                  onPointerDown={(e) => startSignatureHold('footer', e)}
                  onPointerMove={moveSignatureHold}
                  onPointerUp={cancelSignatureHold}
                  onPointerLeave={cancelSignatureHold}
                  onPointerCancel={cancelSignatureHold}
                  onContextMenu={(e) => e.preventDefault()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      completeSignatureHold('footer');
                    }
                  }}
                  title="Chữ ký chủ nhà — thử nhấn giữ một chút xem..."
                  className="signature-longpress-target relative inline-flex items-center gap-1 font-display text-sm font-semibold text-[#F3E5AB] underline decoration-[#D4AF37]/35 underline-offset-4 cursor-pointer px-0.5 rounded"
                >
                  <span>Tần Nhi</span>
                  {signatureHoldAnchor === 'footer' && signatureHoldProgress > 0.04 && (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="w-3.5 h-3.5 -rotate-90 shrink-0"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="rgba(212,175,55,0.28)"
                        strokeWidth="2.6"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="#FFF4C4"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeDasharray={56.55}
                        strokeDashoffset={56.55 * (1 - signatureHoldProgress)}
                      />
                    </svg>
                  )}
                </span>{' '}
                · Góc lưu trữ nhân vật AI Chatbot
              </p>
              <p>Chúc bạn có những cuộc trò chuyện thật êm đềm.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-center">
              <p className="text-[11px] sm:text-xs italic tracking-wide text-[#D4AF37]/75 drop-shadow-[0_0_8px_rgba(212,175,55,0.28)] animate-pulse">
                ✦ Bật mí: Mở menu 3 gạch góc trái để đổi Theme, chọn Khung Ảnh Đại Diện hoặc khám phá Góc Huyền Bí...
              </p>
            </div>

            {/* Tận cùng chân trang: Chìa khóa Sổ Tay Bí Mật, Vầng Trăng Đêm Sâu & Ánh Trăng Bạc */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playSoftTap('card');
                  setIsSecretNotebookOpen(true);
                  unlockAvatarFrame(
                    'thien-vu-vuong-mien',
                    'Chiếc chìa khóa bí mật dưới đáy trang đã mở khóa Khung Ảnh Thiên Vũ Vương Miện!',
                    { showModal: false, showToast: true }
                  );
                }}
                aria-label="Mở Bức Thư Dưới Đáy Trang và Bộ Sưu Tập Khung Ảnh"
                title="Một chiếc chìa khóa vàng nhỏ rơi dưới đáy trang..."
                className="group inline-flex items-center justify-center w-8 h-8 rounded-full text-[#D4AF37]/50 hover:text-[#FFF4C4] hover:bg-[#D4AF37]/12 hover:shadow-[0_0_16px_rgba(212,175,55,0.38)] active:scale-95 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <KeyRound
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-[-12deg] group-hover:scale-110"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={handleFooterMoonClick}
                aria-label="Thử chế độ Đêm Sâu hoặc bấm đúp đổi sắc Bạc Ánh Trăng"
                title={
                  isWitchingHourActive
                    ? 'Đang ở không khí Đêm Sâu (00:00 – 03:00) · Bấm đúp để đổi sắc Trăng Bạc'
                    : 'Bấm để thử Đêm Sâu · Bấm đúp để đổi sắc Bạc Ánh Trăng'
                }
                style={{ touchAction: 'manipulation' }}
                className={`group inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isWitchingHourActive
                    ? 'text-[#F3E5AB] bg-[#D4AF37]/15 shadow-[0_0_16px_rgba(212,175,55,0.38)]'
                    : 'text-[#D4AF37]/40 hover:text-[#F3E5AB] hover:bg-[#D4AF37]/12 hover:shadow-[0_0_14px_rgba(212,175,55,0.3)]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleMoonOrnamentDoubleTap}
                aria-label="Bấm đúp để bật hoặc tắt chế độ Bạc Ánh Trăng"
                title={
                  isMoonlightSilverMode
                    ? 'Đang ở chế độ Bạc Ánh Trăng · Bấm đúp để trở về màu chủ đạo'
                    : 'Bấm đúp để đánh thức sắc Bạc Ánh Trăng'
                }
                style={{ touchAction: 'manipulation' }}
                className={`group inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isMoonlightSilverMode
                    ? 'text-[#F3E5AB] bg-[#D4AF37]/15 shadow-[0_0_16px_rgba(196,214,240,0.45)]'
                    : 'text-[#D4AF37]/40 hover:text-[#F3E5AB] hover:bg-[#D4AF37]/12 hover:shadow-[0_0_14px_rgba(212,175,55,0.3)]'
                }`}
              >
                <MoonStar className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Cụm góc dưới bên phải: Nút Quay về đầu trang + Trình phát nhạc mini & Linh vật mèo đen */}
      {hasEntered && (
        <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-30 flex flex-col items-end gap-2.5 max-w-[calc(100vw-1.5rem)]">
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                key="back-to-top-btn"
                type="button"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onClick={handleScrollToTop}
                aria-label="Quay về đầu trang"
                title="Quay về đầu trang"
                className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#121218]/95 backdrop-blur-md border border-[#D4AF37]/75 text-[#F3E5AB] shadow-[0_10px_26px_rgba(0,0,0,0.78),0_0_20px_rgba(212,175,55,0.22)] hover:border-[#FFF4C4] hover:bg-[#1B170F] hover:shadow-[0_0_26px_rgba(243,229,171,0.42)] active:scale-95 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4C4]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -right-0.5 text-[10px] text-[#D4AF37] group-hover:text-[#FFF4C4] transition-colors"
                >
                  ✦
                </span>
                <ArrowUp
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            )}
          </AnimatePresence>

          {currentTrack && (
            <>
              <AnimatePresence>
                {catGreetingOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="max-w-[230px] rounded-xl bg-[#121218] border border-[#D4AF37]/45 px-3.5 py-2.5 text-xs text-[#F3E5AB] shadow-lg"
                  >
                    Chào mừng bạn ghé thăm Ổ Rắn Lười Của Tần Nhi~
                  </motion.div>
                )}
              </AnimatePresence>

              <aside
                aria-label="Trình phát nhạc nền"
                className="has-serpent-frame relative overflow-hidden flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-[#121218]/95 backdrop-blur-md border border-transparent px-3.5 py-3 sm:px-4.5 sm:py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.7),0_0_20px_rgba(212,175,55,0.12)]"
              >
                <SerpentBorderFrame variant="panel" />
                {/* Linh vật đồng hành */}
                <button
                  type="button"
                  onClick={() => {
                    if (registerSecretCatTap()) return;
                    playSoftTap('music');
                    setCatGreetingOpen((prev) => !prev);
                  }}
                  aria-label="Linh vật đồng hành Ổ Rắn Lười"
                  title="Linh vật đồng hành Ổ Rắn Lười"
                  className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/35 hover:border-[#F3E5AB] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <BlackCatMascot size={34} variant="companion" />
                </button>

                {/* Thông tin bài hát hiện tại */}
                <div className="min-w-0 pr-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#D4AF37] tabular-nums">
                    <Music className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">
                      Bài {currentTrackIndex + 1}/{PLAYLIST.length}
                    </span>
                  </div>
                  <p
                    title={currentTrack.title}
                    className="text-xs sm:text-[13px] font-semibold text-[#F3E5AB] truncate max-w-[120px] sm:max-w-[160px]"
                  >
                    {currentTrack.title}
                  </p>
                  {activeTheme.id === 'bao-cu-nhac' && (
                    <div aria-hidden="true" className="mt-1.5 flex items-center gap-1.5">
                      <span className="text-[9px] text-[#CFC2B0] tabular-nums">00:00</span>
                      <div className="relative h-[2px] flex-1 rounded-full bg-[#CFA972]/30">
                        <div className="h-full w-2/5 rounded-full bg-[#F5E9D3]" />
                        <span className="absolute left-[40%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F5E9D3] shadow-[0_0_6px_rgba(245,233,211,0.75)]" />
                      </div>
                      <span className="text-[9px] text-[#CFC2B0] tabular-nums">20:25</span>
                    </div>
                  )}
                  {activeTheme.id === 'night-ride' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#F7FAFF]/90 tracking-widest">
                      <span>★</span>
                      <span>★</span>
                      <span className="text-[#F0C975]">★</span>
                      <span className="ml-1 px-1.5 py-[1px] rounded bg-[#F7FAFF] text-[#080A10] font-semibold tracking-normal">
                        Night Ride
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'joo-jaekyung' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#FFFFFF]/90">
                      <span>♠</span>
                      <span className="px-1.5 py-[1px] rounded bg-[#FFFFFF] text-[#09090B] font-semibold">
                        Team Black
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'zhenya' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#F5EFE4]/90">
                      <span>♛</span>
                      <span className="px-1.5 py-[1px] rounded bg-[#F5EFE4] text-[#0C0C0E] font-semibold">
                        Noir Film
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'caesar' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#F2B5C4]">
                      <span>🎀</span>
                      <span className="px-1.5 py-[1px] rounded-full bg-[#F2B5C4] text-[#241417] font-semibold">
                        Ribbon
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'sanzu-haruchiyo' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#FFFFFF]/90">
                      <span>✦</span>
                      <span className="px-1.5 py-[1px] rounded-[2px] bg-[#FFFFFF] text-[#09090B] font-semibold">
                        Spiral ★
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'ilay-riegrow' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#FFFFFF]/90">
                      <span>✧</span>
                      <span className="px-1.5 py-[1px] rounded-full bg-[#FFFFFF] text-[#16111F] font-semibold">
                        By your side
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'yeo-taeju' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#F6F3EB]/90">
                      <span>✕</span>
                      <span className="px-1.5 py-[1px] rounded-[3px] bg-[#F6F3EB] text-[#101113] font-semibold">
                        Doodle
                      </span>
                    </div>
                  )}
                  {activeTheme.id === 'be-tho' && (
                    <div aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-[9.5px] text-[#FFF0F2]/90">
                      <span>🌹</span>
                      <span className="px-1.5 py-[1px] rounded-[2px] bg-[#E63946] text-[#FFFFFF] font-semibold">
                        Red Bow #7
                      </span>
                    </div>
                  )}
                </div>

                {/* Nút điều khiển Phát / Tạm dừng & Chuyển bài */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    data-music-control="true"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
                    title={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] flex items-center justify-center hover:brightness-110 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    data-music-control="true"
                    onClick={handleNextTrack}
                    aria-label="Chuyển sang bài tiếp theo"
                    title="Bài tiếp theo"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/45 text-[#F3E5AB] flex items-center justify-center hover:bg-[#D4AF37]/15 hover:border-[#F3E5AB] active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </>
          )}
        </div>
      )}
      {/* Ngăn kéo Menu 3 gạch góc trên bên trái */}
      <SideMenuDrawer
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
        userProfile={userProfile}
        activeDisplayName={activeDisplayName}
        activeAvatarUrl={activeAvatarUrl}
        activeAvatarIcon={activeAvatarIcon}
        equippedFrameId={avatarFrames.equippedFrameId}
        unlockedFramesCount={unlockedFramesCount}
        totalFramesCount={AVATAR_FRAMES.length}
        footprintStats={footprintStats}
        selectedGenre={selectedGenre}
        serpentFolderBuckets={serpentFolderBuckets}
        selectedSerpentFolder={selectedSerpentFolder}
        onlyGgai={onlyGgaiFilter}
        totalGgaiCount={totalGgaiCount}
        isWitchingHourActive={isWitchingHourActive}
        isMoonlightSilverMode={isMoonlightSilverMode}
        onOpenFrameStudio={() => setIsFrameStudioOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenDestinyTarot={handleOpenDestinyModal}
        onOpenMysticCorner={() => handleOpenMysticCorner('hub')}
        onOpenDualMatchup={() => {
          playSoftTap('card');
          setIsDualMatchupOpen(true);
          unlockAvatarFrame(
            'huyet-nguyet-kiem-khach',
            'Mở Hai Cánh Cửa Định Mệnh — đánh thức Khung Ảnh Huyết Nguyệt Kiếm Khách!',
            { showModal: true }
          );
        }}
        onOpenWhisperMailbox={() => {
          playSoftTap('card');
          setIsWhisperMailboxOpen(true);
        }}
        onOpenMoodDrinkBar={() => {
          playSoftTap('card');
          setIsMoodDrinkBarOpen(true);
        }}
        onOpenSecretNotebook={() => setIsSecretNotebookOpen(true)}
        onOpenMenuPoster={() => setIsMenuPosterOpen(true)}
        onOpenGgaiEditor={() => {
          setEditingGgaiCharacter(null);
          setIsGgaiEditorOpen(true);
        }}
        onOpenSystemCommands={() => handleOpenSystemCommands('')}
        onSelectSerpentFolder={handleSelectSerpentFolder}
        onToggleOnlyGgai={() => {
          setOnlyGgaiFilter((prev) => !prev);
          setCurrentPage(1);
        }}
        onToggleWitchingHour={handleToggleWitchingHourTest}
        onToggleMoonlightSilver={toggleMoonlightSilverMode}
        onSelectGenre={(genre) => handleSelectGenreFromHeader(genre)}
        onShareWebsite={() => {
          void handleShareWebsite();
        }}
        onReplayIntro={() => {
          if (introTimerRef.current) {
            window.clearTimeout(introTimerRef.current);
          }
          setIntroPhase('idle');
        }}
      />

      {/* Bàn bốc bài Tarot Gặp Gỡ Định Mệnh */}
      <DestinyTarotModal
        isOpen={isDestinyModalOpen}
        characters={characters}
        onCardDrawn={() =>
          unlockAvatarFrame(
            'long-van-thuy-mac',
            'Lá bài Tarot định mệnh đã khai mở Khung Ảnh Long Vân Thủy Mặc!',
            { showModal: true }
          )
        }
        onInspectCharacter={handleInspectCharacterFromTarot}
        onClose={() => setIsDestinyModalOpen(false)}
      />

      {/* Khu vực Mini-game 🔮 Góc Huyền Bí, Câu Cá & Decor Home */}
      <MysticCornerModal
        isOpen={isMysticCornerOpen}
        characters={characters}
        initialView={mysticInitialView}
        fishingState={fishingState}
        onUpdateFishingState={setFishingState}
        decorState={decorState}
        onUpdateDecorState={setDecorState}
        drinkShopState={drinkShopState}
        onUpdateDrinkShopState={setDrinkShopState}
        onMiniGamePlayed={() =>
          unlockAvatarFrame(
            'huyet-nguyet-kiem-khach',
            'Nghi thức tại Góc Huyền Bí đã đánh thức Khung Ảnh Huyết Nguyệt Kiếm Khách!',
            { showModal: true }
          )
        }
        onOpenCharacterProfile={handleInspectCharacterFromMystic}
        onClose={() => setIsMysticCornerOpen(false)}
      />

      {/* Lá bài Tarot khổng lồ xem chi tiết nhân vật & Hòm Thư Tâm Tình */}
      <CharacterDetailTarotModal
        character={selectedCharacter}
        userProfile={userProfile}
        equippedFrameId={avatarFrames.equippedFrameId}
        letters={selectedCharacter ? lettersByChar[selectedCharacter.id] || [] : []}
        openedFromTarot={openedDetailFromTarot}
        onBackToTarot={handleBackToTarotFromDetail}
        openedFromMystic={openedDetailFromMystic}
        onBackToMystic={handleBackToMysticFromDetail}
        onSendLetter={handleSendHeartfeltLetter}
        onDeleteLetter={handleDeleteHeartfeltLetter}
        onShareCharacter={handleShareCharacter}
        onEditGgaiCharacter={(char) => {
          setEditingGgaiCharacter(char);
          setIsGgaiEditorOpen(true);
        }}
        onOpenSystemCommands={(charName) => handleOpenSystemCommands(charName)}
        suspendEscape={isSystemCommandsOpen}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onClose={() => {
          setSelectedCharacter(null);
          setOpenedDetailFromTarot(false);
          setOpenedDetailFromMystic(false);
          if (typeof window !== 'undefined' && window.location.search.includes('char=')) {
            window.history.replaceState({}, '', buildWebsiteShareUrl());
          }
        }}
      />

      {/* Thông báo Toast vàng Gold khi chia sẻ / sao chép liên kết */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            key="gold-share-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[60] pointer-events-none w-max max-w-[calc(100vw-2rem)]"
          >
            <div className="has-serpent-frame relative overflow-hidden px-5 py-3 rounded-2xl bg-[#121218]/95 backdrop-blur-md border border-transparent text-xs sm:text-sm font-medium text-[#F3E5AB] shadow-[0_14px_36px_rgba(0,0,0,0.88),0_0_24px_rgba(212,175,55,0.3)] text-center leading-snug break-words">
              <SerpentBorderFrame variant="button" />
              <span className="relative z-10">{shareToast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Góc Tri Kỷ & Thẻ Căn Cước Khách Thăm */}
      <SoulmateCornerModal
        isOpen={isProfileModalOpen}
        userProfile={userProfile}
        equippedFrameId={avatarFrames.equippedFrameId}
        unlockedFramesCount={unlockedFramesCount}
        totalFramesCount={AVATAR_FRAMES.length}
        footprintStats={footprintStats}
        onSaveProfile={handleSaveUserProfile}
        onOpenFrameStudio={() => setIsFrameStudioOpen(true)}
        onLogout={handleLogoutUserProfile}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* Pháo hoa bụi vàng / bạc & Bảng chúc mừng mở khóa Khung Ảnh */}
      <GoldenFireworks burstKey={fireworkBurstKey} moonlightMode={isMoonlightSilverMode} />
      <SecretBadgeModal
        isOpen={Boolean(unlockCelebration)}
        frameId={unlockCelebration?.frameId ?? null}
        sourceNote={unlockCelebration?.sourceNote}
        avatarUrl={activeAvatarUrl}
        avatarIcon={activeAvatarIcon}
        displayName={activeDisplayName}
        isEquipped={Boolean(
          unlockCelebration && avatarFrames.equippedFrameId === unlockCelebration.frameId
        )}
        onEquipFrame={handleSelectAvatarFrame}
        onClose={() => setUnlockCelebration(null)}
      />

      {/* Phòng Chọn Avatar & Khung Ảnh Đại Diện */}
      <AvatarFrameStudioModal
        isOpen={isFrameStudioOpen}
        avatarUrl={activeAvatarUrl}
        avatarIcon={activeAvatarIcon}
        displayName={activeDisplayName}
        equippedFrameId={avatarFrames.equippedFrameId}
        unlockedFrames={avatarFrames.unlocked}
        characterSamples={characterAvatarSamples}
        onChangeAvatar={handleChangePreviewAvatar}
        onSelectFrame={handleSelectAvatarFrame}
        onOpenNotebook={() => {
          setIsFrameStudioOpen(false);
          setIsSecretNotebookOpen(true);
        }}
        onClose={() => setIsFrameStudioOpen(false)}
      />

      {/* Căn Phòng Bí Mật Của Chủ Nhà */}
      <SecretRoomModal
        isOpen={isSecretRoomOpen}
        justUnlockedBadge={justUnlockedNightDecoder}
        onOpenSecretNotebook={() => {
          setIsSecretRoomOpen(false);
          setIsSecretNotebookOpen(true);
        }}
        onClose={() => setIsSecretRoomOpen(false)}
      />

      {/* Bức Thư Dưới Đáy Trang & Bộ Sưu Tập Khung Ảnh */}
      <SecretDiaryAndBadgesModal
        isOpen={isSecretNotebookOpen}
        unlockedFrames={avatarFrames.unlocked}
        equippedFrameId={avatarFrames.equippedFrameId}
        isWitchingHourActive={isWitchingHourActive}
        isMoonlightSilverMode={isMoonlightSilverMode}
        onSelectFrame={handleSelectAvatarFrame}
        onOpenFrameStudio={() => setIsFrameStudioOpen(true)}
        onToggleWitchingHourTest={handleToggleWitchingHourTest}
        onToggleMoonlightSilverMode={toggleMoonlightSilverMode}
        onClose={() => setIsSecretNotebookOpen(false)}
      />

      {/* Dấu Ấn Của Chủ Nhân (Nhấn giữ chữ ký Tần Nhi) */}
      <SignatureSealModal
        isOpen={isSignatureSealOpen}
        justUnlockedSoulmate={justUnlockedSignatureSeal}
        moonlightMode={isMoonlightSilverMode}
        onOpenSecretNotebook={() => {
          setIsSignatureSealOpen(false);
          setIsSecretNotebookOpen(true);
        }}
        onClose={() => setIsSignatureSealOpen(false)}
      />

      {/* Hai Cánh Cửa Định Mệnh (Dual Character Matchup) */}
      <DualCharacterMatchupModal
        isOpen={isDualMatchupOpen}
        characters={characters}
        onInspectCharacter={(char) => openCharacterProfileModal(char)}
        onChatLinkClick={(charId) => trackCharacterInteraction(charId, 2)}
        onClose={() => setIsDualMatchupOpen(false)}
      />

      {/* Hộp Thư Thì Thầm (Phong bì niêm phong dấu sáp) */}
      <WhisperMailboxModal
        isOpen={isWhisperMailboxOpen}
        characters={characters}
        onInspectCharacter={(char) => openCharacterProfileModal(char)}
        onEnvelopeOpened={() => {
          unlockAvatarFrame(
            'hac-long-net-co',
            'Phong bì dấu sáp trong Hộp Thư Thì Thầm đã mở khóa Khung Ảnh Hắc Long Nét Cọ!',
            { showModal: false, showToast: true }
          );
        }}
        onClose={() => setIsWhisperMailboxOpen(false)}
      />

      {/* Quầy Đồ Uống Tâm Trạng (Pha chế theo vibe theme & cơ hội mở khóa Khung Ảnh) */}
      <MoodDrinkBarModal
        isOpen={isMoodDrinkBarOpen}
        displayName={activeDisplayName}
        unlockedFrames={avatarFrames.unlocked}
        onOrderUnlockFrame={(frameId, sourceNote) =>
          unlockAvatarFrame(frameId, sourceNote, { showModal: false, showToast: true })
        }
        onOpenFrameStudio={() => setIsFrameStudioOpen(true)}
        onClose={() => setIsMoodDrinkBarOpen(false)}
      />

      {/* Modal phóng to Menu Ổ Rắn Lười (3788.png) */}
      <SerpentMenuPosterModal
        isOpen={isMenuPosterOpen}
        buckets={serpentFolderBuckets}
        onSelectFolderFromPoster={(folderId) => handleSelectSerpentFolder(folderId)}
        onClose={() => setIsMenuPosterOpen(false)}
      />

      {/* Modal Thêm / Cập nhật GGAI tự động phân loại */}
      <SerpentGgaiEditorModal
        isOpen={isGgaiEditorOpen}
        characters={characters}
        initialCharacter={editingGgaiCharacter}
        classificationMap={classificationByCharId}
        onSaveCharacter={handleSaveGgaiCharacter}
        onClose={() => {
          setIsGgaiEditorOpen(false);
          setEditingGgaiCharacter(null);
        }}
      />

      {/* Danh mục Lệnh System (Fix Lỗi Char) — dữ liệu cố định + sửa trong phiên, không dùng localStorage */}
      <SystemCommandsModal
        isOpen={isSystemCommandsOpen}
        commands={systemCommands}
        characters={characters}
        initialCharName={systemCommandsCharName}
        hasInSessionEdits={hasSystemCommandEdits}
        onAddCommand={handleAddSystemCommand}
        onUpdateCommand={handleUpdateSystemCommand}
        onResetCommands={handleResetSystemCommands}
        onClose={() => setIsSystemCommandsOpen(false)}
      />

      {/* Tiếng Thì Thầm Khi Đổi Tab / Quay lại sau 60s */}
      <TabWhisperToast
        whisper={tabWhisper}
        onInspectCharacter={(char) => {
          playSoftTap('card');
          setTabWhisper(null);
          openCharacterProfileModal(char);
        }}
        onDismiss={() => setTabWhisper(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteThemeProvider>
      <AppContent />
    </SiteThemeProvider>
  );
}

