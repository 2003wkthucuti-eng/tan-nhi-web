import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Grid2x2,
  Home,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import {
  DECOR_HOME_LEVELS,
  DECOR_ITEMS,
  ROOM_THEMES,
  type DecorHomeSessionState,
  type DecorItemKind,
} from '../data/decorHomeData';
import {
  playDecorGrabSound,
  playDecorLevelComplete,
  playDecorPlaceSuccess,
  playDecorPlaceWrong,
  playSoftTap,
} from '../utils/soundEffects';
import { DecorRoomBackdropSvg, DecorStickerSvg } from './DecorStickerSvg';
import { SerpentBorderFrame } from './SerpentBorderFrame';

interface DecorHomeMiniGameProps {
  decorState: DecorHomeSessionState;
  onUpdateDecorState: React.Dispatch<React.SetStateAction<DecorHomeSessionState>>;
  onDecorActivity?: () => void;
}

type DecorScreen = 'TITLE_MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'LEVEL_COMPLETE';
type LevelRangeFilter = 'all' | '1-10' | '11-20' | '21-30' | '31-40' | '41-50';

function getShuffledLevelItems(
  items: DecorItemKind[],
  levelNumber: number
): DecorItemKind[] {
  const copy = [...items];
  // Xáo trộn có quy luật theo từng level để khay đồ khác thứ tự slot nhưng ổn định khi render
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + levelNumber * 13) % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export const DecorHomeMiniGame: React.FC<DecorHomeMiniGameProps> = ({
  decorState,
  onUpdateDecorState,
  onDecorActivity,
}) => {
  const [screen, setScreen] = useState<DecorScreen>('TITLE_MENU');
  const [levelRange, setLevelRange] = useState<LevelRangeFilter>('all');
  const [activeLevelNum, setActiveLevelNum] = useState<number>(1);

  // State của màn chơi hiện tại
  const [placedSlots, setPlacedSlots] = useState<Record<string, boolean>>({});
  const [heldItemId, setHeldItemId] = useState<DecorItemKind | null>(null);
  const [clawPos, setClawPos] = useState<{ xPct: number; yPct: number }>({
    xPct: 50,
    yPct: 16,
  });
  const [isClawDropping, setIsClawDropping] = useState(false);
  const [wrongSlotId, setWrongSlotId] = useState<string | null>(null);
  const [justPlacedSlotId, setJustPlacedSlotId] = useState<string | null>(null);
  const [mistakesCount, setMistakesCount] = useState(0);
  const [stageMessage, setStageMessage] = useState<string>(
    'Chạm chọn một món đồ ở khay dưới để cây gắp kẹp lên.'
  );
  const [lastEarnedResult, setLastEarnedResult] = useState<{
    earnedPoints: number;
    stars: number;
    isFirstClear: boolean;
  } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const fxTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);

  const currentLevel = useMemo(
    () =>
      DECOR_HOME_LEVELS.find((l) => l.level === activeLevelNum) ||
      DECOR_HOME_LEVELS[0],
    [activeLevelNum]
  );

  const currentRoomMeta = ROOM_THEMES[currentLevel.roomTheme];

  const completedCount = useMemo(
    () => Object.keys(decorState.completedLevels).length,
    [decorState.completedLevels]
  );

  const clearTimers = useCallback(() => {
    if (fxTimerRef.current) {
      window.clearTimeout(fxTimerRef.current);
      fxTimerRef.current = null;
    }
    if (completeTimerRef.current) {
      window.clearTimeout(completeTimerRef.current);
      completeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const startLevel = useCallback(
    (levelNum: number) => {
      clearTimers();
      const clamped = Math.max(1, Math.min(50, levelNum));
      const spec =
        DECOR_HOME_LEVELS.find((l) => l.level === clamped) || DECOR_HOME_LEVELS[0];

      onDecorActivity?.();
      onUpdateDecorState((prev) => ({
        ...prev,
        lastPlayedLevel: clamped,
      }));

      setActiveLevelNum(clamped);
      setPlacedSlots({});
      setHeldItemId(null);
      setClawPos({ xPct: 50, yPct: 16 });
      setIsClawDropping(false);
      setWrongSlotId(null);
      setJustPlacedSlotId(null);
      setMistakesCount(0);
      setLastEarnedResult(null);
      setStageMessage(
        spec.showSilhouetteHint
          ? 'Chạm món đồ bên dưới, rồi chạm vào bóng đen mờ gợi ý tương ứng trong phòng.'
          : 'Không còn bóng gợi ý! Hãy suy luận vị trí hợp lý trong phòng để đặt từng món đồ.'
      );
      setScreen('PLAYING');
    },
    [clearTimers, onDecorActivity, onUpdateDecorState]
  );

  const trayItems = useMemo(() => {
    const remainingIds = currentLevel.slots
      .filter((slot) => !placedSlots[slot.slotId])
      .map((slot) => slot.correctItemId);
    return getShuffledLevelItems(remainingIds, currentLevel.level);
  }, [currentLevel, placedSlots]);

  const placedCount = useMemo(
    () => currentLevel.slots.filter((s) => placedSlots[s.slotId]).length,
    [currentLevel.slots, placedSlots]
  );

  const filteredLevels = useMemo(() => {
    if (levelRange === 'all') return DECOR_HOME_LEVELS;
    const [minStr, maxStr] = levelRange.split('-');
    const min = Number(minStr);
    const max = Number(maxStr);
    return DECOR_HOME_LEVELS.filter((l) => l.level >= min && l.level <= max);
  }, [levelRange]);

  const handlePickTrayItem = (itemId: DecorItemKind) => {
    if (heldItemId === itemId) {
      playSoftTap('tap');
      setHeldItemId(null);
      setClawPos({ xPct: 50, yPct: 16 });
      setStageMessage('Đã thả món đồ khỏi cây gắp. Hãy chọn món bạn muốn đặt.');
      return;
    }
    playDecorGrabSound();
    setHeldItemId(itemId);
    setClawPos((prev) => ({
      xPct: prev.xPct,
      yPct: 24,
    }));
    const item = DECOR_ITEMS[itemId];
    setStageMessage(
      `Cây gắp đang giữ "${item.name}" — chạm vào vị trí trống trong phòng để đặt.`
    );
  };

  const triggerDropToSlot = useCallback(
    (slotId: string) => {
      if (!heldItemId) {
        playSoftTap('tap');
        setStageMessage('Hãy chạm chọn một món đồ ở khay dưới trước khi đặt vào phòng nhé!');
        return;
      }

      const slot = currentLevel.slots.find((s) => s.slotId === slotId);
      if (!slot || placedSlots[slot.slotId]) return;

      // Di chuyển cây gắp tới đúng tọa độ slot & hạ cần gắp xuống
      setClawPos({ xPct: slot.xPct, yPct: Math.max(18, slot.yPct - 10) });
      setIsClawDropping(true);
      if (fxTimerRef.current) window.clearTimeout(fxTimerRef.current);

      const pickedItem = DECOR_ITEMS[heldItemId];

      if (slot.correctItemId === heldItemId) {
        // Đặt ĐÚNG vị trí
        playDecorPlaceSuccess();
        const nextPlaced = { ...placedSlots, [slot.slotId]: true };
        setPlacedSlots(nextPlaced);
        setJustPlacedSlotId(slot.slotId);
        setWrongSlotId(null);
        setHeldItemId(null);

        const nextCount = currentLevel.slots.filter((s) => nextPlaced[s.slotId]).length;
        const total = currentLevel.slots.length;

        fxTimerRef.current = window.setTimeout(() => {
          setIsClawDropping(false);
          setJustPlacedSlotId(null);
          setClawPos({ xPct: slot.xPct, yPct: 16 });
        }, 280);

        if (nextCount >= total) {
          // Hoàn thành Level!
          const stars = mistakesCount <= 1 ? 3 : mistakesCount <= 3 ? 2 : 1;
          const perfectBonus = mistakesCount === 0 ? 25 : 0;
          const earnedPoints = Math.max(
            Math.round(currentLevel.rewardPoints * 0.65),
            currentLevel.rewardPoints + perfectBonus - mistakesCount * 8
          );
          const isFirstClear = decorState.completedLevels[currentLevel.level] === undefined;

          setStageMessage(`Tuyệt vời! Bạn đã hoàn thiện ${currentLevel.title}!`);

          completeTimerRef.current = window.setTimeout(() => {
            playDecorLevelComplete();
            onUpdateDecorState((prev) => {
              const prevBest = prev.completedLevels[currentLevel.level] ?? 0;
              const pointsToAdd =
                prev.completedLevels[currentLevel.level] === undefined
                  ? earnedPoints
                  : Math.max(15, earnedPoints - prevBest);

              return {
                ...prev,
                totalPoints: prev.totalPoints + pointsToAdd,
                completedLevels: {
                  ...prev.completedLevels,
                  [currentLevel.level]: Math.max(prevBest, earnedPoints),
                },
                highestUnlockedLevel: Math.min(
                  50,
                  Math.max(prev.highestUnlockedLevel, currentLevel.level + 1)
                ),
              };
            });

            setLastEarnedResult({
              earnedPoints,
              stars,
              isFirstClear,
            });
            setScreen('LEVEL_COMPLETE');
          }, 420);
        } else {
          setStageMessage(
            `Chuẩn xác! Đã đặt "${pickedItem.name}" (${nextCount}/${total}).`
          );
        }
      } else {
        // Đặt SAI vị trí -> không khóa cứng, báo nhẹ và cho đặt lại
        playDecorPlaceWrong();
        setMistakesCount((prev) => prev + 1);
        setWrongSlotId(slot.slotId);
        setStageMessage(
          `Chưa đúng chỗ rồi! "${pickedItem.name}" không hợp đặt ở ${slot.hintTag.toLowerCase()} — thử vị trí khác nhé.`
        );

        fxTimerRef.current = window.setTimeout(() => {
          setIsClawDropping(false);
          setWrongSlotId(null);
          setClawPos({ xPct: slot.xPct, yPct: 22 });
        }, 520);
      }
    },
    [
      currentLevel,
      decorState.completedLevels,
      heldItemId,
      mistakesCount,
      onUpdateDecorState,
      placedSlots,
    ]
  );

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!heldItemId || isClawDropping || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setClawPos({ xPct, yPct });
  };

  const handleStageBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    if (!heldItemId) {
      setStageMessage('Chạm chọn một món đồ ở khay dưới để cây gắp kẹp lên nhé.');
      return;
    }

    // Tìm ô trống gần điểm chạm nhất trong bán kính chạm thoải mái trên mobile
    let nearestSlotId: string | null = null;
    let bestDist = Infinity;
    for (const slot of currentLevel.slots) {
      if (placedSlots[slot.slotId]) continue;
      const dx = slot.xPct - clickX;
      const dy = slot.yPct - clickY;
      const dist = Math.hypot(dx, dy);
      if (dist < 14 && dist < bestDist) {
        bestDist = dist;
        nearestSlotId = slot.slotId;
      }
    }

    if (nearestSlotId) {
      triggerDropToSlot(nearestSlotId);
    } else {
      playSoftTap('tap');
      setClawPos({
        xPct: Math.max(10, Math.min(90, clickX)),
        yPct: Math.max(16, Math.min(78, clickY)),
      });
      setStageMessage('Chạm vào một ô đánh dấu vị trí trống trong phòng để đặt món đồ.');
    }
  };

  return (
    <div className="relative z-10 pt-3 pb-1 space-y-4 min-w-0">
      {/* Thanh HUD Tổng Điểm & Điều Hướng Chung */}
      <div className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#0D0A14]/95 border border-transparent px-3.5 py-3 sm:px-4.5 sm:py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
        <SerpentBorderFrame variant="panel" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-xl font-semibold text-[#F4F0FA] truncate">
              🏠 Decor Home — 50 Level
            </h3>
            <p className="text-[11px] sm:text-xs text-[#C3BCD2] truncate tabular-nums">
              <span>Hoàn thành {completedCount}/50 màn</span>
              <span aria-hidden="true" className="mx-1.5 text-[#9E83C7]">·</span>
              <span>Cấp cao nhất: Lv.{decorState.highestUnlockedLevel}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              aria-label={`Tổng điểm phiên ${decorState.totalPoints} điểm`}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#1A1527] to-[#131C1E] border border-[#9ED3BD]/65 shadow-[0_0_18px_rgba(158,211,189,0.22)]"
            >
              <Trophy className="w-4 h-4 text-[#9ED3BD] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold text-[#EBE5F6] tabular-nums">
                {decorState.totalPoints.toLocaleString('en-US')} pts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MÀN HÌNH 1: TITLE MENU (CHƠI NGAY & MENU LEVEL)                     */}
      {/* =================================================================== */}
      {screen === 'TITLE_MENU' && (
        <div className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#110D1B]/95 border border-transparent p-5 sm:p-7 space-y-5">
          <SerpentBorderFrame variant="card" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-5 items-center">
            {/* Minh họa phòng mẫu thu nhỏ */}
            <div className="relative h-[190px] sm:h-[225px] rounded-2xl overflow-hidden border border-[#9E83C7]/45 shadow-lg">
              <DecorRoomBackdropSvg roomTheme="bedroom" />
              <div className="absolute left-[34%] top-[68%] -translate-x-1/2 -translate-y-1/2 w-[90px] h-[60px]">
                <DecorStickerSvg itemId="bed" />
              </div>
              <div className="absolute left-[58%] top-[70%] -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px]">
                <DecorStickerSvg itemId="nightstand" />
              </div>
              <div className="absolute left-[58%] top-[55%] -translate-x-1/2 -translate-y-1/2 w-[34px] h-[38px]">
                <DecorStickerSvg itemId="desk-lamp" />
              </div>
              <div className="absolute left-[75%] top-[34%] -translate-x-1/2 -translate-y-1/2 w-[62px] h-[66px]">
                <DecorStickerSvg itemId="curtain" />
              </div>
              <div className="absolute left-[50%] top-[15%] -translate-x-1/2 -translate-y-1/2 w-[50px] h-[44px]">
                <DecorStickerSvg itemId="pendant-light" />
              </div>
              <div className="absolute inset-x-3 bottom-2.5 rounded-lg bg-[#07060B]/80 backdrop-blur-sm border border-[#9E83C7]/35 px-3 py-1.5 text-[11px] text-[#EBE5F6] flex items-center justify-between">
                <span>6 chủ đề phòng & căn nhà</span>
                <span className="text-[#9ED3BD] font-semibold">50 Level</span>
              </div>
            </div>

            {/* Thông tin & Nút Chơi Ngay + Menu Level */}
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#9ED3BD]">
                  Xếp đồ Sticker · Tư duy không gian
                </p>
                <h4 className="font-display text-2xl sm:text-[26px] font-semibold text-[#F4F0FA] leading-tight mt-1">
                  Sắp Xếp Căn Nhà Mơ Ước
                </h4>
                <p className="mt-2 text-xs sm:text-[13px] text-[#C3BCD2] leading-relaxed">
                  Chạm món đồ ở khay dưới để <strong>Cây Gắp</strong> kẹp lên, rồi chạm đặt vào đúng chỗ trong căn phòng. Màn 1–2 có bóng đen mờ gợi ý; từ màn 3 trở đi hãy tự suy luận qua 50 màn!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('card');
                    startLevel(1);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#9E83C7] via-[#C5B1E6] to-[#9ED3BD] text-[#09070F] text-xs sm:text-sm font-bold whitespace-nowrap shadow-[0_0_22px_rgba(158,131,199,0.35)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Chơi ngay (Level 1)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('nav');
                    setScreen('LEVEL_SELECT');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#161224] border border-[#9E83C7]/55 text-xs sm:text-sm font-semibold text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
                >
                  <Grid2x2 className="w-4 h-4 text-[#9ED3BD] shrink-0" aria-hidden="true" />
                  <span>Menu Level (1–50)</span>
                </button>
              </div>

              {decorState.highestUnlockedLevel > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('card');
                    startLevel(decorState.lastPlayedLevel || decorState.highestUnlockedLevel);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0B0913] border border-[#9ED3BD]/40 text-xs font-medium text-[#9ED3BD] hover:bg-[#9ED3BD]/12 whitespace-nowrap cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Tiếp tục nhanh: Level {decorState.lastPlayedLevel || decorState.highestUnlockedLevel}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MÀN HÌNH 2: MENU CHỌN 50 LEVEL                                      */}
      {/* =================================================================== */}
      {screen === 'LEVEL_SELECT' && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                playSoftTap('nav');
                setScreen('TITLE_MENU');
              }}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-[#120F1D] border border-[#9E83C7]/45 text-xs font-medium text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quay lại</span>
            </button>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
              {(
                [
                  { id: 'all', label: 'Tất cả (50)' },
                  { id: '1-10', label: '1–10' },
                  { id: '11-20', label: '11–20' },
                  { id: '21-30', label: '21–30' },
                  { id: '31-40', label: '31–40' },
                  { id: '41-50', label: '41–50' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setLevelRange(tab.id);
                  }}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    levelRange === tab.id
                      ? 'bg-[#9E83C7]/30 border-[#9ED3BD] text-[#F4F0FA] font-semibold'
                      : 'bg-[#0E0B16] border-[#9E83C7]/28 text-[#C3BCD2] hover:text-[#F4F0FA]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[390px] overflow-y-auto pr-0.5">
            {filteredLevels.map((lv) => {
              const bestPts = decorState.completedLevels[lv.level];
              const isDone = bestPts !== undefined;
              const room = ROOM_THEMES[lv.roomTheme];

              return (
                <button
                  key={lv.level}
                  type="button"
                  onClick={() => {
                    playSoftTap('card');
                    startLevel(lv.level);
                  }}
                  className={`group rounded-xl p-2.5 border text-left flex flex-col justify-between gap-2 transition-all cursor-pointer min-w-0 ${
                    isDone
                      ? 'bg-[#131C1B]/92 border-[#9ED3BD]/65 hover:border-[#EBE5F6]'
                      : 'bg-[#110D1B]/95 border-[#9E83C7]/35 hover:border-[#9ED3BD]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-[#F4F0FA] tabular-nums">
                      Lv.{lv.level < 10 ? `0${lv.level}` : lv.level}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#9ED3BD]">
                        <Check className="w-3 h-3" aria-hidden="true" />
                        <span>Xong</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-[#C3BCD2]">
                        {lv.showSilhouetteHint ? 'Gợi ý' : lv.difficultyLabel}
                      </span>
                    )}
                  </div>

                  <p
                    className="text-[11px] font-medium truncate"
                    style={{ color: room.accentHex }}
                    title={room.name}
                  >
                    {room.name}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-[#C3BCD2] tabular-nums">
                    <span>{lv.slots.length} món</span>
                    <span className="font-semibold text-[#EBE5F6]">
                      {isDone ? `${bestPts} pts` : `+${lv.rewardPoints}`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MÀN HÌNH 3: ĐANG CHƠI (CÂY GẮP + CĂN PHÒNG + KHAY STICKER)           */}
      {/* =================================================================== */}
      {screen === 'PLAYING' && (
        <div className="space-y-3">
          {/* Thanh điều khiển màn chơi */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  setScreen('LEVEL_SELECT');
                }}
                className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-[#120F1D] border border-[#9E83C7]/45 text-[11px] font-medium text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
              >
                <Grid2x2 className="w-3.5 h-3.5 text-[#9ED3BD]" aria-hidden="true" />
                <span>Menu Level</span>
              </button>

              <span className="font-semibold text-[#F4F0FA] truncate tabular-nums">
                Lv.{currentLevel.level}/50 · {currentRoomMeta.name}
              </span>
              <span aria-hidden="true" className="text-[#9E83C7]">·</span>
              <span className="text-[#9ED3BD] font-semibold tabular-nums">
                {placedCount}/{currentLevel.slots.length} món
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[11px] text-[#C3BCD2]">
                {currentLevel.showSilhouetteHint
                  ? 'Có bóng đen gợi ý'
                  : 'Tự tư duy (0 gợi ý)'}
              </span>
              <button
                type="button"
                onClick={() => startLevel(currentLevel.level)}
                title="Xếp lại màn này"
                className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-[#120F1D] border border-[#9E83C7]/40 text-[11px] font-medium text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 text-[#9E83C7]" aria-hidden="true" />
                <span>Xếp lại</span>
              </button>
            </div>
          </div>

          {/* Sân khấu Căn Phòng / Nhà Tương Tác */}
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onClick={handleStageBackgroundClick}
            className="has-serpent-frame relative w-full h-[255px] sm:h-[315px] rounded-2xl overflow-hidden border border-transparent select-none touch-manipulation shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
          >
            <SerpentBorderFrame variant="panel" />
            <DecorRoomBackdropSvg roomTheme={currentLevel.roomTheme} />

            {/* Các vị trí đặt đồ trong phòng */}
            {currentLevel.slots.map((slot) => {
              const itemDef = DECOR_ITEMS[slot.correctItemId];
              const isPlaced = Boolean(placedSlots[slot.slotId]);
              const isWrong = wrongSlotId === slot.slotId;
              const isJustPlaced = justPlacedSlotId === slot.slotId;

              return (
                <motion.button
                  key={slot.slotId}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerDropToSlot(slot.slotId);
                  }}
                  animate={
                    isWrong
                      ? { x: [-5, 5, -4, 4, 0] }
                      : isJustPlaced
                      ? { scale: [1.14, 0.96, 1] }
                      : { x: 0, scale: 1 }
                  }
                  transition={{ duration: 0.28 }}
                  aria-label={
                    isPlaced
                      ? `Đã đặt ${itemDef.name}`
                      : currentLevel.showSilhouetteHint
                      ? `Vị trí gợi ý cho ${itemDef.name}`
                      : `Vị trí trống ${slot.hintTag}`
                  }
                  style={{
                    left: `${slot.xPct}%`,
                    top: `${slot.yPct}%`,
                    width: `${itemDef.widthPx}px`,
                    height: `${itemDef.heightPx}px`,
                    zIndex: isPlaced ? slot.layerZ + 2 : 10,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl transition-colors scale-[0.66] sm:scale-[0.86] md:scale-100 ${
                    isPlaced
                      ? 'cursor-default pointer-events-none'
                      : 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED3BD]'
                  }`}
                >
                  {isPlaced ? (
                    <DecorStickerSvg itemId={slot.correctItemId} />
                  ) : currentLevel.showSilhouetteHint ? (
                    /* Level 1 & 2: Hiệu ứng đen mờ gợi ý */
                    <div
                      className={`relative w-full h-full flex items-center justify-center rounded-xl border border-dashed transition-all ${
                        isWrong
                          ? 'border-rose-400 bg-rose-500/15'
                          : heldItemId
                          ? 'border-[#9ED3BD]/65 bg-[#07060B]/30 hover:bg-[#9ED3BD]/15'
                          : 'border-[#EBE5F6]/35 bg-[#07060B]/22'
                      }`}
                    >
                      <DecorStickerSvg itemId={slot.correctItemId} silhouette />
                    </div>
                  ) : (
                    /* Từ Level 3 trở đi: Ẩn bóng đen mờ gợi ý — chỉ hiện ô chấm đặt đồ tối giản để người chơi tự tư duy */
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-dashed flex items-center justify-center transition-all ${
                        isWrong
                          ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                          : heldItemId
                          ? 'border-[#9ED3BD]/75 bg-[#09070F]/55 text-[#9ED3BD] hover:scale-110 hover:bg-[#9ED3BD]/18'
                          : 'border-[#9E83C7]/45 bg-[#09070F]/38 text-[#C3BCD2]/75'
                      }`}
                    >
                      <span className="text-sm font-bold leading-none">+</span>
                    </div>
                  )}
                </motion.button>
              );
            })}

            {/* Cây Gắp Sticker Di Chuyển Trên Phòng */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 z-30 -translate-x-1/2"
              style={{
                left: `${clawPos.xPct}%`,
                transition: 'left 130ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Trục dây kéo từ trần phòng xuống đến đầu gắp */}
              <div
                className="mx-auto w-[2.5px] bg-gradient-to-b from-[#9E83C7] via-[#EBE5F6] to-[#9ED3BD]"
                style={{
                  height: `${
                    isClawDropping
                      ? Math.min(200, Math.max(40, clawPos.yPct * 2.5))
                      : heldItemId
                      ? Math.max(24, clawPos.yPct * 1.45)
                      : 16
                  }px`,
                  transition: 'height 150ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              {/* Ngàm cây gắp */}
              <div className="relative flex flex-col items-center">
                <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
                  <rect x="14" y="0" width="10" height="7" rx="2.5" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="1.4" />
                  <path
                    d={
                      heldItemId
                        ? 'M14 7L8 16L13 22M24 7L30 16L25 22'
                        : 'M14 7L6 14L10 21M24 7L32 14L28 21'
                    }
                    stroke="#EBE5F6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Món đồ đang được gắp trong ngàm */}
                {heldItemId && (
                  <div
                    className="-mt-2 flex flex-col items-center"
                    style={{
                      width: `${Math.min(72, Math.max(42, DECOR_ITEMS[heldItemId].widthPx * 0.68))}px`,
                      height: `${Math.min(72, Math.max(42, DECOR_ITEMS[heldItemId].heightPx * 0.68))}px`,
                    }}
                  >
                    <DecorStickerSvg itemId={heldItemId} />
                  </div>
                )}
              </div>
            </div>

            {/* Dải thông báo hướng dẫn ngắn ở chân khung phòng */}
            <div className="pointer-events-none absolute inset-x-2.5 bottom-2 z-20 rounded-xl bg-[#07060B]/82 backdrop-blur-sm border border-[#9E83C7]/35 px-3 py-1.5 text-[11px] sm:text-xs text-[#EBE5F6] flex items-center justify-between gap-2">
              <span className="truncate">{stageMessage}</span>
              {heldItemId && (
                <span className="text-[10px] text-[#9ED3BD] font-semibold shrink-0 hidden sm:inline">
                  Đang gắp: {DECOR_ITEMS[heldItemId].name}
                </span>
              )}
            </div>
          </div>

          {/* Khay Đồ Sticker Bên Dưới */}
          <div className="rounded-2xl bg-[#0E0B16]/95 border border-[#9E83C7]/35 p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-2 mb-2 text-[11px] text-[#C3BCD2]">
              <span>
                Khay đồ cần xếp ({trayItems.length} món còn lại)
              </span>
              {heldItemId && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('tap');
                    setHeldItemId(null);
                  }}
                  className="text-[#9ED3BD] hover:underline cursor-pointer"
                >
                  Bỏ gắp ({DECOR_ITEMS[heldItemId].name})
                </button>
              )}
            </div>

            <div className="flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-1">
              {trayItems.map((itemId) => {
                const item = DECOR_ITEMS[itemId];
                const isSelected = heldItemId === itemId;
                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => handlePickTrayItem(itemId)}
                    className={`min-w-[88px] sm:min-w-[100px] max-w-[116px] shrink-0 rounded-xl p-2 border flex flex-col items-center justify-between gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#211A34] border-[#9ED3BD] shadow-[0_0_18px_rgba(158,211,189,0.35)] -translate-y-0.5'
                        : 'bg-[#141020] border-[#9E83C7]/30 hover:border-[#9ED3BD]/65'
                    }`}
                  >
                    <div className="w-11 h-10 flex items-center justify-center">
                      <DecorStickerSvg itemId={itemId} />
                    </div>
                    <span className="text-[10px] sm:text-[10.5px] font-medium text-[#EBE5F6] text-center leading-tight line-clamp-2">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MÀN HÌNH 4: HOÀN THÀNH LEVEL & NHẬN POINTS                          */}
      {/* =================================================================== */}
      {screen === 'LEVEL_COMPLETE' && lastEarnedResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="has-serpent-frame relative overflow-hidden rounded-2xl bg-[#110D1B]/96 border border-transparent p-5 sm:p-7 text-center space-y-4"
        >
          <SerpentBorderFrame variant="card" />

          <div className="relative z-10 max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-7 h-7 ${
                    s <= lastEarnedResult.stars
                      ? 'fill-[#9ED3BD] text-[#9ED3BD] drop-shadow-[0_0_10px_rgba(158,211,189,0.6)]'
                      : 'text-[#4B4163]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#9ED3BD] tabular-nums">
                Hoàn thành Level {currentLevel.level}/50 · {currentRoomMeta.name}
              </p>
              <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F0FA] mt-1">
                Trang Trí Hoàn Hảo!
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#C3BCD2] tabular-nums">
                Nhận được <strong className="text-[#9ED3BD]">+{lastEarnedResult.earnedPoints} Points</strong>{' '}
                · Tổng điểm hiện tại: <strong className="text-[#EBE5F6]">{decorState.totalPoints.toLocaleString('en-US')} pts</strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
              {currentLevel.level < 50 ? (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('card');
                    startLevel(currentLevel.level + 1);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9E83C7] via-[#C5B1E6] to-[#9ED3BD] text-[#09070F] text-xs sm:text-sm font-bold whitespace-nowrap shadow-[0_0_20px_rgba(158,131,199,0.35)] hover:brightness-105 cursor-pointer"
                >
                  <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chơi Level {currentLevel.level + 1}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap('card');
                    startLevel(1);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9E83C7] to-[#9ED3BD] text-[#09070F] text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                >
                  <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chinh phục xong 50/50 · Chơi lại Lv.1</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  setScreen('LEVEL_SELECT');
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-[#161224] border border-[#9E83C7]/55 text-xs font-semibold text-[#EBE5F6] hover:border-[#9ED3BD] whitespace-nowrap cursor-pointer"
              >
                <Grid2x2 className="w-4 h-4 text-[#9ED3BD] shrink-0" aria-hidden="true" />
                <span>Menu Level (1–50)</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
