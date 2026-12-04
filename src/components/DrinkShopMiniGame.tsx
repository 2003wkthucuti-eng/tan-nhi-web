import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Play, RotateCcw, Sparkles, Store } from 'lucide-react';
import {
  DRINK_CUSTOMERS,
  DRINK_RECIPES,
  FRUIT_BASKET_METAS,
  TEA_TAP_METAS,
  TOPPING_TRAY_METAS,
  type DrinkCustomerProfile,
  type DrinkRecipe,
  type DrinkShopSessionState,
  type DrinkStationId,
  type FruitKindId,
  type ToppingKindId,
} from '../data/drinkShopData';
import {
  playDrinkActionSound,
  playDrinkServeSuccessSound,
  playDrinkSoftWrongSound,
  playSoftTap,
  type DrinkActionSoundKind,
} from '../utils/soundEffects';
import {
  BlenderMachineSvg,
  CoffeeMachineSvg,
  DrinkCustomerAvatarSvg,
  FruitItemSvg,
  LiveDrinkCupSvg,
  PackagingItemSvg,
  TeaFlavorIconSvg,
  ToppingItemSvg,
  type CustomerMood,
} from './DrinkShopArtworkSvg';

interface DrinkShopMiniGameProps {
  drinkState: DrinkShopSessionState;
  walletMoney: number;
  onUpdateDrinkState: React.Dispatch<React.SetStateAction<DrinkShopSessionState>>;
  onEarnSyncedMoney: (amount: number) => void;
  onExitToHub: () => void;
  onDrinkActivity?: () => void;
}

type ShopScreen = 'TITLE_MENU' | 'PLAYING';

interface ActiveOrder {
  orderKey: number;
  customer: DrinkCustomerProfile;
  recipe: DrinkRecipe;
}

interface CupBuildState {
  hasCup: boolean;
  hasIce: boolean;
  fruitInCup?: FruitKindId;
  liquidColor?: string;
  liquidHighlight?: string;
  topping?: ToppingKindId;
  hasLid: boolean;
  hasStraw: boolean;
  hasBag: boolean;
}

const EMPTY_CUP_BUILD: CupBuildState = {
  hasCup: false,
  hasIce: false,
  hasLid: false,
  hasStraw: false,
  hasBag: false,
};

function pickNextOrder(
  orderKey: number,
  prevCustomerId?: string,
  prevRecipeId?: string
): ActiveOrder {
  const customerPool =
    DRINK_CUSTOMERS.length > 1 && prevCustomerId
      ? DRINK_CUSTOMERS.filter((c) => c.id !== prevCustomerId)
      : DRINK_CUSTOMERS;
  const recipePool =
    DRINK_RECIPES.length > 1 && prevRecipeId
      ? DRINK_RECIPES.filter((r) => r.id !== prevRecipeId)
      : DRINK_RECIPES;

  const customer = customerPool[Math.floor(Math.random() * customerPool.length)];
  const recipe = recipePool[Math.floor(Math.random() * recipePool.length)];
  return { orderKey, customer, recipe };
}

function getSoundKindForStation(stationId: DrinkStationId): DrinkActionSoundKind {
  if (stationId === 'cup') return 'cup';
  if (stationId === 'ice') return 'ice';
  if (stationId === 'coffee') return 'coffee';
  if (stationId === 'blender') return 'blend';
  if (stationId.startsWith('tea-')) return 'pour';
  if (stationId.startsWith('fruit-')) return 'fruit';
  if (stationId.startsWith('topping-')) return 'topping';
  if (stationId === 'lid') return 'lid';
  if (stationId === 'straw') return 'straw';
  return 'bag';
}

export const DrinkShopMiniGame: React.FC<DrinkShopMiniGameProps> = ({
  drinkState,
  walletMoney,
  onUpdateDrinkState,
  onEarnSyncedMoney,
  onExitToHub,
  onDrinkActivity,
}) => {
  const [screen, setScreen] = useState<ShopScreen>('TITLE_MENU');
  const [activeOrder, setActiveOrder] = useState<ActiveOrder>(() => pickNextOrder(1));
  const [stepIndex, setStepIndex] = useState(0);
  const [cupBuild, setCupBuild] = useState<CupBuildState>(EMPTY_CUP_BUILD);
  const [patienceLeftSec, setPatienceLeftSec] = useState(activeOrder.recipe.patienceSec);
  const [combo, setCombo] = useState(0);
  const [orderStatus, setOrderStatus] = useState<'active' | 'served' | 'expired'>('active');
  const [activeMachineFx, setActiveMachineFx] = useState<DrinkStationId | null>(null);
  const [wrongStationId, setWrongStationId] = useState<DrinkStationId | null>(null);
  const [floatingReward, setFloatingReward] = useState<{
    key: number;
    money: number;
    tip: number;
    points: number;
    label: string;
  } | null>(null);
  const [counterHint, setCounterHint] = useState<string>(
    'Chạm vào vòng tròn xanh để pha từng bước cho khách!'
  );

  const nextOrderTimerRef = useRef<number | null>(null);
  const machineFxTimerRef = useRef<number | null>(null);
  const wrongFxTimerRef = useRef<number | null>(null);
  const orderKeyRef = useRef(1);

  const clearTimers = useCallback(() => {
    if (nextOrderTimerRef.current) {
      window.clearTimeout(nextOrderTimerRef.current);
      nextOrderTimerRef.current = null;
    }
    if (machineFxTimerRef.current) {
      window.clearTimeout(machineFxTimerRef.current);
      machineFxTimerRef.current = null;
    }
    if (wrongFxTimerRef.current) {
      window.clearTimeout(wrongFxTimerRef.current);
      wrongFxTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const spawnFreshCustomer = useCallback(
    (prevCustomerId?: string, prevRecipeId?: string) => {
      orderKeyRef.current += 1;
      const next = pickNextOrder(orderKeyRef.current, prevCustomerId, prevRecipeId);
      setActiveOrder(next);
      setStepIndex(0);
      setCupBuild(EMPTY_CUP_BUILD);
      setPatienceLeftSec(next.recipe.patienceSec);
      setOrderStatus('active');
      setActiveMachineFx(null);
      setWrongStationId(null);
      setFloatingReward(null);
      setCounterHint(next.recipe.steps[0]?.instruction || 'Chạm Dàn Cốc để lấy ly');
    },
    []
  );

  const handleStartShop = () => {
    playSoftTap('card');
    clearTimers();
    setCombo(0);
    spawnFreshCustomer();
    setScreen('PLAYING');
    onDrinkActivity?.();
  };

  // Đếm ngược thanh kiên nhẫn dọc của khách
  useEffect(() => {
    if (screen !== 'PLAYING' || orderStatus !== 'active') return;

    const tickMs = 150;
    const interval = window.setInterval(() => {
      setPatienceLeftSec((prev) => {
        const next = Math.max(0, prev - tickMs / 1000);
        if (next <= 0) {
          window.clearInterval(interval);
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [screen, orderStatus, activeOrder.orderKey]);

  // Xử lý khi hết kiên nhẫn
  useEffect(() => {
    if (screen !== 'PLAYING' || orderStatus !== 'active' || patienceLeftSec > 0) return;

    setOrderStatus('expired');
    setCombo(0);
    setCounterHint(`${activeOrder.customer.name} đã rời đi, khách mới sắp tới!`);
    playDrinkSoftWrongSound();

    if (nextOrderTimerRef.current) {
      window.clearTimeout(nextOrderTimerRef.current);
    }
    nextOrderTimerRef.current = window.setTimeout(() => {
      spawnFreshCustomer(activeOrder.customer.id, activeOrder.recipe.id);
    }, 1150);
  }, [
    screen,
    orderStatus,
    patienceLeftSec,
    activeOrder.customer.id,
    activeOrder.customer.name,
    activeOrder.recipe.id,
    spawnFreshCustomer,
  ]);

  const currentStep = activeOrder.recipe.steps[stepIndex];
  const targetStationId: DrinkStationId | null =
    orderStatus === 'active' && currentStep ? currentStep.stationId : null;

  const patienceRatio = Math.max(
    0,
    Math.min(1, patienceLeftSec / activeOrder.recipe.patienceSec)
  );
  const patiencePct = Math.round(patienceRatio * 100);

  const patienceBarColor = useMemo(() => {
    if (patienceRatio >= 0.6) return '#22C55E'; // Xanh lá (vui vẻ)
    if (patienceRatio >= 0.3) return '#FACC15'; // Vàng (chờ lâu)
    return '#EF4444'; // Đỏ (mất kiên nhẫn)
  }, [patienceRatio]);

  const customerMood: CustomerMood = useMemo(() => {
    if (orderStatus === 'served') return 'served';
    if (orderStatus === 'expired') return 'angry';
    if (patienceRatio >= 0.62) return 'happy';
    if (patienceRatio >= 0.3) return 'waiting';
    return 'hurry';
  }, [orderStatus, patienceRatio]);

  const handleStationTap = (stationId: DrinkStationId) => {
    if (screen !== 'PLAYING' || orderStatus !== 'active' || !currentStep) return;

    if (stationId !== currentStep.stationId) {
      playDrinkSoftWrongSound();
      setWrongStationId(stationId);
      setCounterHint(`Chưa tới bước đó! Hãy chạm vòng tròn xanh: ${currentStep.shortLabel}`);
      if (wrongFxTimerRef.current) window.clearTimeout(wrongFxTimerRef.current);
      wrongFxTimerRef.current = window.setTimeout(() => {
        setWrongStationId(null);
      }, 360);
      return;
    }

    // Thao tác đúng vòng tròn xanh!
    if (stationId === 'serve') {
      const tip = patienceRatio >= 0.62 ? 4 : patienceRatio >= 0.3 ? 2 : 0;
      const totalEarned = activeOrder.recipe.basePrice + tip;
      const nextCombo = combo + 1;
      const pointsEarned = 100 + tip * 15 + Math.min(80, (nextCombo - 1) * 15);

      playDrinkServeSuccessSound();
      setOrderStatus('served');
      setCombo(nextCombo);
      setFloatingReward({
        key: Date.now(),
        money: totalEarned,
        tip,
        points: pointsEarned,
        label: tip >= 4 ? 'Siêu tốc! +Tip' : tip > 0 ? 'Vừa ý khách!' : 'Kịp giờ!',
      });
      setCounterHint(`Giao thành công ${activeOrder.recipe.name}! (+$${totalEarned})`);

      onEarnSyncedMoney(totalEarned);
      onUpdateDrinkState((prev) => ({
        sessionRevenue: prev.sessionRevenue + totalEarned,
        sessionPoints: prev.sessionPoints + pointsEarned,
        cupsServed: prev.cupsServed + 1,
        bestCombo: Math.max(prev.bestCombo, nextCombo),
      }));
      onDrinkActivity?.();

      if (nextOrderTimerRef.current) window.clearTimeout(nextOrderTimerRef.current);
      nextOrderTimerRef.current = window.setTimeout(() => {
        spawnFreshCustomer(activeOrder.customer.id, activeOrder.recipe.id);
      }, 950);
      return;
    }

    // Cập nhật hình ảnh ly nước theo từng bước
    playDrinkActionSound(getSoundKindForStation(stationId));
    setActiveMachineFx(stationId);
    if (machineFxTimerRef.current) window.clearTimeout(machineFxTimerRef.current);
    machineFxTimerRef.current = window.setTimeout(() => {
      setActiveMachineFx(null);
    }, 340);

    setCupBuild((prev) => {
      if (stationId === 'cup') return { ...prev, hasCup: true };
      if (stationId === 'ice') return { ...prev, hasIce: true };
      if (stationId.startsWith('fruit-')) {
        return { ...prev, fruitInCup: stationId as FruitKindId };
      }
      if (
        stationId.startsWith('tea-') ||
        stationId === 'blender' ||
        stationId === 'coffee'
      ) {
        return {
          ...prev,
          liquidColor: activeOrder.recipe.liquidColor,
          liquidHighlight: activeOrder.recipe.liquidHighlight,
        };
      }
      if (stationId.startsWith('topping-')) {
        return { ...prev, topping: stationId as ToppingKindId };
      }
      if (stationId === 'lid') return { ...prev, hasLid: true };
      if (stationId === 'straw') return { ...prev, hasStraw: true };
      if (stationId === 'bag') return { ...prev, hasBag: true };
      return prev;
    });

    const nextIdx = stepIndex + 1;
    setStepIndex(nextIdx);
    const nextStep = activeOrder.recipe.steps[nextIdx];
    if (nextStep) {
      setCounterHint(nextStep.instruction);
    }
  };

  const renderGreenCircleOverlay = (isTarget: boolean, compact = false) => {
    if (!isTarget) return null;
    return (
      <>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-2xl border-[3px] border-[#22C55E] shadow-[0_0_16px_rgba(34,197,94,0.75)] z-20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-2xl border-2 border-[#4ADE80]/80 animate-pulse z-20"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 -right-1.5 z-30 flex items-center justify-center rounded-full bg-[#22C55E] text-white font-bold shadow-md ${
            compact ? 'w-4 h-4 text-[9px]' : 'w-5 h-5 text-[10px]'
          }`}
        >
          ●
        </span>
      </>
    );
  };

  return (
    <div
      className="relative w-full max-w-full overflow-x-hidden rounded-[22px] border-2 border-[#FDE68A]/80 shadow-[0_18px_50px_rgba(0,0,0,0.55)] text-slate-900 select-none"
      style={{
        background:
          'linear-gradient(180deg, #FFF7ED 0%, #FFE4E6 42%, #FEF3C7 100%)',
      }}
    >
      {/* Mái hiên quán sọc màu tươi sáng */}
      <div
        className="w-full h-3.5 sm:h-4 border-b-2 border-[#EA580C]/40"
        style={{
          background:
            'repeating-linear-gradient(90deg, #FB7185 0px, #FB7185 22px, #FFFBEB 22px, #FFFBEB 44px)',
        }}
        aria-hidden="true"
      />

      {/* Thanh HUD Quầy Nước: Thoát về Menu, Tên quán, Doanh thu $, Điểm & Ví $ */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-gradient-to-r from-[#FFFBEB] via-[#FFF1F2] to-[#ECFEFF] border-b border-amber-200">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSoftTap('nav');
              clearTimers();
              onExitToHub();
            }}
            className="inline-flex items-center gap-1 min-h-[38px] px-2.5 sm:px-3 rounded-xl bg-white border-2 border-rose-300 text-rose-700 text-xs font-bold shadow-sm hover:bg-rose-50 active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Thoát</span>
          </button>

          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-extrabold text-amber-900 truncate">
              🧋 Quầy Nước Tần Nhi
            </h3>
            <p className="text-[10px] sm:text-[11px] font-semibold text-amber-700/90 truncate tabular-nums">
              Đã bán {drinkState.cupsServed} ly
              {combo > 1 ? ` · Combo x${combo}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 tabular-nums">
          <div className="px-2.5 py-1 rounded-xl bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-extrabold shadow-xs">
            Ví ${walletMoney.toLocaleString('en-US')}
          </div>
          <div className="px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-400 text-amber-900 text-xs font-extrabold shadow-xs">
            +${drinkState.sessionRevenue} · {drinkState.sessionPoints}đ
          </div>
        </div>
      </div>

      {/* MÀN HÌNH CHÀO / MENU QUẦY NƯỚC */}
      {screen === 'TITLE_MENU' && (
        <div className="p-4 sm:p-6 flex flex-col items-center text-center gap-4">
          <div className="w-full max-w-lg rounded-2xl bg-white/90 border-2 border-amber-300 p-4 sm:p-5 shadow-md">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="w-20 h-24 rounded-2xl bg-gradient-to-b from-pink-100 to-amber-50 border-2 border-pink-300 flex items-center justify-center p-1">
                <DrinkCustomerAvatarSvg
                  profile={DRINK_CUSTOMERS[0]}
                  mood="happy"
                  className="w-16 h-20"
                />
              </div>
              <div className="w-20 h-24 rounded-2xl bg-gradient-to-b from-emerald-50 to-sky-50 border-2 border-emerald-300 flex items-center justify-center p-1">
                <LiveDrinkCupSvg
                  hasCup
                  hasIce
                  liquidColor="#65C466"
                  liquidHighlight="#A7F3A8"
                  topping="topping-cheese"
                  hasLid
                  hasStraw
                  strawColor="#15803D"
                  hasBag={false}
                  className="w-18 h-22"
                />
              </div>
            </div>

            <h4 className="font-display text-xl sm:text-2xl font-extrabold text-rose-700">
              Tiệm Trà Sữa & Sinh Tố Rực Rỡ
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Đón khách, xem đơn nước, rồi chạm đúng theo{' '}
              <span className="font-bold text-emerald-700">vòng tròn xanh</span> qua từng
              máy móc & nguyên liệu để pha ly nước chuẩn vị trước khi hết thanh kiên nhẫn!
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-2">
                <p className="text-[10px] font-semibold text-amber-700">Doanh thu</p>
                <p className="text-sm font-extrabold text-amber-900">
                  +${drinkState.sessionRevenue}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2">
                <p className="text-[10px] font-semibold text-emerald-700">Tổng Ví $</p>
                <p className="text-sm font-extrabold text-emerald-900">
                  ${walletMoney.toLocaleString('en-US')}
                </p>
              </div>
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-2">
                <p className="text-[10px] font-semibold text-rose-700">Điểm Phiên</p>
                <p className="text-sm font-extrabold text-rose-900">
                  {drinkState.sessionPoints}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleStartShop}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#10B981] via-[#22C55E] to-[#16A34A] text-white text-sm font-extrabold shadow-[0_6px_18px_rgba(34,197,94,0.4)] hover:brightness-105 active:scale-95 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Mở Quầy Bán Nước</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playSoftTap('nav');
                  onExitToHub();
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              >
                <Store className="w-4 h-4" aria-hidden="true" />
                <span>Về Menu Game</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MÀN HÌNH CHƠI CHÍNH */}
      {screen === 'PLAYING' && (
        <div className="p-2.5 sm:p-4 space-y-2.5">
          {/* KHU VỰC 1: KHÁCH ORDER + THANH KIÊN NHẪN DỌC + LY NƯỚC ĐANG PHA */}
          <div className="grid grid-cols-12 gap-2 items-stretch rounded-2xl bg-gradient-to-b from-[#FFE4E6]/90 via-[#FFF7ED]/95 to-[#FEF3C7]/95 border-2 border-amber-300/90 p-2.5 sm:p-3 shadow-inner">
            {/* Bên trái (7 cột): Khách hàng + Thanh kiên nhẫn dọc + Bong bóng order */}
            <div className="col-span-7 sm:col-span-7 flex items-center gap-1.5 sm:gap-2.5 min-w-0">
              {/* Thanh kiên nhẫn dọc */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                <span className="text-xs leading-none" aria-hidden="true">
                  {customerMood === 'served'
                    ? '🥰'
                    : customerMood === 'happy'
                      ? '😊'
                      : customerMood === 'waiting'
                        ? '😐'
                        : '😣'}
                </span>
                <div
                  className="relative w-3 sm:w-3.5 h-24 sm:h-28 rounded-full bg-slate-900/15 border border-slate-400/50 overflow-hidden flex flex-col justify-end p-0.5"
                  aria-label={`Kiên nhẫn còn ${patiencePct}%`}
                >
                  <div
                    className="w-full rounded-full transition-all duration-150"
                    style={{
                      height: `${patiencePct}%`,
                      backgroundColor: patienceBarColor,
                    }}
                  />
                </div>
                <span className="text-[9px] font-extrabold text-slate-700 tabular-nums">
                  {patiencePct}%
                </span>
              </div>

              {/* Khối Khách + Nút Giao Nước khi tới bước cuối */}
              <motion.button
                type="button"
                onClick={() => handleStationTap('serve')}
                animate={
                  wrongStationId === 'serve'
                    ? { x: [0, -5, 5, -4, 0] }
                    : orderStatus === 'served'
                      ? { y: [0, -6, 0] }
                      : { x: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
                className={`relative flex items-center gap-1.5 sm:gap-2 rounded-2xl p-1.5 sm:p-2 bg-white/80 border-2 border-rose-200 shadow-sm min-w-0 flex-1 text-left transition-transform ${
                  targetStationId === 'serve'
                    ? 'cursor-pointer hover:scale-[1.02] active:scale-95 bg-emerald-50/90'
                    : 'cursor-pointer'
                }`}
              >
                {renderGreenCircleOverlay(targetStationId === 'serve')}

                {/* Avatar khách */}
                <div className="shrink-0 flex flex-col items-center">
                  <DrinkCustomerAvatarSvg
                    profile={activeOrder.customer}
                    mood={customerMood}
                    className="w-12 h-16 sm:w-16 sm:h-20"
                  />
                  <span className="text-[9px] sm:text-[10px] font-bold text-rose-900 truncate max-w-[58px]">
                    {activeOrder.customer.name}
                  </span>
                </div>

                {/* Bong bóng order ly nước & công thức */}
                <div className="min-w-0 flex-1 rounded-xl bg-gradient-to-br from-white to-amber-50 border border-amber-300 px-1.5 py-1.5 shadow-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-12 sm:w-12 sm:h-14 shrink-0">
                      <LiveDrinkCupSvg
                        hasCup
                        hasIce
                        liquidColor={activeOrder.recipe.liquidColor}
                        liquidHighlight={activeOrder.recipe.liquidHighlight}
                        topping={activeOrder.recipe.toppingKind}
                        hasLid
                        hasStraw
                        strawColor={activeOrder.recipe.strawColor}
                        hasBag={false}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-xs font-extrabold text-slate-900 leading-tight line-clamp-2">
                        {activeOrder.recipe.name}
                      </p>
                      <p className="mt-0.5 text-[9px] sm:text-[10px] font-semibold text-amber-800 truncate">
                        {activeOrder.recipe.badgeText}
                      </p>
                      <p className="mt-0.5 text-[10px] font-extrabold text-emerald-700 tabular-nums">
                        +${activeOrder.recipe.basePrice}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Bên phải (5 cột): Ly đang pha chế trực tiếp */}
            <div className="col-span-5 sm:col-span-5 relative flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-sky-50/90 to-white/95 border-2 border-sky-200 p-1.5 sm:p-2 shadow-sm">
              <span className="text-[9px] sm:text-[10px] font-extrabold text-sky-900 truncate max-w-full">
                Ly Đang Pha ({Math.min(stepIndex, activeOrder.recipe.steps.length)}/
                {activeOrder.recipe.steps.length})
              </span>

              <motion.div
                key={`${activeOrder.orderKey}-${stepIndex}`}
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.16 }}
                className="w-16 h-20 sm:w-20 sm:h-24 flex items-center justify-center"
              >
                <LiveDrinkCupSvg
                  hasCup={cupBuild.hasCup}
                  hasIce={cupBuild.hasIce}
                  fruitInCup={cupBuild.fruitInCup}
                  liquidColor={cupBuild.liquidColor}
                  liquidHighlight={cupBuild.liquidHighlight}
                  topping={cupBuild.topping}
                  hasLid={cupBuild.hasLid}
                  hasStraw={cupBuild.hasStraw}
                  strawColor={activeOrder.recipe.strawColor}
                  hasBag={cupBuild.hasBag}
                  className="w-full h-full"
                />
              </motion.div>

              <p className="text-[9px] sm:text-[10px] font-bold text-center text-emerald-800 leading-tight line-clamp-1">
                {targetStationId === 'serve'
                  ? '👉 Chạm Khách để giao!'
                  : currentStep
                    ? currentStep.shortLabel
                    : 'Hoàn tất!'}
              </p>

              {/* Hiệu ứng cộng tiền nổi lên khi giao xong */}
              <AnimatePresence>
                {floatingReward && orderStatus === 'served' && (
                  <motion.div
                    key={floatingReward.key}
                    initial={{ opacity: 0, y: 10, scale: 0.85 }}
                    animate={{ opacity: 1, y: -6, scale: 1 }}
                    exit={{ opacity: 0, y: -18 }}
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center rounded-2xl bg-emerald-500/92 text-white p-2 text-center shadow-lg"
                  >
                    <Sparkles className="w-5 h-5 mb-0.5" aria-hidden="true" />
                    <span className="text-base sm:text-lg font-extrabold tabular-nums">
                      +${floatingReward.money}
                    </span>
                    <span className="text-[10px] font-bold">
                      {floatingReward.label} (+{floatingReward.points}đ)
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Thanh chỉ dẫn thao tác bước hiện tại */}
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900">
            <div className="flex items-center gap-1.5 min-w-0">
              <CheckCircle2
                className="w-4 h-4 text-emerald-600 shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-bold truncate">
                {counterHint}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                playSoftTap('nav');
                spawnFreshCustomer(activeOrder.customer.id, activeOrder.recipe.id);
              }}
              title="Đổi đơn khách khác"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-emerald-300 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100 shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Đổi đơn</span>
            </button>
          </div>

          {/* KHU VỰC 2: MÁY PHA CÀ PHÊ & MÁY XAY SINH TỐ */}
          <div className="grid grid-cols-2 gap-2">
            {/* Máy pha cà phê */}
            <motion.button
              type="button"
              onClick={() => handleStationTap('coffee')}
              animate={wrongStationId === 'coffee' ? { x: [0, -5, 5, -4, 0] } : { x: 0 }}
              transition={{ duration: 0.28 }}
              className="relative flex flex-col items-center justify-between rounded-2xl bg-gradient-to-b from-amber-50 to-orange-100/90 border-2 border-amber-300 p-2 shadow-sm hover:brightness-102 active:scale-95 transition-transform cursor-pointer"
            >
              {renderGreenCircleOverlay(targetStationId === 'coffee')}
              <CoffeeMachineSvg active={activeMachineFx === 'coffee'} />
              <span className="mt-1 text-[11px] font-extrabold text-amber-950 whitespace-nowrap">
                Máy Pha Cà Phê
              </span>
            </motion.button>

            {/* Máy xay sinh tố */}
            <motion.button
              type="button"
              onClick={() => handleStationTap('blender')}
              animate={wrongStationId === 'blender' ? { x: [0, -5, 5, -4, 0] } : { x: 0 }}
              transition={{ duration: 0.28 }}
              className="relative flex flex-col items-center justify-between rounded-2xl bg-gradient-to-b from-sky-50 to-cyan-100/90 border-2 border-sky-300 p-2 shadow-sm hover:brightness-102 active:scale-95 transition-transform cursor-pointer"
            >
              {renderGreenCircleOverlay(targetStationId === 'blender')}
              <BlenderMachineSvg
                active={activeMachineFx === 'blender'}
                fluidHex={activeOrder.recipe.liquidColor}
              />
              <span className="mt-1 text-[11px] font-extrabold text-sky-950 whitespace-nowrap">
                Máy Xay Sinh Tố
              </span>
            </motion.button>
          </div>

          {/* KHU VỰC 3: MÁY TRÀ SỮA VÒI GẠT KIỂU MÁY LÀM KEM (4 VỊ + BẢNG ICON NHẬN DẠNG TRÊN MỖI VÒI) */}
          <div className="rounded-2xl bg-gradient-to-b from-purple-100/95 via-pink-50/95 to-white border-2 border-purple-300 p-2 sm:p-2.5 shadow-sm">
            <div className="flex items-center justify-between mb-1.5 px-1">
              <span className="text-[11px] sm:text-xs font-extrabold text-purple-950">
                🧋 Máy Trà Sữa Vòi Gạt
              </span>
              <span className="text-[10px] font-semibold text-purple-700">
                Chọn đúng vị trên bảng icon
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {TEA_TAP_METAS.map((tap) => {
                const isTarget = targetStationId === tap.id;
                const isWrong = wrongStationId === tap.id;
                const isPouring = activeMachineFx === tap.id;
                return (
                  <motion.button
                    key={tap.id}
                    type="button"
                    onClick={() => handleStationTap(tap.id)}
                    animate={isWrong ? { x: [0, -4, 4, -3, 0] } : { x: 0 }}
                    transition={{ duration: 0.26 }}
                    className="relative flex flex-col items-center rounded-xl bg-white/95 border-2 border-purple-200 p-1.5 shadow-xs hover:bg-purple-50/70 active:scale-95 transition-transform cursor-pointer min-w-0"
                  >
                    {renderGreenCircleOverlay(isTarget, true)}

                    {/* Bảng icon nhận dạng đặt phía trên vòi */}
                    <div
                      className="w-full rounded-lg border border-slate-300/80 py-0.5 px-1 flex flex-col items-center justify-center shadow-2xs"
                      style={{ backgroundColor: tap.badgeBg }}
                    >
                      <TeaFlavorIconSvg flavor={tap.id} />
                      <span className="text-[9px] font-extrabold text-slate-900 truncate max-w-full leading-tight">
                        {tap.signLabel}
                      </span>
                    </div>

                    {/* Bình trà & Cần gạt vòi kiểu máy làm kem */}
                    <div className="relative mt-1 w-full flex flex-col items-center">
                      <div
                        className="w-9 sm:w-11 h-5 rounded-t-md border border-slate-400/70"
                        style={{ backgroundColor: tap.tankHex }}
                      />
                      {/* Cần gạt vòi */}
                      <div className="relative w-10 h-6 flex items-center justify-center bg-slate-200 border border-slate-400 rounded-b-md">
                        <div
                          className={`w-2 h-4 rounded-full bg-slate-700 transition-transform duration-150 ${
                            isPouring ? 'translate-y-1.5 rotate-12 bg-rose-600' : ''
                          }`}
                        />
                      </div>
                      {/* Vòi rót + tia nước */}
                      <div className="w-3 h-2 bg-slate-500 rounded-b-sm" />
                      {isPouring && (
                        <div
                          className="w-1.5 h-3 rounded-full animate-pulse"
                          style={{ backgroundColor: tap.liquidHex }}
                        />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* KHU VỰC 4: RỔ TRÁI CÂY ĐỦ LOẠI & KHAY TOPPING NHIỀU LOẠI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Rổ trái cây tươi */}
            <div className="rounded-2xl bg-gradient-to-b from-amber-100/95 to-orange-100/90 border-2 border-amber-400/80 p-2 shadow-sm">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[11px] font-extrabold text-amber-950">
                  🍓 Rổ Trái Cây Tươi
                </span>
                <span className="text-[10px] font-semibold text-amber-800">5 vị</span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {FRUIT_BASKET_METAS.map((fruit) => {
                  const isTarget = targetStationId === fruit.id;
                  const isWrong = wrongStationId === fruit.id;
                  return (
                    <motion.button
                      key={fruit.id}
                      type="button"
                      onClick={() => handleStationTap(fruit.id)}
                      animate={isWrong ? { x: [0, -4, 4, 0] } : { x: 0 }}
                      className="relative min-h-[54px] flex flex-col items-center justify-center rounded-xl border border-amber-300/90 p-1 shadow-2xs active:scale-95 transition-transform cursor-pointer"
                      style={{ backgroundColor: fruit.bgTint }}
                    >
                      {renderGreenCircleOverlay(isTarget, true)}
                      <FruitItemSvg kind={fruit.id} />
                      <span className="text-[9.5px] font-extrabold text-slate-900 truncate max-w-full">
                        {fruit.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Khay topping nhiều loại */}
            <div className="rounded-2xl bg-gradient-to-b from-cyan-50/95 to-sky-100/90 border-2 border-sky-300 p-2 shadow-sm">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[11px] font-extrabold text-sky-950">
                  🧋 Khay Topping
                </span>
                <span className="text-[10px] font-semibold text-sky-800">4 loại</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {TOPPING_TRAY_METAS.map((top) => {
                  const isTarget = targetStationId === top.id;
                  const isWrong = wrongStationId === top.id;
                  return (
                    <motion.button
                      key={top.id}
                      type="button"
                      onClick={() => handleStationTap(top.id)}
                      animate={isWrong ? { x: [0, -4, 4, 0] } : { x: 0 }}
                      className="relative min-h-[54px] flex flex-col items-center justify-center rounded-xl border border-sky-300 p-1 shadow-2xs active:scale-95 transition-transform cursor-pointer"
                      style={{ backgroundColor: top.bgTint }}
                    >
                      {renderGreenCircleOverlay(isTarget, true)}
                      <ToppingItemSvg kind={top.id} />
                      <span className="text-[9px] font-extrabold text-slate-900 truncate max-w-full">
                        {top.shortName}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* KHU VỰC 5: DÀN CỐC, THÙNG ĐÁ, NẮP LY, ỐNG HÚT & BỊCH ĐỰNG */}
          <div className="rounded-2xl bg-gradient-to-r from-rose-100/95 via-amber-50/95 to-emerald-100/95 border-2 border-rose-300/80 p-2 shadow-sm">
            <div className="grid grid-cols-5 gap-1.5">
              {(
                [
                  { id: 'cup', label: 'Dàn Cốc', bg: '#E0F2FE' },
                  { id: 'ice', label: 'Thùng Đá', bg: '#ECFEFF' },
                  { id: 'lid', label: 'Nắp Ly', bg: '#F8FAFC' },
                  { id: 'straw', label: 'Ống Hút', bg: '#FEF3C7' },
                  { id: 'bag', label: 'Bịch Đựng', bg: '#FCE7F3' },
                ] as const
              ).map((item) => {
                const isTarget = targetStationId === item.id;
                const isWrong = wrongStationId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleStationTap(item.id)}
                    animate={isWrong ? { x: [0, -4, 4, 0] } : { x: 0 }}
                    className="relative min-h-[56px] flex flex-col items-center justify-center rounded-xl border-2 border-white/90 p-1 shadow-xs active:scale-95 transition-transform cursor-pointer"
                    style={{ backgroundColor: item.bg }}
                  >
                    {renderGreenCircleOverlay(isTarget, true)}
                    <PackagingItemSvg kind={item.id} />
                    <span className="text-[9.5px] sm:text-[10px] font-extrabold text-slate-900 truncate max-w-full">
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
