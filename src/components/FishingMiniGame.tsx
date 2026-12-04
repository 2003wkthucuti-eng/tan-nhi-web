import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Anchor,
  Backpack,
  Check,
  Coins,
  Heart,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  FISH_RARITY_META,
  FISHING_BAITS,
  FISHING_RODS,
  rollFishingCatch,
  type CaughtFishItem,
  type FishRarity,
  type FishingSessionState,
  type FishingSpriteKind,
} from '../data/fishingGameData';
import {
  playFishingBiteAlert,
  playFishingCastSound,
  playFishingCatchChime,
  playFishingSellChime,
  playSoftTap,
} from '../utils/soundEffects';
import { SerpentBorderFrame } from './SerpentBorderFrame';

interface FishingMiniGameProps {
  fishingState: FishingSessionState;
  onUpdateFishingState: React.Dispatch<React.SetStateAction<FishingSessionState>>;
  onFishingActivity?: () => void;
}

type FishingTab = 'lake' | 'shop' | 'backpack';
type ShopSubTab = 'rods' | 'baits';
type CastPhase = 'idle' | 'waiting' | 'biting' | 'caught' | 'missed';
type BackpackFilter = 'all' | 'favorite' | FishRarity;

const FishEmblemSvg: React.FC<{
  sprite: FishingSpriteKind;
  accentHex: string;
  size?: number;
}> = ({ sprite, accentHex, size = 44 }) => {
  if (
    sprite === 'slipper' ||
    sprite === 'can' ||
    sprite === 'bag' ||
    sprite === 'twig' ||
    sprite === 'boot'
  ) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="20" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.38)" strokeWidth="1.2" />
        {sprite === 'slipper' && (
          <>
            <path
              d="M17 14C20 10 28 11 30 17C32 23 31 33 27 36C23 39 17 37 16 32C15 26 14 18 17 14Z"
              fill="#64748B"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <path d="M16 22C20 19 26 19 30 22" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
            <path d="M21 15L24 19" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}
        {sprite === 'can' && (
          <>
            <rect x="16" y="13" width="16" height="22" rx="3" fill="#64748B" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M16 19L21 21L16 25" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
            <ellipse cx="24" cy="13" rx="8" ry="2.2" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1.2" />
          </>
        )}
        {sprite === 'bag' && (
          <>
            <path
              d="M17 15C17 12 20 12 20 15V18H28V15C28 12 31 12 31 15V20L34 34H14L17 20V15Z"
              fill="rgba(203,213,225,0.28)"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M19 25C22 27 26 24 29 27" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" />
          </>
        )}
        {sprite === 'twig' && (
          <>
            <path
              d="M13 33L25 22L35 15"
              stroke="#94A3B8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M22 25L19 16M27 21L33 24"
              stroke="#CBD5E1"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}
        {sprite === 'boot' && (
          <>
            <path
              d="M17 13H26V26L34 29V34H16V13Z"
              fill="#475569"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M16 32H34" stroke="#94A3B8" strokeWidth="2" />
          </>
        )}
      </svg>
    );
  }

  const isSerpentOrDragon =
    sprite === 'moon-dragon' ||
    sprite === 'white-serpent' ||
    sprite === 'ancient-serpent' ||
    sprite === 'abyss-leviathan' ||
    sprite === 'emperor-serpent';

  const isJellyfish = sprite === 'jellyfish';
  const isSeahorse = sprite === 'seahorse';
  const isShrimp = sprite === 'shrimp';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        fill={`${accentHex}1E`}
        stroke={`${accentHex}66`}
        strokeWidth="1.2"
      />
      {isJellyfish && (
        <>
          <path
            d="M14 23C14 16 18.5 12 24 12C29.5 12 34 16 34 23C30 24.5 18 24.5 14 23Z"
            fill={`${accentHex}55`}
            stroke={accentHex}
            strokeWidth="1.6"
          />
          <path
            d="M18 24C17 29 19 32 17 36M22 25C22 30 20 33 22 37M26 25C26 30 28 33 26 37M30 24C31 29 29 32 31 36"
            stroke={accentHex}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
      {isSeahorse && (
        <>
          <path
            d="M25 11C29 11 31 14 31 17C31 20 27 21 27 24C27 27 30 30 28 34C26 37 22 36 22 33C22 31 24 30 25 32"
            stroke={accentHex}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M29 14L34 15L30 17" fill={accentHex} />
          <path d="M22 20L17 18L19 25L23 24" fill={`${accentHex}66`} stroke={accentHex} strokeWidth="1.2" />
          <circle cx="28" cy="14.5" r="1.2" fill="#09070F" />
        </>
      )}
      {isShrimp && (
        <>
          <path
            d="M32 17C25 14 16 18 15 25C14 31 19 35 25 35"
            stroke={accentHex}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M31 17L36 12M32 18L37 16" stroke={accentHex} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M25 35L21 38L23 32" fill={accentHex} />
          <circle cx="29" cy="17.5" r="1.2" fill="#09070F" />
        </>
      )}
      {isSerpentOrDragon && (
        <>
          <path
            d="M11 29C14 21 19 21 22 26C25 31 30 30 33 22C34 19 36 18 38 19"
            stroke={accentHex}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path d="M33 17L35 12L37 17" fill={accentHex} opacity="0.85" />
          <path d="M11 29L8 25M11 29L9 34" stroke={accentHex} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="35.5" cy="19.5" r="1.3" fill="#09070F" />
        </>
      )}
      {!isJellyfish && !isSeahorse && !isShrimp && !isSerpentOrDragon && (
        <>
          <path
            d="M14 24C18 16 28 15 35 24C28 33 18 32 14 24Z"
            fill={`${accentHex}44`}
            stroke={accentHex}
            strokeWidth="1.6"
          />
          <path
            d="M14 24L8 18V30L14 24Z"
            fill={`${accentHex}66`}
            stroke={accentHex}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M22 17L25 12L28 18" fill={`${accentHex}55`} stroke={accentHex} strokeWidth="1.2" />
          <circle cx="29.5" cy="22.5" r="1.4" fill="#EBE5F6" />
          <circle cx="29.5" cy="22.5" r="0.7" fill="#09070F" />
        </>
      )}
    </svg>
  );
};

export const FishingMiniGame: React.FC<FishingMiniGameProps> = ({
  fishingState,
  onUpdateFishingState,
  onFishingActivity,
}) => {
  const [activeTab, setActiveTab] = useState<FishingTab>('lake');
  const [shopSubTab, setShopSubTab] = useState<ShopSubTab>('rods');
  const [backpackFilter, setBackpackFilter] = useState<BackpackFilter>('all');

  const [castPhase, setCastPhase] = useState<CastPhase>('idle');
  const [statusMessage, setStatusMessage] = useState<string>(
    'Chọn mồi nếu muốn, rồi thả cần xuống mặt hồ ánh trăng để câu cá.'
  );
  const [latestCatch, setLatestCatch] = useState<CaughtFishItem | null>(null);
  const [biteTimeLeftPct, setBiteTimeLeftPct] = useState<number>(100);
  const [shopFeedback, setShopFeedback] = useState<string | null>(null);
  const [sellFeedback, setSellFeedback] = useState<string | null>(null);

  const waitTimerRef = useRef<number | null>(null);
  const biteDeadlineTimerRef = useRef<number | null>(null);
  const biteTickIntervalRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  const equippedRod = useMemo(
    () => FISHING_RODS.find((r) => r.id === fishingState.equippedRodId) || FISHING_RODS[0],
    [fishingState.equippedRodId]
  );

  const activeBait = useMemo(() => {
    if (!fishingState.equippedBaitId) return null;
    const usesLeft = fishingState.baitInventory[fishingState.equippedBaitId] ?? 0;
    if (usesLeft <= 0) return null;
    return FISHING_BAITS.find((b) => b.id === fishingState.equippedBaitId) || null;
  }, [fishingState.equippedBaitId, fishingState.baitInventory]);

  const activeBaitUses = activeBait
    ? fishingState.baitInventory[activeBait.id] ?? 0
    : 0;

  const clearCastTimers = useCallback(() => {
    if (waitTimerRef.current) {
      window.clearTimeout(waitTimerRef.current);
      waitTimerRef.current = null;
    }
    if (biteDeadlineTimerRef.current) {
      window.clearTimeout(biteDeadlineTimerRef.current);
      biteDeadlineTimerRef.current = null;
    }
    if (biteTickIntervalRef.current) {
      window.clearInterval(biteTickIntervalRef.current);
      biteTickIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearCastTimers();
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, [clearCastTimers]);

  const showShopNotice = (msg: string) => {
    setShopFeedback(msg);
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setShopFeedback(null);
    }, 3400);
  };

  // --- Thả cần câu ---
  const handleCastLine = useCallback(() => {
    if (castPhase === 'waiting' || castPhase === 'biting') return;

    clearCastTimers();
    playFishingCastSound();
    onFishingActivity?.();
    setLatestCatch(null);
    setBiteTimeLeftPct(100);
    setCastPhase('waiting');
    setStatusMessage('Phao đã chạm mặt nước... hãy lặng lẽ đợi cá cắn câu.');

    const baseWait = 1550 + Math.random() * 1950;
    const waitMs = Math.max(950, baseWait - equippedRod.waitReductionMs);

    waitTimerRef.current = window.setTimeout(() => {
      setCastPhase('biting');
      setStatusMessage('Cá đã cắn câu! Chạm "Kéo Cần Ngay!" hoặc chạm mặt hồ trước khi phao chìm.');
      playFishingBiteAlert();

      const windowMs = equippedRod.biteWindowMs;
      const startedAt = Date.now();
      setBiteTimeLeftPct(100);

      biteTickIntervalRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startedAt;
        const pct = Math.max(0, 100 - (elapsed / windowMs) * 100);
        setBiteTimeLeftPct(pct);
      }, 45);

      biteDeadlineTimerRef.current = window.setTimeout(() => {
        clearCastTimers();
        setBiteTimeLeftPct(0);
        setCastPhase('missed');
        setStatusMessage('Cá vừa vùng tuột khỏi lưỡi câu mất rồi! Thả cần lại nhé.');
      }, windowMs);
    }, waitMs);
  }, [castPhase, clearCastTimers, equippedRod, onFishingActivity]);

  // --- Kéo cần ---
  const handleReelLine = useCallback(() => {
    if (castPhase === 'waiting') {
      // Giật sớm khi chưa có cá cắn (không trừ mồi)
      clearCastTimers();
      playSoftTap('nav');
      setCastPhase('idle');
      setStatusMessage('Phập! Bạn giật sớm quá khi phao chưa kịp chìm — thử thả lại nhé.');
      return;
    }

    if (castPhase !== 'biting') return;

    clearCastTimers();
    const usedBait = activeBait;
    const caughtItem = rollFishingCatch(equippedRod, usedBait);
    playFishingCatchChime(caughtItem.rarity);

    onUpdateFishingState((prev) => {
      const nextBaits = { ...prev.baitInventory };
      let nextEquippedBaitId = prev.equippedBaitId;
      if (usedBait && (nextBaits[usedBait.id] ?? 0) > 0) {
        const remaining = (nextBaits[usedBait.id] ?? 1) - 1;
        nextBaits[usedBait.id] = Math.max(0, remaining);
        if (remaining <= 0) {
          nextEquippedBaitId = null;
        }
      }

      return {
        ...prev,
        baitInventory: nextBaits,
        equippedBaitId: nextEquippedBaitId,
        backpack: [caughtItem, ...prev.backpack],
        totalCaughtCount: prev.totalCaughtCount + 1,
      };
    });

    setLatestCatch(caughtItem);
    setCastPhase('caught');
    const rarityLabel = FISH_RARITY_META[caughtItem.rarity].label;
    setStatusMessage(
      caughtItem.rarity === 'trash'
        ? `Kéo lên được món rác "${caughtItem.name}" ($${caughtItem.sellPrice}) và đã cất vào balo.`
        : `Trúng ${rarityLabel}: ${caughtItem.name} (${caughtItem.weightKg} kg · $${caughtItem.sellPrice})! Đã cất vào balo.`
    );
  }, [activeBait, castPhase, clearCastTimers, equippedRod, onUpdateFishingState]);

  // --- Bán lẻ 1 món / Bán ngay từ bảng kết quả ---
  const handleSellSingleItem = useCallback(
    (itemUid: string) => {
      const target = fishingState.backpack.find((i) => i.uid === itemUid);
      if (!target || target.isFavorite) return;

      playFishingSellChime();
      onUpdateFishingState((prev) => ({
        ...prev,
        money: prev.money + target.sellPrice,
        totalEarned: prev.totalEarned + target.sellPrice,
        backpack: prev.backpack.filter((i) => i.uid !== itemUid),
      }));

      setLatestCatch((prev) => (prev && prev.uid === itemUid ? null : prev));
      if (latestCatch && latestCatch.uid === itemUid) {
        setCastPhase('idle');
        setStatusMessage(
          `Đã bán nhanh ${target.name} thu về +$${target.sellPrice}! Thả cần tiếp nào.`
        );
      }
      setSellFeedback(`Đã bán "${target.name}" nhận +$${target.sellPrice}.`);
    },
    [fishingState.backpack, latestCatch, onUpdateFishingState]
  );

  // --- Bật / Tắt Yêu thích ---
  const handleToggleFavorite = useCallback(
    (itemUid: string) => {
      playSoftTap('tap');
      onUpdateFishingState((prev) => ({
        ...prev,
        backpack: prev.backpack.map((item) =>
          item.uid === itemUid ? { ...item, isFavorite: !item.isFavorite } : item
        ),
      }));
      setLatestCatch((prev) =>
        prev && prev.uid === itemUid ? { ...prev, isFavorite: !prev.isFavorite } : prev
      );
    },
    [onUpdateFishingState]
  );

  // --- Bán tất cả cá không đánh dấu Yêu thích ---
  const handleSellAllNonFavorite = useCallback(() => {
    const sellable = fishingState.backpack.filter((item) => !item.isFavorite);
    const keptFavorites = fishingState.backpack.filter((item) => item.isFavorite);

    if (sellable.length === 0) {
      playSoftTap('nav');
      setSellFeedback(
        keptFavorites.length > 0
          ? `Không có cá thường để bán — đã giữ lại an toàn ${keptFavorites.length} con Yêu thích.`
          : 'Balo hiện đang trống, hãy ra hồ câu thêm nhé.'
      );
      return;
    }

    const totalPayout = sellable.reduce((sum, item) => sum + item.sellPrice, 0);
    playFishingSellChime();

    onUpdateFishingState((prev) => ({
      ...prev,
      money: prev.money + totalPayout,
      totalEarned: prev.totalEarned + totalPayout,
      backpack: prev.backpack.filter((item) => item.isFavorite),
    }));

    setLatestCatch((prev) => {
      if (!prev) return null;
      return prev.isFavorite ? prev : null;
    });

    setSellFeedback(
      keptFavorites.length > 0
        ? `Đã bán ${sellable.length} cá/rác thu về +$${totalPayout}! Đã loại trừ & giữ lại an toàn ${keptFavorites.length} con Yêu thích.`
        : `Đã bán sạch ${sellable.length} cá/rác trong giỏ, thu về +$${totalPayout}!`
    );
  }, [fishingState.backpack, onUpdateFishingState]);

  // --- Mua hoặc Trang bị Cần Câu ---
  const handleRodAction = (rodId: string) => {
    const rod = FISHING_RODS.find((r) => r.id === rodId);
    if (!rod) return;

    const isOwned = fishingState.ownedRodIds.includes(rodId);
    if (isOwned) {
      playSoftTap('card');
      onUpdateFishingState((prev) => ({
        ...prev,
        equippedRodId: rodId,
      }));
      showShopNotice(`Đã trang bị ${rod.name}!`);
      return;
    }

    if (fishingState.money < rod.price) {
      playSoftTap('nav');
      showShopNotice(`Cần thêm $${rod.price - fishingState.money} để mua ${rod.name}.`);
      return;
    }

    playFishingSellChime();
    onUpdateFishingState((prev) => ({
      ...prev,
      money: prev.money - rod.price,
      ownedRodIds: [...prev.ownedRodIds, rodId],
      equippedRodId: rodId,
    }));
    showShopNotice(`Mua và trang bị thành công ${rod.name}!`);
  };

  // --- Mua hoặc Chọn Mồi Câu ---
  const handleBuyBait = (baitId: string) => {
    const bait = FISHING_BAITS.find((b) => b.id === baitId);
    if (!bait) return;

    if (fishingState.money < bait.price) {
      playSoftTap('nav');
      showShopNotice(`Cần thêm $${bait.price - fishingState.money} để mua ${bait.name}.`);
      return;
    }

    playFishingSellChime();
    onUpdateFishingState((prev) => ({
      ...prev,
      money: prev.money - bait.price,
      baitInventory: {
        ...prev.baitInventory,
        [baitId]: (prev.baitInventory[baitId] ?? 0) + bait.packUses,
      },
      equippedBaitId: baitId,
    }));
    showShopNotice(`Đã mua +${bait.packUses} lượt ${bait.name} và gắn lên lưỡi câu!`);
  };

  const handleSelectBait = (baitId: string | null) => {
    playSoftTap('tap');
    onUpdateFishingState((prev) => ({
      ...prev,
      equippedBaitId: baitId,
    }));
  };

  // --- Tính toán Balo ---
  const favoriteCount = useMemo(
    () => fishingState.backpack.filter((item) => item.isFavorite).length,
    [fishingState.backpack]
  );

  const sellableItems = useMemo(
    () => fishingState.backpack.filter((item) => !item.isFavorite),
    [fishingState.backpack]
  );

  const sellableTotalValue = useMemo(
    () => sellableItems.reduce((sum, item) => sum + item.sellPrice, 0),
    [sellableItems]
  );

  const filteredBackpack = useMemo(() => {
    if (backpackFilter === 'all') return fishingState.backpack;
    if (backpackFilter === 'favorite') {
      return fishingState.backpack.filter((i) => i.isFavorite);
    }
    return fishingState.backpack.filter((i) => i.rarity === backpackFilter);
  }, [backpackFilter, fishingState.backpack]);

  const latestCatchInBackpack = useMemo(
    () =>
      latestCatch
        ? fishingState.backpack.find((i) => i.uid === latestCatch.uid) ?? latestCatch
        : null,
    [fishingState.backpack, latestCatch]
  );

  return (
    <div className="relative z-10 pt-3 pb-1 space-y-4 min-w-0">
      {/* Thanh HUD trên cùng: Thông tin Cần/Mồi & Số dư $ ở góc trên */}
      <div className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#0D0A14]/95 border border-transparent px-3.5 py-3 sm:px-4.5 sm:py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
        <SerpentBorderFrame variant="panel" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-xl font-semibold text-[#F4F0FA] truncate">
              🎣 Hồ Câu Đêm Trăng
            </h3>
            <p className="text-[11px] sm:text-xs text-[#C3BCD2] truncate">
              <span>{equippedRod.name}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#9E83C7]">·</span>
              <span>
                {activeBait
                  ? `${activeBait.name} (${activeBaitUses} lượt)`
                  : 'Mồi tay không'}
              </span>
            </p>
          </div>

          {/* Góc trên bên phải: Hiển thị rõ số dư $ */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              aria-label={`Số dư hiện có ${fishingState.money} đô la`}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#1A1527] to-[#131C1E] border border-[#9ED3BD]/65 shadow-[0_0_18px_rgba(158,211,189,0.22)]"
            >
              <Coins className="w-4 h-4 text-[#9ED3BD] shrink-0" aria-hidden="true" />
              <span className="text-sm sm:text-base font-bold text-[#EBE5F6] tabular-nums">
                ${fishingState.money.toLocaleString('en-US')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Điều hướng 3 tab chính: Hồ Câu · Shop Cần & Mồi · Balo Cá */}
      <div
        role="tablist"
        aria-label="Khu vực mini-game câu cá"
        className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#0A0810]/95 border border-[#9E83C7]/35"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'lake'}
          onClick={() => {
            playSoftTap('nav');
            setActiveTab('lake');
          }}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'lake'
              ? 'bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] shadow-[0_0_16px_rgba(158,131,199,0.3)]'
              : 'text-[#C3BCD2] hover:text-[#F4F0FA]'
          }`}
        >
          <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Hồ Câu</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'shop'}
          onClick={() => {
            playSoftTap('nav');
            setActiveTab('shop');
          }}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'shop'
              ? 'bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] shadow-[0_0_16px_rgba(158,131,199,0.3)]'
              : 'text-[#C3BCD2] hover:text-[#F4F0FA]'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Shop Cần & Mồi</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'backpack'}
          onClick={() => {
            playSoftTap('nav');
            setActiveTab('backpack');
          }}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'backpack'
              ? 'bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] shadow-[0_0_16px_rgba(158,131,199,0.3)]'
              : 'text-[#C3BCD2] hover:text-[#F4F0FA]'
          }`}
        >
          <Backpack className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">Balo ({fishingState.backpack.length})</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: MẶT HỒ CÂU CÁ TƯƠNG TÁC                                      */}
      {/* =================================================================== */}
      {activeTab === 'lake' && (
        <div className="space-y-3.5">
          {/* Mặt hồ tương tác */}
          <div
            onClick={() => {
              if (castPhase === 'waiting' || castPhase === 'biting') {
                handleReelLine();
              } else if (castPhase === 'idle' || castPhase === 'missed') {
                handleCastLine();
              }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                if (castPhase === 'waiting' || castPhase === 'biting') {
                  handleReelLine();
                } else {
                  handleCastLine();
                }
              }
            }}
            aria-label="Khu vực mặt hồ câu cá tương tác"
            className="has-serpent-frame group relative w-full h-[230px] sm:h-[265px] rounded-2xl overflow-hidden border border-transparent cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED3BD]"
            style={{
              background:
                'linear-gradient(180deg, #090712 0%, #151025 42%, #0C1A20 45%, #070B12 100%)',
            }}
          >
            <SerpentBorderFrame variant="panel" />

            {/* SVG Mặt Trăng, Đom Đóm Ngọc Bích, Mặt Hồ & Cần Câu + Phao */}
            <svg
              viewBox="0 0 640 280"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="lakeMoonGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EBE5F6" stopOpacity="0.92" />
                  <stop offset="35%" stopColor="#9E83C7" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#090712" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="waterSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A152C" />
                  <stop offset="55%" stopColor="#101A23" />
                  <stop offset="100%" stopColor="#06080E" />
                </linearGradient>
              </defs>

              {/* Bầu trời & Mặt trăng bạc */}
              <circle cx="515" cy="60" r="76" fill="url(#lakeMoonGlow)" />
              <circle cx="515" cy="60" r="24" fill="#EBE5F6" opacity="0.9" />
              <circle cx="507" cy="54" r="22" fill="#0B0915" opacity="0.16" />

              {/* Các ngôi sao tím bạc lấp lánh */}
              <circle cx="95" cy="36" r="1.3" fill="#EBE5F6" opacity="0.7" />
              <circle cx="195" cy="55" r="1.1" fill="#9ED3BD" opacity="0.65" />
              <circle cx="310" cy="28" r="1.5" fill="#EBE5F6" opacity="0.75" />
              <circle cx="395" cy="48" r="1.2" fill="#9E83C7" opacity="0.8" />
              <circle cx="585" cy="40" r="1.4" fill="#9ED3BD" opacity="0.7" />

              {/* Đồi sương mờ phía xa */}
              <path
                d="M0 124 Q130 88 265 118 T520 112 L640 120 L640 132 L0 132 Z"
                fill="#141022"
                opacity="0.9"
              />

              {/* Mặt nước hồ đêm */}
              <rect x="0" y="124" width="640" height="156" fill="url(#waterSurfaceGrad)" />

              {/* Ánh trăng phản chiếu trên sóng hồ */}
              <ellipse cx="515" cy="144" rx="46" ry="5" fill="#EBE5F6" opacity="0.18" />
              <ellipse cx="515" cy="162" rx="34" ry="4" fill="#9ED3BD" opacity="0.13" />
              <ellipse cx="515" cy="182" rx="22" ry="3" fill="#EBE5F6" opacity="0.1" />

              {/* Đường chân trời hồ ánh ngọc */}
              <line x1="0" y1="124" x2="640" y2="124" stroke="#9ED3BD" strokeOpacity="0.28" strokeWidth="1.2" />

              {/* Bóng cá bơi lượn dưới mặt nước */}
              <g opacity="0.28">
                <path
                  d="M170 218 C184 210 202 210 214 218 C202 226 184 226 170 218 Z M170 218 L158 212 V224 Z"
                  fill="#9ED3BD"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="-45 0; 240 -6; -45 0"
                    dur="13s"
                    repeatCount="indefinite"
                  />
                </path>
                <path
                  d="M420 246 C406 238 386 238 374 246 C386 254 406 254 420 246 Z M420 246 L432 240 V252 Z"
                  fill="#9E83C7"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="30 0; -210 4; 30 0"
                    dur="16s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>

              {/* Bến gỗ & Lau sậy bên trái */}
              <path d="M0 240 L118 228 L126 244 L0 264 Z" fill="#181320" stroke="#9E83C7" strokeOpacity="0.3" />
              <path d="M22 238 Q12 184 28 148 M34 238 Q36 190 50 158 M10 242 Q2 204 12 172" stroke="#283536" strokeWidth="2.4" fill="none" strokeLinecap="round" />

              {/* Cần câu người chơi cầm từ bến gỗ */}
              <line
                x1="74"
                y1="232"
                x2={castPhase === 'idle' || castPhase === 'caught' || castPhase === 'missed' ? '220' : '292'}
                y2={castPhase === 'biting' ? '110' : '96'}
                stroke={equippedRod.rodColor}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <line
                x1="74"
                y1="232"
                x2={castPhase === 'idle' || castPhase === 'caught' || castPhase === 'missed' ? '220' : '292'}
                y2={castPhase === 'biting' ? '110' : '96'}
                stroke={equippedRod.trimColor}
                strokeWidth="1.2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />

              {/* Dây cước & Phao câu */}
              {(castPhase === 'waiting' || castPhase === 'biting') && (
                <>
                  <path
                    d={
                      castPhase === 'biting'
                        ? 'M292 110 Q328 158 355 190'
                        : 'M292 96 Q326 146 355 182'
                    }
                    stroke="#EBE5F6"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  {/* Sóng tròn quanh phao */}
                  <ellipse
                    cx="355"
                    cy="186"
                    rx={castPhase === 'biting' ? '34' : '20'}
                    ry={castPhase === 'biting' ? '10' : '5.5'}
                    fill="none"
                    stroke={castPhase === 'biting' ? '#9ED3BD' : '#EBE5F6'}
                    strokeOpacity={castPhase === 'biting' ? '0.85' : '0.45'}
                    strokeWidth="1.5"
                  >
                    <animate
                      attributeName="rx"
                      values={castPhase === 'biting' ? '14;42;14' : '12;24;12'}
                      dur={castPhase === 'biting' ? '0.45s' : '1.9s'}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-opacity"
                      values={castPhase === 'biting' ? '0.9;0.18;0.9' : '0.55;0.12;0.55'}
                      dur={castPhase === 'biting' ? '0.45s' : '1.9s'}
                      repeatCount="indefinite"
                    />
                  </ellipse>

                  {/* Phao câu tím bạc ngọc */}
                  <g
                    transform={
                      castPhase === 'biting'
                        ? 'translate(355, 190)'
                        : 'translate(355, 182)'
                    }
                  >
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={
                        castPhase === 'biting'
                          ? '355 184; 355 196; 352 187; 358 195; 355 184'
                          : '355 180; 355 185; 355 180'
                      }
                      dur={castPhase === 'biting' ? '0.28s' : '1.6s'}
                      repeatCount="indefinite"
                    />
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="5.5"
                      ry="8.5"
                      fill={castPhase === 'biting' ? '#9ED3BD' : '#9E83C7'}
                      stroke="#EBE5F6"
                      strokeWidth="1.4"
                    />
                    <line x1="0" y1="-13" x2="0" y2="-6" stroke="#EBE5F6" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="0" cy="-14" r="2.2" fill={castPhase === 'biting' ? '#F3C6E8' : '#9ED3BD'} />
                  </g>
                </>
              )}
            </svg>

            {/* Huy hiệu báo cắn câu ngay trên mặt hồ */}
            <AnimatePresence>
              {castPhase === 'biting' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 w-[min(220px,85%)]"
                >
                  <div className="px-3.5 py-1.5 rounded-xl bg-[#0D1A1C]/95 border border-[#9ED3BD] shadow-[0_0_24px_rgba(158,211,189,0.5)] text-center">
                    <span className="text-xs sm:text-sm font-bold text-[#9ED3BD] tracking-wide">
                      ⚡ CÁ ĐANG CẮN CÂU!
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#09070F]/90 overflow-hidden border border-[#9ED3BD]/35">
                    <div
                      className="h-full bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD]"
                      style={{
                        width: `${biteTimeLeftPct}%`,
                        transition: 'width 45ms linear',
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Thông báo trạng thái nổi nhẹ dưới mặt hồ */}
            <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-10 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-[#EBE5F6]/90 bg-[#09070F]/75 backdrop-blur-sm border border-[#9E83C7]/28 rounded-xl px-3 py-1.5">
              <span className="truncate">{statusMessage}</span>
              <span className="text-[10px] text-[#9ED3BD] shrink-0 hidden sm:inline">
                Chạm hồ để thao tác
              </span>
            </div>
          </div>

          {/* Nút Thả Cần / Kéo Cần Chính */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {castPhase === 'waiting' || castPhase === 'biting' ? (
              <button
                type="button"
                onClick={handleReelLine}
                className={`flex-1 min-h-[46px] px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all active:scale-[0.98] cursor-pointer ${
                  castPhase === 'biting'
                    ? 'bg-gradient-to-r from-[#9ED3BD] via-[#EBE5F6] to-[#9E83C7] text-[#09070F] shadow-[0_0_26px_rgba(158,211,189,0.5)]'
                    : 'bg-[#171324] border border-[#9E83C7]/55 text-[#EBE5F6] hover:border-[#9ED3BD]'
                }`}
              >
                {castPhase === 'biting'
                  ? '⚡ Kéo Cần Ngay!'
                  : '⏳ Đang chờ cá cắn... (Chạm để thu cần)'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCastLine}
                className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9E83C7] via-[#C5B1E6] to-[#9ED3BD] text-[#09070F] font-semibold text-xs sm:text-sm whitespace-nowrap shadow-[0_0_22px_rgba(158,131,199,0.35)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                {castPhase === 'caught' || castPhase === 'missed'
                  ? '🎣 Thả Cần Lần Nữa'
                  : '🎣 Thả Cần Câu'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playSoftTap('nav');
                setActiveTab('shop');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#13101D] border border-[#9E83C7]/40 text-xs font-medium text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
            >
              🛒 Mua Cần / Mồi
            </button>
          </div>

          {/* Chọn nhanh mồi đang có ngay dưới mặt hồ */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-[#C3BCD2] mr-1">Mồi gắn lưỡi:</span>
            <button
              type="button"
              onClick={() => handleSelectBait(null)}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                activeBait === null
                  ? 'bg-[#9E83C7]/25 border-[#9ED3BD] text-[#F4F0FA] font-semibold'
                  : 'bg-[#0E0B16] border-[#9E83C7]/28 text-[#C3BCD2] hover:text-[#F4F0FA]'
              }`}
            >
              Không mồi
            </button>
            {FISHING_BAITS.map((bait) => {
              const count = fishingState.baitInventory[bait.id] ?? 0;
              if (count <= 0) return null;
              const isSelected = activeBait?.id === bait.id;
              return (
                <button
                  key={bait.id}
                  type="button"
                  onClick={() => handleSelectBait(bait.id)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg border transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    isSelected
                      ? 'bg-[#9E83C7]/25 border-[#9ED3BD] text-[#F4F0FA] font-semibold'
                      : 'bg-[#0E0B16] border-[#9E83C7]/28 text-[#C3BCD2] hover:text-[#F4F0FA]'
                  }`}
                >
                  {bait.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Thẻ tiết lộ chiến lợi phẩm vừa câu được */}
          <AnimatePresence>
            {castPhase === 'caught' && latestCatchInBackpack && (
              <motion.div
                key={latestCatchInBackpack.uid}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22 }}
                className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#120F1D]/96 border border-transparent p-3.5 sm:p-4"
                style={{
                  boxShadow: `0 14px 36px rgba(0,0,0,0.65), 0 0 24px ${
                    FISH_RARITY_META[latestCatchInBackpack.rarity].glowRgba
                  }`,
                }}
              >
                <SerpentBorderFrame variant="card" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FishEmblemSvg
                      sprite={latestCatchInBackpack.sprite}
                      accentHex={FISH_RARITY_META[latestCatchInBackpack.rarity].accentHex}
                      size={50}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                        <span
                          style={{
                            color: FISH_RARITY_META[latestCatchInBackpack.rarity].accentHex,
                          }}
                        >
                          {FISH_RARITY_META[latestCatchInBackpack.rarity].label}
                        </span>
                        <span aria-hidden="true" className="text-[#9E83C7]">·</span>
                        <span className="text-[#C3BCD2] tabular-nums">
                          {latestCatchInBackpack.weightKg} kg
                        </span>
                        <span aria-hidden="true" className="text-[#9E83C7]">·</span>
                        <span className="text-[#9ED3BD] tabular-nums">
                          Giá bán ${latestCatchInBackpack.sellPrice}
                        </span>
                      </div>
                      <h4 className="font-display text-base sm:text-lg font-semibold text-[#F4F0FA] truncate">
                        {latestCatchInBackpack.name}
                      </h4>
                      <p className="text-[11px] text-[#C3BCD2] line-clamp-2">
                        {latestCatchInBackpack.lore}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(latestCatchInBackpack.uid)}
                      aria-pressed={latestCatchInBackpack.isFavorite}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                        latestCatchInBackpack.isFavorite
                          ? 'bg-[#F3C6E8]/18 border-[#F3C6E8] text-[#FCE7F3]'
                          : 'bg-[#0B0913] border-[#9E83C7]/40 text-[#C3BCD2] hover:text-[#F4F0FA]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          latestCatchInBackpack.isFavorite ? 'fill-[#F3C6E8] text-[#F3C6E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>{latestCatchInBackpack.isFavorite ? 'Đã Yêu thích' : 'Yêu thích'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={latestCatchInBackpack.isFavorite}
                      onClick={() => handleSellSingleItem(latestCatchInBackpack.uid)}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        latestCatchInBackpack.isFavorite
                          ? 'bg-[#171422] border border-[#9E83C7]/25 text-[#8E869E] cursor-not-allowed'
                          : 'bg-gradient-to-r from-[#9ED3BD] to-[#9E83C7] text-[#09070F] hover:brightness-105 cursor-pointer'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {latestCatchInBackpack.isFavorite
                          ? 'Đang giữ ❤️'
                          : `Bán liền +$${latestCatchInBackpack.sellPrice}`}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: SHOP BÁN CẦN CÂU & MỒI CÂU (2 TAB CON)                       */}
      {/* =================================================================== */}
      {activeTab === 'shop' && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Danh mục Shop Câu Cá"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0A0810] border border-[#9E83C7]/30"
            >
              <button
                type="button"
                role="tab"
                aria-selected={shopSubTab === 'rods'}
                onClick={() => {
                  playSoftTap('tap');
                  setShopSubTab('rods');
                }}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  shopSubTab === 'rods'
                    ? 'bg-[#9E83C7] text-[#09070F]'
                    : 'text-[#C3BCD2] hover:text-[#F4F0FA]'
                }`}
              >
                🎣 Mua Cần Câu
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={shopSubTab === 'baits'}
                onClick={() => {
                  playSoftTap('tap');
                  setShopSubTab('baits');
                }}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  shopSubTab === 'baits'
                    ? 'bg-[#9ED3BD] text-[#09070F]'
                    : 'text-[#C3BCD2] hover:text-[#F4F0FA]'
                }`}
              >
                🪱 Mua Mồi Câu
              </button>
            </div>

            <span className="text-[11px] sm:text-xs text-[#C3BCD2]">
              Nâng cần tăng tỉ lệ cá hiếm & giá bán $
            </span>
          </div>

          {shopFeedback && (
            <div
              role="status"
              className="rounded-xl bg-[#13191D] border border-[#9ED3BD]/55 px-3.5 py-2 text-xs font-medium text-[#D1FAE5]"
            >
              {shopFeedback}
            </div>
          )}

          {shopSubTab === 'rods' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FISHING_RODS.map((rod) => {
                const isOwned = fishingState.ownedRodIds.includes(rod.id);
                const isEquipped = fishingState.equippedRodId === rod.id;
                const canAfford = fishingState.money >= rod.price;

                return (
                  <div
                    key={rod.id}
                    className={`has-serpent-frame relative overflow-hidden rounded-2xl p-3.5 sm:p-4 border border-transparent flex flex-col justify-between gap-3 ${
                      isEquipped ? 'bg-[#171326]/95' : 'bg-[#100D19]/92'
                    }`}
                  >
                    <SerpentBorderFrame variant="panel" />
                    <div className="relative z-10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3 h-7 rounded-full shrink-0 border border-white/25"
                            style={{ backgroundColor: rod.rodColor }}
                            aria-hidden="true"
                          />
                          <h4 className="font-display text-base font-semibold text-[#F4F0FA] truncate">
                            {rod.name}
                          </h4>
                        </div>
                        <span className="text-xs font-bold text-[#9ED3BD] tabular-nums shrink-0">
                          {rod.price === 0 ? 'Miễn phí' : `$${rod.price}`}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#C3BCD2] leading-relaxed">
                        {rod.description}
                      </p>

                      <div className="text-[10.5px] text-[#EBE5F6]/85 tabular-nums">
                        <span>Hiếm +{rod.rarityBonus}%</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#9E83C7]">·</span>
                        <span>Giảm rác {Math.round(rod.trashReduction * 100)}%</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#9E83C7]">·</span>
                        <span>Giá x{rod.priceMultiplier}</span>
                      </div>
                    </div>

                    <div className="relative z-10 pt-2 border-t border-[#9E83C7]/20 flex justify-end">
                      {isEquipped ? (
                        <span className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-xl bg-[#9ED3BD]/18 border border-[#9ED3BD]/65 text-xs font-semibold text-[#9ED3BD]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Đang trang bị</span>
                        </span>
                      ) : isOwned ? (
                        <button
                          type="button"
                          onClick={() => handleRodAction(rod.id)}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#1F1A30] border border-[#9E83C7]/60 text-xs font-semibold text-[#EBE5F6] hover:border-[#9ED3BD] cursor-pointer"
                        >
                          Trang bị cần này
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => handleRodAction(rod.id)}
                          className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                            canAfford
                              ? 'bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] hover:brightness-105 cursor-pointer'
                              : 'bg-[#161321] border border-[#9E83C7]/25 text-[#8E869E] cursor-not-allowed'
                          }`}
                        >
                          {canAfford
                            ? `Mua · $${rod.price}`
                            : `Thiếu $${rod.price - fishingState.money}`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FISHING_BAITS.map((bait) => {
                const ownedUses = fishingState.baitInventory[bait.id] ?? 0;
                const isEquipped = fishingState.equippedBaitId === bait.id && ownedUses > 0;
                const canAfford = fishingState.money >= bait.price;

                return (
                  <div
                    key={bait.id}
                    className={`has-serpent-frame relative overflow-hidden rounded-2xl p-3.5 sm:p-4 border border-transparent flex flex-col justify-between gap-3 ${
                      isEquipped ? 'bg-[#171326]/95' : 'bg-[#100D19]/92'
                    }`}
                  >
                    <SerpentBorderFrame variant="panel" />
                    <div className="relative z-10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4
                          className="font-display text-base font-semibold truncate"
                          style={{ color: bait.badgeHex }}
                        >
                          {bait.name}
                        </h4>
                        <span className="text-xs font-bold text-[#9ED3BD] tabular-nums shrink-0">
                          ${bait.price} / {bait.packUses} lượt
                        </span>
                      </div>

                      <p className="text-[11px] text-[#C3BCD2] leading-relaxed">
                        {bait.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#EBE5F6]/85 tabular-nums">
                        <span>
                          Đang có: <strong className="text-[#9ED3BD]">{ownedUses} lượt</strong>
                        </span>
                        <span>
                          Hiếm +{bait.rarityBonus}% · Giá +{Math.round(bait.valueBonus * 100)}%
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 pt-2 border-t border-[#9E83C7]/20 flex items-center justify-between gap-2">
                      {ownedUses > 0 ? (
                        <button
                          type="button"
                          onClick={() => handleSelectBait(isEquipped ? null : bait.id)}
                          className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap cursor-pointer ${
                            isEquipped
                              ? 'bg-[#9ED3BD]/18 border-[#9ED3BD]/65 text-[#9ED3BD]'
                              : 'bg-[#171324] border-[#9E83C7]/45 text-[#EBE5F6] hover:border-[#9ED3BD]'
                          }`}
                        >
                          {isEquipped ? 'Đang gắn mồi' : 'Chọn dùng'}
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#8E869E]">Hết lượt</span>
                      )}

                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyBait(bait.id)}
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                          canAfford
                            ? 'bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] hover:brightness-105 cursor-pointer'
                            : 'bg-[#161321] border border-[#9E83C7]/25 text-[#8E869E] cursor-not-allowed'
                        }`}
                      >
                        {canAfford
                          ? `Mua +${bait.packUses} lượt ($${bait.price})`
                          : `Thiếu $${bait.price - fishingState.money}`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: BALO CÁ, YÊU THÍCH & BÁN CÁ                                  */}
      {/* =================================================================== */}
      {activeTab === 'backpack' && (
        <div className="space-y-3.5">
          {/* Thanh điều khiển Bán tất cả + Thống kê giữ Yêu thích */}
          <div className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#100D19]/95 border border-transparent p-3.5 sm:p-4">
            <SerpentBorderFrame variant="panel" />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold text-[#F4F0FA] tabular-nums">
                  Trong balo có {fishingState.backpack.length} món · Bán được {sellableItems.length} món ($
                  {sellableTotalValue.toLocaleString('en-US')})
                </p>
                <p className="text-[11px] text-[#C3BCD2] tabular-nums">
                  Đang khóa Yêu thích: <strong className="text-[#F3C6E8]">{favoriteCount} con</strong>{' '}
                  (luôn được giữ lại khi bấm Bán tất cả)
                </p>
              </div>

              <button
                type="button"
                onClick={handleSellAllNonFavorite}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#9ED3BD] to-[#9E83C7] text-[#09070F] text-xs font-bold whitespace-nowrap shadow-[0_0_18px_rgba(158,211,189,0.28)] hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Coins className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Bán tất cả ({sellableItems.length > 0 ? `+$${sellableTotalValue}` : '$0'})
                </span>
              </button>
            </div>
          </div>

          {sellFeedback && (
            <div
              role="status"
              className="rounded-xl bg-[#13191D] border border-[#9ED3BD]/55 px-3.5 py-2.5 text-xs font-medium text-[#D1FAE5]"
            >
              {sellFeedback}
            </div>
          )}

          {/* Bộ lọc bậc hiếm & Yêu thích */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {(
              [
                { id: 'all', label: `Tất cả (${fishingState.backpack.length})` },
                { id: 'favorite', label: `❤️ Yêu thích (${favoriteCount})` },
                { id: 'mythic', label: 'Vĩ Đại' },
                { id: 'legendary', label: 'Huyền Thoại' },
                { id: 'epic', label: 'Epic' },
                { id: 'common', label: 'Thường' },
                { id: 'trash', label: 'Rác' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  playSoftTap('tap');
                  setBackpackFilter(opt.id);
                }}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  backpackFilter === opt.id
                    ? 'bg-[#9E83C7]/28 border-[#9ED3BD] text-[#F4F0FA] font-semibold'
                    : 'bg-[#0E0B16] border-[#9E83C7]/28 text-[#C3BCD2] hover:text-[#F4F0FA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Danh sách cá/rác trong Balo */}
          {filteredBackpack.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-0.5">
              {filteredBackpack.map((item) => {
                const meta = FISH_RARITY_META[item.rarity];
                return (
                  <div
                    key={item.uid}
                    className="rounded-xl bg-[#110E1B]/95 border p-2.5 sm:p-3 flex items-center justify-between gap-2.5 min-w-0"
                    style={{
                      borderColor: item.isFavorite ? 'rgba(243, 198, 232, 0.55)' : meta.borderTint,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FishEmblemSvg sprite={item.sprite} accentHex={meta.accentHex} size={40} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold">
                          <span style={{ color: meta.accentHex }}>{meta.shortLabel}</span>
                          <span aria-hidden="true" className="text-[#9E83C7]">·</span>
                          <span className="text-[#C3BCD2] tabular-nums">{item.weightKg} kg</span>
                          <span aria-hidden="true" className="text-[#9E83C7]">·</span>
                          <span className="text-[#9ED3BD] tabular-nums">${item.sellPrice}</span>
                        </div>
                        <p className="text-xs sm:text-[13px] font-semibold text-[#F4F0FA] truncate">
                          {item.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleFavorite(item.uid)}
                        aria-pressed={item.isFavorite}
                        aria-label={
                          item.isFavorite
                            ? `Bỏ yêu thích ${item.name}`
                            : `Đánh dấu yêu thích ${item.name}`
                        }
                        title={item.isFavorite ? 'Đang giữ Yêu thích' : 'Đánh dấu Yêu thích'}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                          item.isFavorite
                            ? 'bg-[#F3C6E8]/18 border-[#F3C6E8]/75 text-[#F3C6E8]'
                            : 'bg-[#09070F] border-[#9E83C7]/35 text-[#8E869E] hover:text-[#F3C6E8]'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${item.isFavorite ? 'fill-[#F3C6E8]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        disabled={item.isFavorite}
                        onClick={() => handleSellSingleItem(item.uid)}
                        title={
                          item.isFavorite
                            ? 'Bỏ Yêu thích trước khi bán'
                            : `Bán ${item.name} lấy $${item.sellPrice}`
                        }
                        className={`inline-flex items-center justify-center gap-1 min-h-[36px] px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all ${
                          item.isFavorite
                            ? 'bg-[#161321] border border-[#9E83C7]/20 text-[#8E869E] cursor-not-allowed'
                            : item.rarity === 'trash'
                            ? 'bg-[#1E242E] border border-slate-400/40 text-slate-200 hover:bg-slate-700/60 cursor-pointer'
                            : 'bg-[#161224] border border-[#9ED3BD]/50 text-[#9ED3BD] hover:bg-[#9ED3BD]/15 cursor-pointer'
                        }`}
                      >
                        {item.isFavorite ? (
                          <span>Giữ ❤️</span>
                        ) : item.rarity === 'trash' && item.sellPrice === 0 ? (
                          <>
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                            <span>Bỏ</span>
                          </>
                        ) : (
                          <span>Bán +${item.sellPrice}</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#0D0B14]/90 border border-[#9E83C7]/25 px-4 py-8 text-center space-y-2">
              <Sparkles className="w-6 h-6 text-[#9E83C7] mx-auto" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-medium text-[#EBE5F6]">
                {fishingState.backpack.length === 0
                  ? 'Balo đang trống — hãy ra Hồ Câu thả cần bắt mẻ cá đầu tiên nhé!'
                  : 'Không có cá hoặc vật phẩm nào thuộc mục lọc này.'}
              </p>
              {fishingState.backpack.length === 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('lake')}
                  className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] text-xs font-semibold cursor-pointer"
                >
                  🎣 Ra Hồ Câu Ngay
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
