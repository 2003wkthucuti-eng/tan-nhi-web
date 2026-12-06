import type { CharacterItem } from '../App';

export const SERPENT_MENU_IMAGE_URL =
  '/assets/aistudio/file_000000001968820986a813033bed6a00_0c4f9054.png';

export type SerpentFolderId =
  | 'man-xa-vong-niem'
  | 'tieu-xa-nang-am'
  | 'tieu-xa-nghien-ngu-nuong'
  | 'mac-xa-phuong-vu'
  | 'velvet-serpens'
  | 'huyet-xa-da-vu'
  | 'phuong-xa-niet-ban'
  | 'dien-xa-le-do'
  | 'tue-nguyet-xa-ca'
  | 'lua-nho-xa-vuong';

export interface SerpentMenuFolder {
  id: SerpentFolderId;
  order: number;
  name: string;
  genreLabel: string;
  description: string;
  accentHex: string;
  glowHex: string;
  quickTags: string[];
}

export const SERPENT_MENU_FOLDERS: SerpentMenuFolder[] = [
  {
    id: 'man-xa-vong-niem',
    order: 1,
    name: 'Mãn Xà Vong Niệm',
    genreLabel: 'Ngược',
    description: 'Ngược tâm, gương vỡ lại lành, đơn phương, chia ly & hối hận.',
    accentHex: '#B6A8C9',
    glowHex: 'rgba(182, 168, 201, 0.35)',
    quickTags: ['Ngược', 'Ngược Tâm', 'Gương vỡ lại lành', 'Đơn phương'],
  },
  {
    id: 'tieu-xa-nang-am',
    order: 2,
    name: 'Tiểu Xà Nắng Ấm',
    genreLabel: 'Ngọt',
    description: 'Ngọt sủng, dịu dàng, chữa lành, cưng chiều & chung thủy.',
    accentHex: '#F3CA7A',
    glowHex: 'rgba(243, 202, 122, 0.36)',
    quickTags: ['Ngọt', 'Sủng Ngọt', 'Dịu dàng', 'Chữa lành'],
  },
  {
    id: 'tieu-xa-nghien-ngu-nuong',
    order: 3,
    name: 'Tiểu Xà Nghiện Ngủ Nướng',
    genreLabel: 'Hài Hước',
    description: 'Hài hước, mỏ hỗn cà khịa, oan gia, mít ướt & tấu hài.',
    accentHex: '#E8DAC4',
    glowHex: 'rgba(232, 218, 196, 0.32)',
    quickTags: ['Hài Hước', 'Mỏ hỗn', 'Oan gia ngõ hẹp', 'Tự vả'],
  },
  {
    id: 'mac-xa-phuong-vu',
    order: 4,
    name: 'Mặc Xà Phượng Vũ',
    genreLabel: 'Cổ Trang',
    description: 'Cổ trang, quyền mưu triều đình, cổ phong & thời xưa.',
    accentHex: '#D86375',
    glowHex: 'rgba(216, 99, 117, 0.34)',
    quickTags: ['Cổ Trang', 'Quyền Mưu', 'Hoàng cung', 'Nam bộ xưa'],
  },
  {
    id: 'velvet-serpens',
    order: 5,
    name: 'Velvet Serpens',
    genreLabel: 'Âu Cổ',
    description: 'Âu cổ, đại công tước, hoàng gia quý tộc & lâu đài phương Tây.',
    accentHex: '#C75B7A',
    glowHex: 'rgba(199, 91, 122, 0.36)',
    quickTags: ['Âu Cổ', 'Đại Công Tước', 'Hoàng gia', 'Quý Tộc'],
  },
  {
    id: 'huyet-xa-da-vu',
    order: 6,
    name: 'Huyết Xà Dạ Vũ',
    genreLabel: 'Vampire',
    description: 'Vampire, huyết tộc, dị chủng đêm tối & khế ước máu.',
    accentHex: '#DC4C5E',
    glowHex: 'rgba(220, 76, 94, 0.38)',
    quickTags: ['Vampire', 'Huyết tộc', 'Dị chủng cấp S', 'Ma cà rồng'],
  },
  {
    id: 'phuong-xa-niet-ban',
    order: 7,
    name: 'Phượng Xà Niết Bàn',
    genreLabel: 'Xuyên Không - Trùng Sinh',
    description: 'Xuyên không, trùng sinh, viết lại số phận & tái sinh kiếp mới.',
    accentHex: '#EC7C4D',
    glowHex: 'rgba(236, 124, 77, 0.36)',
    quickTags: ['Xuyên Không', 'Trùng Sinh', 'Xuyên sách', 'Định Mệnh'],
  },
  {
    id: 'dien-xa-le-do',
    order: 8,
    name: 'Điên Xà Lệ Đỏ',
    genreLabel: 'Chiếm Hữu - Điên - Ám Ảnh',
    description: 'Chiếm hữu, điên cuồng, ám ảnh, kiểm soát & redflag nguy hiểm.',
    accentHex: '#E0607E',
    glowHex: 'rgba(224, 96, 126, 0.38)',
    quickTags: ['Chiếm hữu', 'Điên', 'Ám ảnh', 'Redflag'],
  },
  {
    id: 'tue-nguyet-xa-ca',
    order: 9,
    name: 'Tuế Nguyệt Xà Ca',
    genreLabel: 'TXVT',
    description: 'Thanh xuân vườn trường, học đường, bạn cùng bàn & thanh mai trúc mã.',
    accentHex: '#D8B37C',
    glowHex: 'rgba(216, 179, 124, 0.34)',
    quickTags: ['TXVT', 'Thanh Mai Trúc Mã', 'Học đường', 'Bạn cùng bàn'],
  },
  {
    id: 'lua-nho-xa-vuong',
    order: 10,
    name: 'Lửa Nhỏ Xà Vương',
    genreLabel: 'Hồng Hài Nhi',
    description: 'Hồng hài nhi, kém tuổi, niên hạ bám người & theo đuổi lại.',
    accentHex: '#F0834A',
    glowHex: 'rgba(240, 131, 74, 0.38)',
    quickTags: ['Hồng Hài Nhi', 'Nhỏ tuổi', 'Niên hạ', 'Phi công'],
  },
];

export const SERPENT_FOLDER_MAP: Record<SerpentFolderId, SerpentMenuFolder> =
  SERPENT_MENU_FOLDERS.reduce(
    (acc, folder) => {
      acc[folder.id] = folder;
      return acc;
    },
    {} as Record<SerpentFolderId, SerpentMenuFolder>
  );

export interface CharacterFolderClassification {
  folderIds: SerpentFolderId[];
  matchedReasons: Partial<Record<SerpentFolderId, string[]>>;
  isGgai: boolean;
}

export function isGgaiCharacter(char: Pick<CharacterItem, 'ggaiLink'>): boolean {
  return Boolean(char.ggaiLink && char.ggaiLink.trim() !== '');
}

function normalizeVi(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function hasNormalizedPhrase(haystackNorm: string, phraseNorm: string): boolean {
  const escaped = phraseNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'i');
  return pattern.test(haystackNorm);
}

interface RuleMatcher {
  folderId: SerpentFolderId;
  /** Cụm từ kiểm tra trên chuỗi đã bỏ dấu (an toàn ranh giới từ) */
  normPhrases: string[];
  /** Cụm từ kiểm tra giữ nguyên dấu tiếng Việt (cho những từ dễ trùng khi bỏ dấu như "điên" vs "điện") */
  accentedRegexes?: RegExp[];
  /** Từ khóa nhận diện riêng trong GGAI URL / query params / slug */
  urlSlugs: string[];
}

const CLASSIFICATION_RULES: RuleMatcher[] = [
  {
    folderId: 'man-xa-vong-niem',
    normPhrases: [
      'nguoc',
      'nguoc tam',
      'nguoc nam',
      'nguoc nhe',
      'nguoc luyen',
      'guong vo lai lanh',
      'don phuong',
      'thay long',
      'ngoai tinh',
      'nguoi thu 3',
      'cho doi',
      'khong danh phan',
      'hieu lam',
      'yeu tham',
      'chua tung yeu',
      'dung bo anh',
      'bi cam sung',
      'tinh tay ba',
      'dau kho',
      'hoi han',
      'truy the',
      'the than',
      'bo roi',
    ],
    urlSlugs: ['man-xa-vong-niem', 'nguoc', 'angst'],
  },
  {
    folderId: 'tieu-xa-nang-am',
    normPhrases: [
      'ngot',
      'ngot sung',
      'sung ngot',
      'ngoc bach ngot',
      'sung',
      'diu dang',
      'cung chieu',
      'chung thuy',
      'chung tinh',
      'chua lanh',
      'doi vo len dau',
      'bao ve',
      'cun con',
      'cun lon',
      'bam vo',
      'me vo',
      'ngoai lanh trong am',
      'am ap',
      'greenflag',
      'de thuong',
      'mieng ngot',
      'ngot ngao',
      'lam nung',
    ],
    urlSlugs: ['tieu-xa-nang-am', 'ngot', 'sweet', 'fluff'],
  },
  {
    folderId: 'tieu-xa-nghien-ngu-nuong',
    normPhrases: [
      'hai huoc',
      'mo hon',
      'thich ca khia',
      'ca khia',
      'tu va',
      'mit uot',
      'nghien vo',
      'hay doi',
      'oan gia',
      'oan gia ngo hep',
      'ngoc bach ngot',
      'lay loi',
      'tau hai',
      'ngu nuong',
      'bat nat',
      'thang he',
      'vung trom',
    ],
    urlSlugs: ['tieu-xa-nghien-ngu-nuong', 'hai-huoc', 'hai', 'comedy'],
  },
  {
    folderId: 'mac-xa-phuong-vu',
    normPhrases: [
      'co trang',
      'quyen muu',
      'nam bo xua',
      'co dai',
      'hoang cung',
      'cung dinh',
      'vuong gia',
      'hoang de',
      'thai tu',
      'tu tien',
      'tien hiep',
      'kiem hiep',
      'dan quoc',
      'thoi xua',
      'co phong',
    ],
    urlSlugs: ['mac-xa-phuong-vu', 'co-trang', 'historical'],
  },
  {
    folderId: 'velvet-serpens',
    normPhrases: [
      'au co',
      'dai cong tuoc',
      'cong tuoc',
      'quy toc',
      'hoang gia',
      'cong chua hoang gia',
      'hon uoc chinh tri',
      'phuong tay',
      'ba tuoc',
      'hiep si',
      'velvet serpens',
      'chau au',
      'victoria',
    ],
    urlSlugs: ['velvet-serpens', 'au-co', 'western-noble', 'duke'],
  },
  {
    folderId: 'huyet-xa-da-vu',
    normPhrases: [
      'vampire',
      'ma ca rong',
      'huyet toc',
      'di chung cap s',
      'di chung',
      'mau cua em',
      'hut mau',
      'huyet xa',
    ],
    urlSlugs: ['huyet-xa-da-vu', 'vampire', 'blood'],
  },
  {
    folderId: 'phuong-xa-niet-ban',
    normPhrases: [
      'xuyen khong',
      'trung sinh',
      'xuyen sach',
      'xuyen nhanh',
      'trong sinh',
      'tai sinh',
      'kiep truoc',
      'kiep sau',
      'quay nguoc thoi gian',
      'xe bo trang cuoi',
    ],
    urlSlugs: ['phuong-xa-niet-ban', 'xuyen-khong', 'trung-sinh', 'transmigration'],
  },
  {
    folderId: 'dien-xa-le-do',
    normPhrases: [
      'chiem huu',
      'am anh',
      'tam than',
      'kiem soat',
      'redflag',
      'toxic',
      'khon nan',
      'thong tri',
      'giam cam',
      'doc chiem',
      'yandere',
      'benh kieu',
      'cuong ep',
      'ham muon cao',
      'ghen ngam',
      'tam co',
      'hai mat',
    ],
    accentedRegexes: [
      /(?:^|[\s,.;:!?()[\]"'“”/|—-])điên(?=$|[\s,.;:!?()[\]"'“”/|—-])/iu,
      /điên loạn|điên cuồng|điên tình|phát điên/iu,
    ],
    urlSlugs: ['dien-xa-le-do', 'chiem-huu', 'am-anh', 'dien', 'yandere', 'obsessive'],
  },
  {
    folderId: 'tue-nguyet-xa-ca',
    normPhrases: [
      'txvt',
      'thanh xuan vuon truong',
      'thanh xuan',
      'vuon truong',
      'hoc duong',
      'ban cung ban',
      'thanh mai truc ma',
      'sang hoc ba',
      'hoc ba',
      'tren tinh ban duoi tinh yeu',
      'ban than',
      'sinh vien',
      'dai hoc',
      'cap 3',
      'giang duong',
    ],
    urlSlugs: ['tue-nguyet-xa-ca', 'txvt', 'hoc-duong', 'school'],
  },
  {
    folderId: 'lua-nho-xa-vuong',
    normPhrases: [
      'hong hai nhi',
      'nho tuoi',
      'kem tuoi',
      'nien ha',
      'phi cong',
      'em trai',
      'tieu lang cau',
      'tre tuoi hon',
      'dan em khoa duoi',
    ],
    urlSlugs: ['lua-nho-xa-vuong', 'hong-hai-nhi', 'younger-ml'],
  },
];

function extractGgaiLinkHints(ggaiLink?: string): string {
  if (!ggaiLink) return '';
  try {
    const decoded = decodeURIComponent(ggaiLink);
    return decoded;
  } catch {
    return ggaiLink;
  }
}

/**
 * Tự động phân loại nhân vật (ưu tiên nhận diện tag, mô tả, cốt truyện và hint trong link GGAI)
 * vào đúng 10 nhánh thư mục của Menu Ổ Rắn Lười.
 */
export function classifyCharacterToSerpentFolders(
  char: Pick<CharacterItem, 'name' | 'tags' | 'description' | 'backstory' | 'ggaiLink'>
): CharacterFolderClassification {
  const tagsRaw = char.tags.join(' | ');
  const descRaw = `${char.description || ''} ${char.backstory || ''}`;
  const combinedRaw = `${tagsRaw} ${descRaw}`;

  const tagsNorm = normalizeVi(tagsRaw);
  const descNorm = normalizeVi(descRaw);
  const ggaiHintRaw = extractGgaiLinkHints(char.ggaiLink);
  const ggaiHintNorm = normalizeVi(ggaiHintRaw);

  const folderIds: SerpentFolderId[] = [];
  const matchedReasons: Partial<Record<SerpentFolderId, string[]>> = {};

  for (const rule of CLASSIFICATION_RULES) {
    const reasons: string[] = [];

    // 1. Kiểm tra hint từ link GGAI (query/slug/folder)
    if (ggaiHintNorm) {
      for (const slug of rule.urlSlugs) {
        if (hasNormalizedPhrase(ggaiHintNorm, slug)) {
          reasons.push(`GGAI link: ${slug}`);
          break;
        }
      }
    }

    // 2. Kiểm tra cụm từ trên tags (ưu tiên hiển thị lý do theo tag gốc)
    for (const phrase of rule.normPhrases) {
      if (hasNormalizedPhrase(tagsNorm, phrase)) {
        const matchedOriginalTag = char.tags.find((t) =>
          hasNormalizedPhrase(normalizeVi(t), phrase)
        );
        const label = matchedOriginalTag ? `Tag "${matchedOriginalTag}"` : `Tag: ${phrase}`;
        if (!reasons.includes(label)) {
          reasons.push(label);
        }
      }
    }

    // 3. Kiểm tra cụm từ trong mô tả / cốt truyện nếu chưa đủ lý do
    for (const phrase of rule.normPhrases) {
      if (hasNormalizedPhrase(descNorm, phrase)) {
        const label = `Nội dung: "${phrase}"`;
        if (!reasons.some((r) => r.toLowerCase().includes(phrase))) {
          reasons.push(label);
        }
      }
    }

    // 4. Kiểm tra các cụm có dấu nhạy cảm (VD: "điên")
    if (rule.accentedRegexes) {
      for (const rx of rule.accentedRegexes) {
        const matchTag = char.tags.find((t) => rx.test(t));
        if (matchTag) {
          const label = `Tag "${matchTag}"`;
          if (!reasons.includes(label)) reasons.push(label);
        } else if (rx.test(combinedRaw)) {
          const label = 'Từ khóa "điên"';
          if (!reasons.includes(label)) reasons.push(label);
        }
      }
    }

    if (reasons.length > 0) {
      folderIds.push(rule.folderId);
      matchedReasons[rule.folderId] = reasons.slice(0, 3);
    }
  }

  return {
    folderIds,
    matchedReasons,
    isGgai: isGgaiCharacter(char),
  };
}

export interface SerpentFolderBucket {
  folder: SerpentMenuFolder;
  characters: CharacterItem[];
  totalCount: number;
  ggaiCount: number;
}

export function groupCharactersBySerpentFolder(
  characters: CharacterItem[],
  classificationMap: Record<string, CharacterFolderClassification>
): SerpentFolderBucket[] {
  return SERPENT_MENU_FOLDERS.map((folder) => {
    const matched = characters.filter((char) =>
      classificationMap[char.id]?.folderIds.includes(folder.id)
    );
    const ggaiCount = matched.filter((char) => Boolean(char.ggaiLink?.trim())).length;
    return {
      folder,
      characters: matched,
      totalCount: matched.length,
      ggaiCount,
    };
  });
}
