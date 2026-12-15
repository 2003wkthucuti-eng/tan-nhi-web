import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  PencilLine,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import type { CharacterItem } from '../App';
import {
  resolveSystemCommandText,
  SYSTEM_COMMAND_CATEGORIES,
  SYSTEM_COMMAND_CATEGORY_MAP,
  type SystemCommandCategoryId,
  type SystemCommandItem,
} from '../data/systemCommands';
import { playSoftTap } from '../utils/soundEffects';
import { GoldenStardust } from './GoldenStardust';
import { SerpentBorderFrame } from './SerpentBorderFrame';

export interface SystemCommandsModalProps {
  isOpen: boolean;
  commands: SystemCommandItem[];
  characters: CharacterItem[];
  initialCharName?: string;
  hasInSessionEdits: boolean;
  onAddCommand: (draft: {
    categoryId: SystemCommandCategoryId;
    title: string;
    content: string;
  }) => void;
  onUpdateCommand: (
    id: string,
    draft: {
      categoryId: SystemCommandCategoryId;
      title: string;
      content: string;
    }
  ) => void;
  onResetCommands: () => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | SystemCommandCategoryId;

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback sang execCommand trong môi trường iframe hạn chế clipboard API
    }
  }

  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

function getCharacterPrimaryName(name: string): string {
  return name.split(/\s+[—-]\s+/)[0].trim() || name.trim();
}

function renderHighlightedCommand(text: string, activeCharName: string): React.ReactNode {
  const token = activeCharName.trim() || '[Tên Char]';
  if (!token) return text;

  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.toLowerCase() === token.toLowerCase()) {
      return (
        <span
          key={`${index}-${part}`}
          className="px-1 py-[1px] rounded bg-[#D4AF37]/20 text-[#F3E5AB] font-semibold"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={`${index}-${part}`}>{part}</React.Fragment>;
  });
}

export const SystemCommandsModal: React.FC<SystemCommandsModalProps> = ({
  isOpen,
  commands,
  characters,
  initialCharName = '',
  hasInSessionEdits,
  onAddCommand,
  onUpdateCommand,
  onResetCommands,
  onClose,
}) => {
  const [charNameInput, setCharNameInput] = useState(initialCharName);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // State form quản lý thêm / sửa lệnh mẫu của chủ web (chỉ trong phiên, không localStorage)
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingCommandId, setEditingCommandId] = useState<string | null>(null);
  const [formCategoryId, setFormCategoryId] = useState<SystemCommandCategoryId>('ooc');
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [managerNotice, setManagerNotice] = useState<string | null>(null);

  const copiedTimerRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setCharNameInput(initialCharName);
  }, [isOpen, initialCharName]);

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

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const characterNameOptions = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of characters) {
      const primary = getCharacterPrimaryName(item.name);
      if (primary && !seen.has(primary)) {
        seen.add(primary);
        list.push(primary);
      }
    }
    return list;
  }, [characters]);

  const categoryCounts = useMemo(() => {
    const map: Record<SystemCommandCategoryId, number> = {
      ooc: 0,
      repetition: 0,
      context: 0,
      godmodding: 0,
      pacing: 0,
      reset: 0,
    };
    for (const cmd of commands) {
      map[cmd.categoryId] += 1;
    }
    return map;
  }, [commands]);

  const filteredCommands = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    return commands.filter((cmd) => {
      if (selectedCategory !== 'all' && cmd.categoryId !== selectedCategory) {
        return false;
      }
      if (!kw) return true;
      const catLabel = SYSTEM_COMMAND_CATEGORY_MAP[cmd.categoryId].label.toLowerCase();
      const resolved = resolveSystemCommandText(cmd.content, charNameInput).toLowerCase();
      return (
        cmd.title.toLowerCase().includes(kw) ||
        cmd.content.toLowerCase().includes(kw) ||
        resolved.includes(kw) ||
        catLabel.includes(kw)
      );
    });
  }, [commands, selectedCategory, searchKeyword, charNameInput]);

  const showTransientNotice = (message: string) => {
    setManagerNotice(message);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setManagerNotice(null);
    }, 2600);
  };

  const handleCopyCommand = async (cmd: SystemCommandItem) => {
    const textToCopy = resolveSystemCommandText(cmd.content, charNameInput);
    const ok = await copyTextWithFallback(textToCopy);
    if (!ok) {
      showTransientNotice('Trình duyệt đang chặn copy tự động, bạn hãy bôi đen đoạn lệnh nhé.');
      return;
    }

    playSoftTap('card');
    setCopiedId(cmd.id);
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === cmd.id ? null : prev));
    }, 2200);
  };

  const openCreateForm = () => {
    playSoftTap('tap');
    setEditingCommandId(null);
    setFormCategoryId(selectedCategory === 'all' ? 'ooc' : selectedCategory);
    setFormTitle('');
    setFormContent('(System: [Tên Char] ...)');
    setFormError(null);
    setIsEditorOpen(true);
    window.setTimeout(() => {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      titleInputRef.current?.focus();
    }, 60);
  };

  const openEditForm = (cmd: SystemCommandItem) => {
    playSoftTap('tap');
    setEditingCommandId(cmd.id);
    setFormCategoryId(cmd.categoryId);
    setFormTitle(cmd.title);
    setFormContent(cmd.content);
    setFormError(null);
    setIsEditorOpen(true);
    window.setTimeout(() => {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      titleInputRef.current?.focus();
    }, 60);
  };

  const handleCloseForm = () => {
    playSoftTap('nav');
    setIsEditorOpen(false);
    setEditingCommandId(null);
    setFormError(null);
  };

  const handleInsertCharToken = () => {
    playSoftTap('tap');
    setFormContent((prev) => {
      const trimmedEnd = prev.trimEnd();
      if (!trimmedEnd) return '[Tên Char]';
      return `${trimmedEnd} [Tên Char]`;
    });
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = formTitle.trim();
    const cleanContent = formContent.trim();

    if (!cleanTitle) {
      setFormError('Vui lòng nhập tiêu đề ngắn cho lệnh mẫu.');
      return;
    }
    if (!cleanContent) {
      setFormError('Vui lòng nhập nội dung lệnh System.');
      return;
    }

    playSoftTap('card');
    if (editingCommandId) {
      onUpdateCommand(editingCommandId, {
        categoryId: formCategoryId,
        title: cleanTitle,
        content: cleanContent,
      });
      showTransientNotice('Đã cập nhật lệnh mẫu trong phiên hiện tại.');
    } else {
      onAddCommand({
        categoryId: formCategoryId,
        title: cleanTitle,
        content: cleanContent,
      });
      setSelectedCategory(formCategoryId);
      showTransientNotice('Đã thêm lệnh mẫu mới vào danh mục.');
    }

    setIsEditorOpen(false);
    setEditingCommandId(null);
    setFormError(null);
  };

  const trimmedCharName = charNameInput.trim();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="system-commands-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="system-commands-modal-title"
          onClick={() => {
            playSoftTap('nav');
            onClose();
          }}
          className="fixed inset-0 z-[72] flex items-center justify-center p-2 sm:p-5 bg-[#040407]/88 backdrop-blur-md"
        >
          <GoldenStardust className="z-0 opacity-85" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="has-serpent-frame relative z-10 w-full max-w-[820px] max-h-[90vh] flex flex-col overflow-hidden rounded-[24px] sm:rounded-[26px] bg-gradient-to-b from-[#161520] via-[#0E0E15] to-[#13111B] border border-transparent shadow-[0_26px_80px_rgba(0,0,0,0.94),0_0_42px_rgba(212,175,55,0.24)]"
          >
            <SerpentBorderFrame variant="modal" />

            {/* Header */}
            <div className="relative z-10 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#D4AF37]/25 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center shrink-0">
                  <Terminal className="w-4 h-4 text-[#F3E5AB]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="system-commands-modal-title"
                    className="font-display text-lg sm:text-xl font-semibold text-[#F3E5AB] leading-tight truncate"
                  >
                    Danh mục Lệnh System (Fix Lỗi Char)
                  </h2>
                  <p className="text-[11px] text-[#B8B0A0] truncate">
                    Copy 1 chạm để sửa OOC, lặp chữ, quên bối cảnh hoặc viết thay User
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  onClose();
                }}
                aria-label="Đóng danh mục lệnh System"
                className="w-9 h-9 rounded-full bg-[#0B0B0F]/95 border border-[#D4AF37]/45 text-[#F3E5AB] inline-flex items-center justify-center hover:border-[#F3E5AB] hover:bg-[#D4AF37]/15 active:scale-95 transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Khu điều khiển cố định: Điền [Tên Char] + Lọc + Quản lý */}
            <div className="relative z-10 px-4 sm:px-6 py-3 border-b border-[#D4AF37]/18 bg-[#0B0B0F]/60 space-y-2.5 shrink-0">
              {/* Hàng 1: Điền nhanh [Tên Char] & chọn char nhanh */}
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2">
                <div className="relative flex items-center min-w-0">
                  <UserCheck
                    className="w-4 h-4 text-[#D4AF37] absolute left-3 pointer-events-none shrink-0"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={charNameInput}
                    onChange={(e) => setCharNameInput(e.target.value)}
                    placeholder="Điền nhanh [Tên Char] (vd: Hứa Đình Uyên)..."
                    aria-label="Điền nhanh tên nhân vật để tự động chèn vào lệnh"
                    className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-xl bg-[#13121B] border border-[#D4AF37]/40 text-xs sm:text-[13px] text-[#F5EFE0] placeholder:text-[#8E877A] focus:outline-none focus:border-[#F3E5AB] focus:ring-1 focus:ring-[#D4AF37]/60"
                  />
                  {charNameInput && (
                    <button
                      type="button"
                      onClick={() => {
                        playSoftTap('tap');
                        setCharNameInput('');
                      }}
                      aria-label="Xóa tên nhân vật đang điền"
                      className="absolute right-2 w-6 h-6 rounded-full text-[#B8B0A0] hover:text-[#F3E5AB] hover:bg-[#D4AF37]/15 inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <select
                  value={characterNameOptions.includes(trimmedCharName) ? trimmedCharName : ''}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    playSoftTap('tap');
                    setCharNameInput(e.target.value);
                  }}
                  aria-label="Chọn nhanh nhân vật có sẵn"
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#13121B] border border-[#D4AF37]/35 text-xs text-[#F3E5AB] focus:outline-none focus:border-[#F3E5AB] cursor-pointer"
                >
                  <option value="">Chọn nhanh từ danh sách char...</option>
                  {characterNameOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <p className="text-[#B8B0A0]">
                  {trimmedCharName ? (
                    <>
                      Đang tự động thay{' '}
                      <span className="text-[#F3E5AB] font-semibold">[Tên Char]</span> →{' '}
                      <span className="text-[#F3E5AB] font-semibold">{trimmedCharName}</span>
                    </>
                  ) : (
                    <>
                      Để trống sẽ giữ nguyên <span className="text-[#F3E5AB]">[Tên Char]</span>{' '}
                      trong lệnh
                    </>
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  {hasInSessionEdits && (
                    <button
                      type="button"
                      onClick={() => {
                        playSoftTap('nav');
                        onResetCommands();
                        showTransientNotice('Đã khôi phục bộ lệnh mẫu mặc định.');
                      }}
                      className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg bg-[#14131E] border border-[#D4AF37]/35 text-[11px] font-medium text-[#DCD4C6] hover:text-[#F3E5AB] hover:border-[#D4AF37] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>Khôi phục mặc định</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={openCreateForm}
                    className="inline-flex items-center gap-1 min-h-[30px] px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] text-[11px] font-semibold hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.4] shrink-0" aria-hidden="true" />
                    <span>Thêm lệnh mẫu</span>
                  </button>
                </div>
              </div>

              {/* Hàng 2: Tìm kiếm nhanh + Bộ lọc 6 nhóm lỗi */}
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-[#B8B0A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  placeholder="Tìm lệnh theo từ khóa (OOC, lặp từ, bối cảnh, độ dài...)"
                  aria-label="Tìm kiếm lệnh System"
                  className="w-full min-h-[34px] pl-8 pr-7 py-1 rounded-lg bg-[#12111A] border border-[#D4AF37]/25 text-xs text-[#F5EFE0] placeholder:text-[#8E877A] focus:outline-none focus:border-[#D4AF37]/70"
                />
                {searchKeyword && (
                  <button
                    type="button"
                    onClick={() => setSearchKeyword('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#B8B0A0] hover:text-[#F3E5AB] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Nhóm lỗi char">
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === 'all'}
                  onClick={() => {
                    playSoftTap('tap');
                    setSelectedCategory('all');
                  }}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#D4AF37] border-[#F3E5AB] text-[#0B0B0F] font-semibold'
                      : 'bg-[#12121A] border-[#D4AF37]/30 text-[#DCD4C6] hover:border-[#D4AF37]/70'
                  }`}
                >
                  Tất cả ({commands.length})
                </button>

                {SYSTEM_COMMAND_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        playSoftTap('tap');
                        setSelectedCategory(cat.id);
                      }}
                      style={{
                        borderColor: active ? cat.accentHex : `${cat.accentHex}38`,
                      }}
                      className={`inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#211C2F] text-[#F3E5AB] font-semibold shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                          : 'bg-[#12121A] text-[#DCD4C6] hover:bg-[#181623]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: cat.accentHex }}
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                      />
                      <span>
                        {cat.shortLabel} ({categoryCounts[cat.id]})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nội dung cuộn: Form quản lý (nếu đang mở) + Danh sách thẻ lệnh */}
            <div
              ref={scrollContainerRef}
              className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-6 space-y-3.5"
            >
              {managerNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl bg-[#D4AF37]/15 border border-[#F3E5AB]/55 px-3.5 py-2 text-xs font-medium text-[#F3E5AB] flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{managerNotice}</span>
                </div>
              )}

              {/* Form Thêm / Sửa lệnh mẫu dành cho chủ web */}
              {isEditorOpen && (
                <form
                  onSubmit={handleSubmitForm}
                  className="rounded-2xl bg-[#13121E]/95 border border-[#D4AF37]/55 p-4 space-y-3 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PencilLine className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-base font-semibold text-[#F3E5AB]">
                        {editingCommandId ? 'Chỉnh sửa lệnh mẫu' : 'Thêm lệnh System mới'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleCloseForm}
                      aria-label="Đóng biểu mẫu quản lý lệnh"
                      className="w-7 h-7 rounded-full text-[#B8B0A0] hover:text-[#F3E5AB] hover:bg-[#D4AF37]/15 inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#D4AF37]">
                        Nhóm lỗi phân loại
                      </span>
                      <select
                        value={formCategoryId}
                        onChange={(e) =>
                          setFormCategoryId(e.target.value as SystemCommandCategoryId)
                        }
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/40 text-xs text-[#F5EFE0] focus:outline-none focus:border-[#F3E5AB]"
                      >
                        {SYSTEM_COMMAND_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#D4AF37]">
                        Tiêu đề lệnh mẫu
                      </span>
                      <input
                        ref={titleInputRef}
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Ví dụ: Chặn char bẻ cua OOC..."
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/40 text-xs text-[#F5EFE0] placeholder:text-[#8E877A] focus:outline-none focus:border-[#F3E5AB]"
                      />
                    </label>
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#D4AF37]">
                        Nội dung lệnh System (dùng [Tên Char] để tự thay tên)
                      </span>
                      <button
                        type="button"
                        onClick={handleInsertCharToken}
                        className="px-2 py-0.5 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[10.5px] font-medium text-[#F3E5AB] hover:bg-[#D4AF37]/25 cursor-pointer"
                      >
                        + Chèn [Tên Char]
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      placeholder="(System: Hãy giữ [Tên Char] đúng thiết lập gốc...)"
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/40 text-xs sm:text-[13px] leading-relaxed text-[#F5EFE0] placeholder:text-[#8E877A] focus:outline-none focus:border-[#F3E5AB] resize-y"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-[#FCA5A5] font-medium">{formError}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-[10.5px] text-[#8E877A]">
                      Cập nhật tức thì trong phiên hiện tại (không dùng localStorage).
                    </span>
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={handleCloseForm}
                        className="min-h-[34px] px-3 py-1.5 rounded-xl bg-[#0B0B0F] border border-[#D4AF37]/30 text-xs text-[#CFC8B8] hover:text-[#F3E5AB] cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="min-h-[34px] px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] text-[#0B0B0F] text-xs font-semibold hover:brightness-110 cursor-pointer"
                      >
                        {editingCommandId ? 'Cập nhật lệnh' : 'Lưu lệnh mới'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Mô tả nhóm đang lọc */}
              {selectedCategory !== 'all' && (
                <div className="rounded-xl bg-[#0B0B0F]/65 border border-[#D4AF37]/20 px-3.5 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p
                      style={{ color: SYSTEM_COMMAND_CATEGORY_MAP[selectedCategory].accentHex }}
                      className="text-xs font-semibold"
                    >
                      {SYSTEM_COMMAND_CATEGORY_MAP[selectedCategory].label}
                    </p>
                    <p className="text-[11px] text-[#B8B0A0]">
                      {SYSTEM_COMMAND_CATEGORY_MAP[selectedCategory].description}
                    </p>
                  </div>
                </div>
              )}

              {/* Danh sách thẻ lệnh */}
              {filteredCommands.length === 0 ? (
                <div className="rounded-2xl bg-[#0B0B0F]/70 border border-[#D4AF37]/25 p-6 text-center space-y-2">
                  <p className="text-sm font-medium text-[#F3E5AB]">
                    Không tìm thấy lệnh System phù hợp
                  </p>
                  <p className="text-xs text-[#B8B0A0]">
                    Hãy thử đổi nhóm lỗi, xóa từ khóa tìm kiếm hoặc bấm &ldquo;Thêm lệnh mẫu&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredCommands.map((cmd) => {
                    const cat = SYSTEM_COMMAND_CATEGORY_MAP[cmd.categoryId];
                    const resolvedText = resolveSystemCommandText(cmd.content, charNameInput);
                    const isCopied = copiedId === cmd.id;

                    return (
                      <article
                        key={cmd.id}
                        className="rounded-2xl bg-[#0B0B0F]/82 border border-[#D4AF37]/28 hover:border-[#D4AF37]/55 transition-colors p-3.5 sm:p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                style={{
                                  borderColor: `${cat.accentHex}55`,
                                  color: cat.accentHex,
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#161422] border text-[10px] font-semibold"
                              >
                                <span
                                  aria-hidden="true"
                                  style={{ backgroundColor: cat.accentHex }}
                                  className="w-1.5 h-1.5 rounded-full"
                                />
                                <span>{cat.label}</span>
                              </span>

                              {cmd.isCustom && (
                                <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[10px] font-medium text-[#F3E5AB]">
                                  Mẫu tùy chỉnh
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-[15px] sm:text-base font-semibold text-[#F5EFE0] leading-snug">
                              {cmd.title}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEditForm(cmd)}
                              title="Chỉnh sửa lệnh mẫu này"
                              className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-xl bg-[#14131E] border border-[#D4AF37]/30 text-[11px] font-medium text-[#CFC8B8] hover:text-[#F3E5AB] hover:border-[#D4AF37]/70 transition-all cursor-pointer"
                            >
                              <PencilLine className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Sửa</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                void handleCopyCommand(cmd);
                              }}
                              className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                                isCopied
                                  ? 'bg-[#1F5E43] border-[#6EE7B7] text-[#ECFDF5] shadow-[0_0_16px_rgba(110,231,183,0.28)]'
                                  : 'bg-gradient-to-r from-[#D4AF37] to-[#E6C86E] border-[#F3E5AB] text-[#0B0B0F] hover:brightness-110'
                              }`}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" aria-hidden="true" />
                                  <span>Đã copy</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>Sao chép</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#14131D]/95 border border-[#D4AF37]/20 px-3 py-2.5 text-xs sm:text-[13px] text-[#E5DEC9] leading-relaxed break-words select-all">
                          {renderHighlightedCommand(resolvedText, charNameInput)}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
