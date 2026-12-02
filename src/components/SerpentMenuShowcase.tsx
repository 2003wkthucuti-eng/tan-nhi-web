import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  FolderOpen,
  Image as ImageIcon,
  Link2,
  Maximize2,
  PencilLine,
  Plus,
  RotateCcw,
  Sparkles,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CharacterItem } from '../App';
import {
  classifyCharacterToSerpentFolders,
  SERPENT_FOLDER_MAP,
  SERPENT_MENU_FOLDERS,
  SERPENT_MENU_IMAGE_URL,
  type CharacterFolderClassification,
  type SerpentFolderBucket,
  type SerpentFolderId,
} from '../data/serpentMenuFolders';
import { playSoftTap } from '../utils/soundEffects';
import { SerpentBorderFrame } from './SerpentBorderFrame';

interface SerpentMenuSectionProps {
  buckets: SerpentFolderBucket[];
  selectedFolderId: SerpentFolderId | 'all';
  onlyGgai: boolean;
  totalCharactersCount: number;
  totalGgaiCount: number;
  onSelectFolder: (folderId: SerpentFolderId | 'all') => void;
  onToggleOnlyGgai: () => void;
  onOpenPosterModal: () => void;
  onOpenGgaiEditor: (initialCharacter?: CharacterItem | null) => void;
  onClosePanel?: () => void;
}

export const SerpentMenuSection: React.FC<SerpentMenuSectionProps> = ({
  buckets,
  selectedFolderId,
  onlyGgai,
  totalCharactersCount,
  totalGgaiCount,
  onSelectFolder,
  onToggleOnlyGgai,
  onOpenPosterModal,
  onOpenGgaiEditor,
  onClosePanel,
}) => {
  const selectedFolder =
    selectedFolderId !== 'all' ? SERPENT_FOLDER_MAP[selectedFolderId] : null;
  const selectedBucket =
    selectedFolderId !== 'all'
      ? buckets.find((b) => b.folder.id === selectedFolderId) ?? null
      : null;

  return (
    <div
      aria-label="Danh mục Menu Ổ Rắn Lười và 10 thư mục tự động phân loại"
      className="has-serpent-frame relative overflow-hidden rounded-xl bg-[#121218]/94 backdrop-blur-md border border-transparent p-3.5 sm:p-4.5 shadow-[0_12px_32px_rgba(0,0,0,0.62)]"
    >
      <SerpentBorderFrame variant="panel" />

      <div className="relative z-10 flex flex-col gap-3">
        {/* Hàng trên: Thumbnail Menu 3788.png + Thao tác nhanh */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                playSoftTap('card');
                onOpenPosterModal();
              }}
              aria-label="Phóng to xem ảnh Menu Ổ Rắn Lười Của Tần Nhi"
              className="group relative w-[56px] sm:w-[66px] aspect-[9/16] rounded-lg overflow-hidden border border-[#D4AF37]/55 bg-[#09080E] shadow-md hover:border-[#F3E5AB] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
            >
              <img
                src={SERPENT_MENU_IMAGE_URL}
                alt="Menu Ổ Rắn Lười Của Tần Nhi"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 bg-black/80 py-0.5 flex items-center justify-center text-[9px] font-semibold text-[#F3E5AB]"
              >
                <Maximize2 className="w-2.5 h-2.5" />
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-medium tracking-widest uppercase text-[#D4AF37]">
                ✦ Menu Ổ Rắn Lười Của Tần Nhi
              </p>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5EFE0] leading-snug">
                10 Nhánh Thư Mục Tự Động Phân Loại
              </h3>
              <p className="mt-0.5 text-[11px] text-[#B8B0A0] leading-snug">
                Tự động xếp tag &amp; GGAI ({totalGgaiCount}/{totalCharactersCount} nhân vật GGAI).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playSoftTap('card');
                onOpenPosterModal();
              }}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg bg-[#0B0B0F]/90 border border-[#D4AF37]/45 text-[11px] font-medium text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span>Ảnh Menu</span>
            </button>

            <button
              type="button"
              aria-pressed={onlyGgai}
              onClick={() => {
                playSoftTap('tap');
                onToggleOnlyGgai();
              }}
              className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                onlyGgai
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] border-[#F3E5AB] text-[#0B0B0F] font-semibold'
                  : 'bg-[#0B0B0F]/90 border-[#D4AF37]/40 text-[#DCD4C6] hover:border-[#D4AF37]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Chỉ GGAI ({totalGgaiCount})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSoftTap('card');
                onOpenGgaiEditor(null);
              }}
              className="shimmer-gold-btn inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] text-[11px] font-semibold hover:brightness-110 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.4] shrink-0" aria-hidden="true" />
              <span>Thêm / Sửa GGAI</span>
            </button>

            {onClosePanel && (
              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  onClosePanel();
                }}
                aria-label="Thu gọn danh mục Menu"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B0B0F]/90 border border-[#D4AF37]/35 text-[#B8B0A0] hover:text-[#F3E5AB] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Trạng thái thư mục đang chọn */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D4AF37]/18">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                playSoftTap('tap');
                onSelectFolder('all');
              }}
              aria-pressed={selectedFolderId === 'all'}
              className={`inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                selectedFolderId === 'all'
                  ? 'bg-[#D4AF37] text-[#0B0B0F] font-semibold'
                  : 'bg-[#0B0B0F]/85 border border-[#D4AF37]/30 text-[#DCD4C6] hover:border-[#D4AF37]/70'
              }`}
            >
              <FolderOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Tất cả 10 nhánh</span>
            </button>

            {selectedFolder && selectedBucket && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#F3E5AB] min-w-0">
                <span className="truncate">
                  Đang chọn: <strong>{selectedFolder.name}</strong> (
                  {onlyGgai ? selectedBucket.ggaiCount : selectedBucket.totalCount})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    onSelectFolder('all');
                  }}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0B0B0F] border border-[#D4AF37]/40 text-[10px] text-[#D4AF37] hover:text-[#F3E5AB] cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Bỏ lọc</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Lưới 10 thư mục (2 cột mobile · 5 cột desktop) */}
        <div
          role="group"
          aria-label="10 thư mục nhánh Menu Ổ Rắn Lười"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
        >
          {buckets.map((bucket) => {
            const { folder, totalCount, ggaiCount } = bucket;
            const isActive = selectedFolderId === folder.id;
            const displayCount = onlyGgai ? ggaiCount : totalCount;

            return (
              <button
                key={folder.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  playSoftTap('card');
                  onSelectFolder(isActive ? 'all' : folder.id);
                  if (onClosePanel) onClosePanel();
                }}
                style={{
                  borderColor: isActive ? folder.accentHex : `${folder.accentHex}42`,
                  boxShadow: isActive
                    ? `0 0 14px ${folder.glowHex}, inset 0 0 12px ${folder.glowHex}`
                    : undefined,
                }}
                className={`group relative min-w-0 rounded-xl border p-2 sm:p-2.5 text-left transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'bg-[#1B1726]/95'
                    : 'bg-[#0C0B12]/90 hover:bg-[#15121F]/95'
                }`}
              >
                <div className="flex items-start justify-between gap-1 min-w-0">
                  <span
                    style={{ color: folder.accentHex }}
                    className="text-[9.5px] font-semibold tracking-wide leading-tight break-words"
                  >
                    {folder.genreLabel}
                  </span>
                  <span
                    className={`shrink-0 tabular-nums px-1.5 py-0.5 rounded text-[9.5px] font-semibold ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#0B0B0F]'
                        : 'bg-[#171522] text-[#F3E5AB] border border-[#D4AF37]/25'
                    }`}
                  >
                    {displayCount}
                  </span>
                </div>

                <p className="mt-1 font-display text-[12.5px] sm:text-[13px] font-semibold text-[#F5EFE0] leading-tight break-words">
                  {folder.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface SerpentMenuPosterModalProps {
  isOpen: boolean;
  buckets: SerpentFolderBucket[];
  onSelectFolderFromPoster: (folderId: SerpentFolderId) => void;
  onClose: () => void;
}

export const SerpentMenuPosterModal: React.FC<SerpentMenuPosterModalProps> = ({
  isOpen,
  buckets,
  onSelectFolderFromPoster,
  onClose,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSoftTap('nav');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="serpent-menu-poster-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label="Ảnh Menu Ổ Rắn Lười Của Tần Nhi"
          onClick={() => {
            playSoftTap('nav');
            onClose();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-5 bg-[#040407]/88 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="has-serpent-frame relative w-full max-w-[820px] max-h-[92vh] rounded-[24px] bg-[#0F0D16]/96 border border-transparent shadow-[0_24px_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden"
          >
            <SerpentBorderFrame variant="modal" />

            {/* Header modal */}
            <div className="relative z-10 px-4 sm:px-6 py-3.5 border-b border-[#D4AF37]/25 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-semibold text-[#F3E5AB] truncate">
                  Menu Ổ Rắn Lười Của Tần Nhi
                </p>
                <p className="text-[11px] text-[#B8B0A0] truncate">
                  {isZoomed
                    ? 'Đang phóng to · Kéo trong khung để xem chi tiết từng nhánh'
                    : 'Bấm Phóng to hoặc chạm trực tiếp vào ảnh để soi rõ chữ'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setIsZoomed((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-[#161322] border border-[#D4AF37]/45 text-xs font-medium text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Thu vừa</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Phóng to</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('nav');
                    onClose();
                  }}
                  aria-label="Đóng ảnh Menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0B0F] border border-[#D4AF37]/50 text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Khung xem ảnh Menu (không tràn màn hình ngoài) */}
            <div className="relative z-10 flex-1 overflow-auto overscroll-contain p-3 sm:p-5 bg-[#08070C]/90">
              <div
                className={
                  isZoomed
                    ? 'w-[170%] sm:w-[135%] mx-auto'
                    : 'w-full flex justify-center'
                }
              >
                <img
                  src={SERPENT_MENU_IMAGE_URL}
                  alt="Menu Ổ Rắn Lười Của Tần Nhi gồm 10 nhánh thể loại"
                  onClick={() => {
                    playSoftTap('tap');
                    setIsZoomed((prev) => !prev);
                  }}
                  className={`rounded-2xl border border-[#D4AF37]/35 shadow-[0_14px_42px_rgba(0,0,0,0.85)] cursor-zoom-in transition-all ${
                    isZoomed
                      ? 'w-full h-auto cursor-zoom-out'
                      : 'max-h-[64vh] sm:max-h-[68vh] w-auto max-w-full object-contain'
                  }`}
                />
              </div>
            </div>

            {/* Thanh chọn nhanh 10 nhánh ngay dưới ảnh */}
            <div className="relative z-10 px-4 sm:px-6 py-3 border-t border-[#D4AF37]/25 bg-[#12101B]/95 shrink-0">
              <p className="text-[10.5px] uppercase tracking-wider text-[#D4AF37] mb-2">
                Chạm nhanh để mở thư mục tương ứng:
              </p>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {buckets.map(({ folder, totalCount }) => (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => {
                      playSoftTap('card');
                      onSelectFolderFromPoster(folder.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg bg-[#0B0B0F] border border-[#D4AF37]/35 text-[11px] text-[#F3E5AB] hover:border-[#F3E5AB] hover:bg-[#D4AF37]/15 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: folder.accentHex }}
                      className="w-2 h-2 rounded-full"
                    />
                    <span>{folder.name}</span>
                    <span className="text-[10px] text-[#B8B0A0] tabular-nums">({totalCount})</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface SerpentGgaiEditorModalProps {
  isOpen: boolean;
  characters: CharacterItem[];
  initialCharacter: CharacterItem | null;
  classificationMap: Record<string, CharacterFolderClassification>;
  onSaveCharacter: (char: CharacterItem, mode: 'create' | 'update') => void;
  onClose: () => void;
}

function slugifyId(name: string): string {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${base || 'ggai-char'}-${Date.now().toString(36).slice(-4)}`;
}

export const SerpentGgaiEditorModal: React.FC<SerpentGgaiEditorModalProps> = ({
  isOpen,
  characters,
  initialCharacter,
  onSaveCharacter,
  onClose,
}) => {
  const [mode, setMode] = useState<'create' | 'update'>('create');
  const [targetId, setTargetId] = useState<string>('');
  const [name, setName] = useState('');
  const [ggaiLink, setGgaiLink] = useState('');
  const [dokiLink, setDokiLink] = useState('');
  const [avatar, setAvatar] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadCharIntoForm = (char: CharacterItem) => {
    setTargetId(char.id);
    setName(char.name);
    setGgaiLink(char.ggaiLink || '');
    setDokiLink(char.dokiLink || '');
    setAvatar(char.avatar || '');
    setDescription(char.description || '');
    setTagsInput(char.tags.join(', '));
    setErrorMsg(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    if (initialCharacter) {
      setMode('update');
      loadCharIntoForm(initialCharacter);
    } else {
      setMode('create');
      setTargetId('');
      setName('');
      setGgaiLink('');
      setDokiLink('');
      setAvatar('');
      setDescription('');
      setTagsInput('BG, GGAI');
      setErrorMsg(null);
    }
  }, [isOpen, initialCharacter]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSoftTap('nav');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const parsedTags = useMemo(
    () =>
      tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t, i, arr) => t.length > 0 && arr.findIndex((x) => x.toLowerCase() === t.toLowerCase()) === i),
    [tagsInput]
  );

  const liveClassification = useMemo(
    () =>
      classifyCharacterToSerpentFolders({
        name,
        tags: parsedTags,
        description,
        ggaiLink,
      }),
    [name, parsedTags, description, ggaiLink]
  );

  const toggleSuggestedTag = (tag: string) => {
    playSoftTap('tap');
    const exists = parsedTags.some((t) => t.toLowerCase() === tag.toLowerCase());
    const nextTags = exists
      ? parsedTags.filter((t) => t.toLowerCase() !== tag.toLowerCase())
      : [...parsedTags, tag];
    setTagsInput(nextTags.join(', '));
  };

  const handleSwitchMode = (nextMode: 'create' | 'update') => {
    playSoftTap('tap');
    setMode(nextMode);
    setErrorMsg(null);
    if (nextMode === 'update') {
      const firstChar =
        characters.find((c) => Boolean(c.ggaiLink?.trim())) || characters[0];
      if (firstChar) {
        loadCharIntoForm(firstChar);
      }
    } else {
      setTargetId('');
      setName('');
      setGgaiLink('');
      setDokiLink('');
      setAvatar('');
      setDescription('');
      setTagsInput('BG, GGAI');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('Vui lòng nhập tên nhân vật trước khi lưu.');
      return;
    }

    const existing = mode === 'update' ? characters.find((c) => c.id === targetId) : undefined;
    const savedChar: CharacterItem = {
      id: existing ? existing.id : slugifyId(trimmedName),
      name: trimmedName,
      avatar: avatar.trim() || existing?.avatar || '',
      description:
        description.trim() ||
        existing?.description ||
        '“Nhân vật mới bước vào Ổ Rắn Lười Của Tần Nhi.”',
      tags: parsedTags.length > 0 ? parsedTags : ['GGAI'],
      ggaiLink: ggaiLink.trim(),
      dokiLink: dokiLink.trim(),
      backstory: existing?.backstory,
      firstMessage: existing?.firstMessage,
    };

    playSoftTap('card');
    onSaveCharacter(savedChar, mode);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="serpent-ggai-editor-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label="Thêm hoặc cập nhật nhân vật GGAI tự động phân loại"
          onClick={() => {
            playSoftTap('nav');
            onClose();
          }}
          className="fixed inset-0 z-[72] flex items-center justify-center p-2.5 sm:p-5 bg-[#040407]/88 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="has-serpent-frame relative w-full max-w-[680px] max-h-[92vh] rounded-[24px] bg-[#12111A]/96 border border-transparent shadow-[0_24px_80px_rgba(0,0,0,0.94)] flex flex-col overflow-hidden"
          >
            <SerpentBorderFrame variant="modal" />

            {/* Header */}
            <div className="relative z-10 px-4 sm:px-6 py-4 border-b border-[#D4AF37]/25 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <p className="text-[10.5px] tracking-widest uppercase text-[#D4AF37]">
                  ✦ Tự Động Phân Loại Menu 10 Nhánh
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F3E5AB] truncate">
                  Thêm / Cập Nhật Nhân Vật GGAI
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  onClose();
                }}
                aria-label="Đóng trình thêm sửa GGAI"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0B0F] border border-[#D4AF37]/50 text-[#F3E5AB] hover:border-[#F3E5AB] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Nội dung biểu mẫu */}
            <form
              onSubmit={handleSubmit}
              className="relative z-10 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4"
            >
              {/* Chuyển chế độ Thêm mới / Cập nhật */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0B0B0F]/90 border border-[#D4AF37]/30">
                <button
                  type="button"
                  onClick={() => handleSwitchMode('create')}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    mode === 'create'
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] font-semibold'
                      : 'text-[#CFC8B8] hover:text-[#F3E5AB]'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thêm GGAI mới</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('update')}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    mode === 'update'
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] font-semibold'
                      : 'text-[#CFC8B8] hover:text-[#F3E5AB]'
                  }`}
                >
                  <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cập nhật có sẵn</span>
                </button>
              </div>

              {mode === 'update' && (
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#F3E5AB]">
                    Chọn nhân vật cần cập nhật GGAI / Tag
                  </span>
                  <select
                    value={targetId}
                    onChange={(e) => {
                      const chosen = characters.find((c) => c.id === e.target.value);
                      if (chosen) loadCharIntoForm(chosen);
                    }}
                    className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/40 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} {c.ggaiLink?.trim() ? '· [Có GGAI]' : '· [Chưa có GGAI]'}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#F3E5AB]">Tên nhân vật *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="VD: Cố Dạ Lam — 顾夜岚"
                    className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/35 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#F3E5AB]">Link GGAI</span>
                  <input
                    type="url"
                    value={ggaiLink}
                    onChange={(e) => setGgaiLink(e.target.value)}
                    placeholder="https://aistudio.google.com/..."
                    className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/35 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#B8B0A0]">Link DokiChat (tuỳ chọn)</span>
                  <input
                    type="url"
                    value={dokiLink}
                    onChange={(e) => setDokiLink(e.target.value)}
                    placeholder="https://www.dokichat.club/..."
                    className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/30 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#B8B0A0]">Link ảnh đại diện (tuỳ chọn)</span>
                  <input
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    placeholder="/assets/avatars/... hoặc https://..."
                    className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/30 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#F3E5AB] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Tag thể loại (cách nhau bởi dấu phẩy)</span>
                </span>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="VD: BG, Ngược, TXVT, Chiếm hữu, Vampire..."
                  className="w-full min-h-[42px] rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/35 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37]"
                />
              </label>

              {/* Gắn nhanh tag theo 10 nhánh Menu */}
              <div className="space-y-1.5">
                <p className="text-[11px] text-[#B8B0A0]">
                  Chạm nhanh tag chuẩn của 10 nhánh Menu để tự động phân loại:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SERPENT_MENU_FOLDERS.map((folder) => {
                    const primaryTag = folder.quickTags[0];
                    const selected = parsedTags.some(
                      (t) => t.toLowerCase() === primaryTag.toLowerCase()
                    );
                    return (
                      <button
                        key={folder.id}
                        type="button"
                        onClick={() => toggleSuggestedTag(primaryTag)}
                        className={`inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#D4AF37] border-[#F3E5AB] text-[#0B0B0F] font-semibold'
                            : 'bg-[#0B0B0F] border-[#D4AF37]/30 text-[#DCD4C6] hover:border-[#D4AF37]/75'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3 shrink-0" aria-hidden="true" />}
                        <span>{primaryTag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#B8B0A0]">Câu thoại / Mô tả ngắn</span>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="“Câu thoại ấn tượng của nhân vật...”"
                  className="w-full rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/30 px-3 py-2 text-base sm:text-sm text-[#F5EFE0] placeholder:text-[#7E776B] focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </label>

              {/* Xem trước kết quả tự động phân loại vào 10 thư mục */}
              <div className="rounded-2xl bg-[#0B0B0F]/88 border border-[#D4AF37]/40 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#F3E5AB] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Kết quả tự động phân loại theo Menu:</span>
                  </p>
                  <span
                    className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md ${
                      liveClassification.isGgai
                        ? 'bg-[#D4AF37]/20 text-[#F3E5AB] border border-[#D4AF37]/45'
                        : 'bg-white/5 text-[#9E978B]'
                    }`}
                  >
                    {liveClassification.isGgai ? 'Đã gắn link GGAI' : 'Chưa gắn link GGAI'}
                  </span>
                </div>

                {liveClassification.folderIds.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {liveClassification.folderIds.map((fId) => {
                      const folder = SERPENT_FOLDER_MAP[fId];
                      const reasons = liveClassification.matchedReasons[fId] || [];
                      return (
                        <div
                          key={fId}
                          style={{ borderColor: `${folder.accentHex}70` }}
                          className="rounded-lg bg-[#161322] border px-2.5 py-1.5 text-[11px]"
                        >
                          <p className="font-semibold text-[#F5EFE0]">
                            {folder.name}{' '}
                            <span style={{ color: folder.accentHex }}>({folder.genreLabel})</span>
                          </p>
                          {reasons.length > 0 && (
                            <p className="text-[10px] text-[#B8B0A0] mt-0.5">
                              Khớp: {reasons.join(' · ')}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#B8B0A0]">
                    Chưa khớp nhánh Menu nào — hãy thêm tag thể loại (VD: Ngược, Ngọt, Cổ Trang,
                    Âu Cổ, Vampire, TXVT, Hồng Hài Nhi...) hoặc từ khoá vào mô tả/link GGAI.
                  </p>
                )}
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs text-rose-300 font-medium">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#D4AF37]/20">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('nav');
                    onClose();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/35 text-xs font-medium text-[#DCD4C6] hover:text-[#F3E5AB] cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="shimmer-gold-btn min-h-[40px] px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] text-xs font-semibold hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  {mode === 'create' ? 'Lưu & Phân Loại Ngay' : 'Cập Nhật & Phân Loại Lại'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
