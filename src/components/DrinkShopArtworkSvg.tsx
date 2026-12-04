import React from 'react';
import type {
  DrinkCustomerProfile,
  FruitKindId,
  TeaFlavorId,
  ToppingKindId,
} from '../data/drinkShopData';

export type CustomerMood = 'happy' | 'waiting' | 'hurry' | 'angry' | 'served';

export const DrinkCustomerAvatarSvg: React.FC<{
  profile: DrinkCustomerProfile;
  mood: CustomerMood;
  className?: string;
}> = ({ profile, mood, className = 'w-16 h-20' }) => {
  const isServed = mood === 'served' || mood === 'happy';
  const isAngry = mood === 'angry' || mood === 'hurry';

  return (
    <svg viewBox="0 0 84 96" className={className} aria-hidden="true">
      {/* Bóng đổ cổ & vai */}
      <path
        d="M16 94 C18 72, 66 72, 68 94 Z"
        fill={profile.shirtColor}
        stroke="#291B3A"
        strokeWidth="2.2"
      />
      <path
        d="M34 73 L42 82 L50 73"
        fill="none"
        stroke={profile.accentColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cổ */}
      <rect x="36" y="61" width="12" height="14" rx="5" fill={profile.skinColor} />

      {/* Tóc sau theo kiểu */}
      {profile.style === 'twin' && (
        <>
          <ellipse cx="17" cy="48" rx="9" ry="18" fill={profile.hairColor} />
          <ellipse cx="67" cy="48" rx="9" ry="18" fill={profile.hairColor} />
          <circle cx="20" cy="33" r="4" fill={profile.accentColor} />
          <circle cx="64" cy="33" r="4" fill={profile.accentColor} />
        </>
      )}
      {profile.style === 'ponytail' && (
        <path
          d="M58 26 C73 28, 76 52, 66 64 C61 54, 59 42, 56 33 Z"
          fill={profile.hairColor}
        />
      )}
      {profile.style === 'bob' && (
        <path
          d="M17 42 C16 20, 68 20, 67 42 L67 60 C62 63, 56 61, 56 56 L28 56 C28 61, 22 63, 17 60 Z"
          fill={profile.hairColor}
        />
      )}

      {/* Khuôn mặt */}
      <ellipse
        cx="42"
        cy="43"
        rx="20"
        ry="21"
        fill={profile.skinColor}
        stroke="#291B3A"
        strokeWidth="2.2"
      />

      {/* Má hồng */}
      <ellipse cx="29" cy="48" rx="4.2" ry="2.4" fill="#FB7185" opacity="0.45" />
      <ellipse cx="55" cy="48" rx="4.2" ry="2.4" fill="#FB7185" opacity="0.45" />

      {/* Tóc mái trước */}
      {profile.style === 'spiky' ? (
        <path
          d="M21 36 C21 16, 63 16, 63 36 L58 28 L50 35 L42 26 L34 35 L27 28 Z"
          fill={profile.hairColor}
        />
      ) : (
        <path
          d="M21 37 C21 17, 63 17, 63 37 C56 29, 48 28, 42 33 C36 28, 28 29, 21 37 Z"
          fill={profile.hairColor}
        />
      )}

      {/* Mũ beret cho khách beret */}
      {profile.style === 'beret' && (
        <g>
          <ellipse
            cx="42"
            cy="20"
            rx="21"
            ry="8"
            fill={profile.accentColor}
            stroke="#291B3A"
            strokeWidth="2"
          />
          <rect x="40" y="10" width="4" height="5" rx="2" fill="#291B3A" />
        </g>
      )}

      {/* Mắt */}
      {mood === 'served' ? (
        <>
          <path
            d="M29 43 Q33 38 37 43"
            fill="none"
            stroke="#291B3A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M47 43 Q51 38 55 43"
            fill="none"
            stroke="#291B3A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="33" cy="43" r="2.7" fill="#1E1B4B" />
          <circle cx="51" cy="43" r="2.7" fill="#1E1B4B" />
          <circle cx="32" cy="42" r="1" fill="#FFFFFF" />
          <circle cx="50" cy="42" r="1" fill="#FFFFFF" />
        </>
      )}

      {/* Lông mày khi vội / giận */}
      {isAngry && (
        <>
          <path d="M28 36 L37 39" stroke="#291B3A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M56 36 L47 39" stroke="#291B3A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {/* Kính cho khách glasses */}
      {profile.style === 'glasses' && (
        <g stroke="#1E293B" strokeWidth="1.8" fill="none">
          <rect x="26.5" y="38.5" width="12" height="9" rx="3" />
          <rect x="45.5" y="38.5" width="12" height="9" rx="3" />
          <line x1="38.5" y1="43" x2="45.5" y2="43" />
        </g>
      )}

      {/* Miệng */}
      {mood === 'served' ? (
        <path
          d="M36 52 Q42 59 48 52 Z"
          fill="#FB7185"
          stroke="#291B3A"
          strokeWidth="1.8"
        />
      ) : isServed ? (
        <path
          d="M37 52 Q42 57 47 52"
          fill="none"
          stroke="#291B3A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : mood === 'waiting' ? (
        <path
          d="M38 53 Q42 55 46 53"
          fill="none"
          stroke="#291B3A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M37 55 Q42 50 47 55"
          fill="none"
          stroke="#291B3A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}

      {/* Giọt mồ hôi khi sắp hết kiên nhẫn */}
      {mood === 'hurry' && (
        <path
          d="M65 30 C69 36, 69 40, 65 40 C61 40, 61 36, 65 30 Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
};

export const LiveDrinkCupSvg: React.FC<{
  hasCup: boolean;
  hasIce: boolean;
  fruitInCup?: FruitKindId;
  liquidColor?: string;
  liquidHighlight?: string;
  topping?: ToppingKindId;
  hasLid: boolean;
  hasStraw: boolean;
  strawColor?: string;
  hasBag: boolean;
  className?: string;
}> = ({
  hasCup,
  hasIce,
  fruitInCup,
  liquidColor,
  liquidHighlight,
  topping,
  hasLid,
  hasStraw,
  strawColor = '#EC4899',
  hasBag,
  className = 'w-20 h-24',
}) => {
  if (!hasCup) {
    return (
      <svg viewBox="0 0 96 112" className={className} aria-hidden="true">
        <ellipse cx="48" cy="97" rx="25" ry="6" fill="#E2E8F0" opacity="0.6" />
        <path
          d="M28 40 L68 40 L61 93 C60 96, 36 96, 35 93 Z"
          fill="rgba(255,255,255,0.45)"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <text
          x="48"
          y="70"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#64748B"
        >
          Lấy cốc
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 112" className={className} aria-hidden="true">
      {/* Đế lót ly */}
      <ellipse cx="48" cy="100" rx="27" ry="6.5" fill="#CBD5E1" opacity="0.7" />

      {/* Bịch đựng phía sau nếu đã đóng bịch */}
      {hasBag && (
        <g>
          <path
            d="M34 32 C34 15, 42 14, 42 29"
            fill="none"
            stroke="#F472B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M62 32 C62 15, 54 14, 54 29"
            fill="none"
            stroke="#F472B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect
            x="20"
            y="43"
            width="56"
            height="58"
            rx="10"
            fill="rgba(253, 242, 248, 0.72)"
            stroke="#EC4899"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Ống hút (cắm xuyên qua nắp) */}
      {hasStraw && (
        <g>
          <path
            d="M52 38 L61 9 L67 11 L58 40 Z"
            fill={strawColor}
            stroke="#1E293B"
            strokeWidth="1.4"
          />
          <path d="M58 18 L64 20" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M55 28 L61 30" stroke="#FFFFFF" strokeWidth="2.2" />
        </g>
      )}

      {/* Thân cốc trong suốt */}
      <path
        d="M27 38 L69 38 L61 94 C60 97, 36 97, 35 94 Z"
        fill="rgba(255, 255, 255, 0.85)"
        stroke="#334155"
        strokeWidth="2.2"
      />

      {/* Lớp nước pha bên trong */}
      {liquidColor && (
        <g>
          <path
            d="M30 49 L66 49 L60 92 C59 94.5, 37 94.5, 36 92 Z"
            fill={liquidColor}
          />
          <ellipse
            cx="48"
            cy="49"
            rx="18"
            ry="3.6"
            fill={liquidHighlight || liquidColor}
          />
        </g>
      )}

      {/* Trái cây cắt lát nếu đã bỏ vào ly (trước khi xay/pha) */}
      {fruitInCup && !liquidColor && (
        <g>
          {fruitInCup === 'fruit-strawberry' && (
            <>
              <circle cx="42" cy="78" r="7" fill="#F43F5E" />
              <circle cx="54" cy="75" r="6" fill="#E11D48" />
            </>
          )}
          {fruitInCup === 'fruit-mango' && (
            <>
              <rect x="37" y="72" width="11" height="11" rx="3" fill="#F59E0B" />
              <rect x="49" y="75" width="10" height="10" rx="3" fill="#FBBF24" />
            </>
          )}
          {fruitInCup === 'fruit-peach' && (
            <>
              <circle cx="43" cy="77" r="7" fill="#FB7185" />
              <circle cx="53" cy="75" r="6" fill="#FDBA74" />
            </>
          )}
          {fruitInCup === 'fruit-orange' && (
            <>
              <circle cx="43" cy="77" r="7" fill="#F97316" />
              <circle cx="53" cy="76" r="6.5" fill="#FDBA74" />
            </>
          )}
          {fruitInCup === 'fruit-avocado' && (
            <>
              <ellipse cx="43" cy="77" rx="7.5" ry="6" fill="#84CC16" />
              <ellipse cx="53" cy="76" rx="6.5" ry="5.5" fill="#65A30D" />
            </>
          )}
        </g>
      )}

      {/* Đá viên */}
      {hasIce && (
        <g opacity="0.9">
          <rect
            x="35"
            y="53"
            width="10"
            height="10"
            rx="2.5"
            transform="rotate(-12 40 58)"
            fill="#E0F2FE"
            stroke="#7DD3FC"
            strokeWidth="1.4"
          />
          <rect
            x="49"
            y="52"
            width="11"
            height="10"
            rx="2.5"
            transform="rotate(14 54 57)"
            fill="#F0F9FF"
            stroke="#7DD3FC"
            strokeWidth="1.4"
          />
          <rect
            x="42"
            y="61"
            width="9"
            height="9"
            rx="2"
            transform="rotate(5 46 65)"
            fill="#E0F2FE"
            stroke="#38BDF8"
            strokeWidth="1.3"
          />
        </g>
      )}

      {/* Topping */}
      {topping === 'topping-boba' && (
        <g>
          {[38, 45, 52, 58, 41, 48, 55].map((cx, i) => (
            <circle
              key={i}
              cx={cx}
              cy={i < 4 ? 89 : 83}
              r="3.4"
              fill="#27160C"
              stroke="#573B26"
              strokeWidth="0.8"
            />
          ))}
        </g>
      )}
      {topping === 'topping-jelly' && (
        <g>
          <rect x="37" y="83" width="7" height="7" rx="1.6" fill="#F43F5E" />
          <rect x="45" y="84" width="7" height="7" rx="1.6" fill="#22C55E" />
          <rect x="53" y="82" width="7" height="7" rx="1.6" fill="#FACC15" />
          <rect x="41" y="76" width="6" height="6" rx="1.5" fill="#A855F7" />
        </g>
      )}
      {topping === 'topping-pudding' && (
        <g>
          <path
            d="M36 78 L60 78 L57 88 L39 88 Z"
            fill="#FDE047"
            stroke="#D97706"
            strokeWidth="1.2"
          />
          <path d="M37 78 L59 78 L58 81 L38 81 Z" fill="#92400E" />
        </g>
      )}
      {topping === 'topping-cheese' && (
        <g>
          <path
            d="M30 48 Q37 42 44 47 Q51 42 58 47 Q63 44 66 48 L65 55 Q58 58 51 54 Q44 58 37 54 Q32 56 30 53 Z"
            fill="#FFFDF5"
            stroke="#FDE68A"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Nắp ly vòm */}
      {hasLid && (
        <g>
          <path
            d="M27 38 C29 22, 67 22, 69 38 Z"
            fill="rgba(224, 242, 254, 0.72)"
            stroke="#0284C7"
            strokeWidth="2"
          />
          <rect
            x="24"
            y="36"
            width="48"
            height="5"
            rx="2.5"
            fill="#F8FAFC"
            stroke="#334155"
            strokeWidth="1.8"
          />
        </g>
      )}

      {/* Mặt trước bịch đựng mờ nhẹ nếu đã đóng bịch */}
      {hasBag && (
        <g>
          <path
            d="M20 68 L76 68 L73 96 C72 100, 24 100, 23 96 Z"
            fill="rgba(251, 207, 232, 0.34)"
            stroke="#EC4899"
            strokeWidth="1.8"
          />
          <text
            x="48"
            y="87"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#9D174D"
          >
            TẦN NHI
          </text>
        </g>
      )}
    </svg>
  );
};

export const CoffeeMachineSvg: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 92 78" className="w-full h-14 sm:h-16" aria-hidden="true">
    {/* Bảng icon hạt cà phê trên đỉnh */}
    <rect x="28" y="2" width="36" height="14" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.8" />
    <ellipse cx="42" cy="9" rx="4.5" ry="3.2" fill="#78350F" transform="rotate(-25 42 9)" />
    <ellipse cx="51" cy="9" rx="4.5" ry="3.2" fill="#92400E" transform="rotate(20 51 9)" />

    {/* Thân máy */}
    <rect x="14" y="16" width="64" height="50" rx="8" fill="#475569" stroke="#1E293B" strokeWidth="2.2" />
    <rect x="20" y="22" width="52" height="14" rx="4" fill="#CBD5E1" />
    <circle cx="32" cy="29" r="4.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
    <circle cx="46" cy="29" r="3" fill={active ? '#22C55E' : '#EF4444'} />
    <circle cx="58" cy="29" r="3" fill="#38BDF8" />

    {/* Vòi chiết xuất + tay cầm */}
    <rect x="33" y="36" width="12" height="7" rx="2" fill="#1E293B" />
    <rect x="49" y="36" width="12" height="7" rx="2" fill="#1E293B" />
    <rect x="23" y="39" width="10" height="3" rx="1.5" fill="#0F172A" />
    <rect x="61" y="39" width="10" height="3" rx="1.5" fill="#0F172A" />

    {/* Dòng cà phê chảy khi active */}
    {active && (
      <g>
        <line x1="39" y1="43" x2="39" y2="57" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="43" x2="55" y2="57" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
      </g>
    )}

    {/* Khay hứng & cốc */}
    <rect x="10" y="64" width="72" height="10" rx="3" fill="#1E293B" />
    <path d="M34 52 L44 52 L43 64 L35 64 Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.5" />
    <path d="M50 52 L60 52 L59 64 L51 64 Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.5" />
  </svg>
);

export const BlenderMachineSvg: React.FC<{ active?: boolean; fluidHex?: string }> = ({
  active,
  fluidHex = '#FB7185',
}) => (
  <svg viewBox="0 0 92 78" className="w-full h-14 sm:h-16" aria-hidden="true">
    {/* Bảng icon trái cây máy xay */}
    <rect x="26" y="2" width="40" height="13" rx="5" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.6" />
    <circle cx="38" cy="8.5" r="3.6" fill="#F43F5E" />
    <circle cx="47" cy="8.5" r="3.6" fill="#FBBF24" />
    <circle cx="56" cy="8.5" r="3.6" fill="#84CC16" />

    {/* Nắp máy xay */}
    <rect x="33" y="16" width="26" height="5" rx="2.5" fill="#E11D48" />
    {/* Cối xay trong suốt */}
    <path
      d="M31 21 L61 21 L57 52 L35 52 Z"
      fill="rgba(224, 242, 254, 0.85)"
      stroke="#0284C7"
      strokeWidth="2"
    />
    {/* Sinh tố bên trong */}
    <path
      d={active ? 'M33 27 L59 27 L56 50 L36 50 Z' : 'M34 36 L58 36 L56 50 L36 50 Z'}
      fill={fluidHex}
      opacity="0.9"
    />
    {/* Lưỡi dao */}
    <path d="M40 46 L52 49 M40 49 L52 46" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

    {/* Đế máy */}
    <path d="M27 52 L65 52 L69 73 L23 73 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
    <circle cx="46" cy="63" r="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.6" />
  </svg>
);

export const TeaFlavorIconSvg: React.FC<{ flavor: TeaFlavorId }> = ({ flavor }) => {
  switch (flavor) {
    case 'tea-classic':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path d="M10 11 L26 11 L24 31 L12 31 Z" fill="#D99B66" stroke="#78350F" strokeWidth="1.8" />
          <circle cx="15" cy="27" r="2" fill="#27160C" />
          <circle cx="19" cy="28" r="2" fill="#27160C" />
          <circle cx="22" cy="26" r="2" fill="#27160C" />
          <path d="M18 11 L21 4" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'tea-matcha':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path
            d="M8 26 C8 13, 21 7, 29 9 C28 21, 20 29, 8 26 Z"
            fill="#4ADE80"
            stroke="#15803D"
            strokeWidth="1.8"
          />
          <path d="M9 26 Q18 18 27 10" stroke="#166534" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 'tea-taro':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <ellipse cx="18" cy="20" rx="9" ry="11" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
          <ellipse cx="18" cy="18" rx="6" ry="7" fill="#E9D5FF" />
          <path d="M18 9 C16 4, 21 4, 19 9" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'tea-peach':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path
            d="M18 11 C25 8, 29 16, 26 23 C23 28, 18 30, 18 30 C18 30, 13 28, 10 23 C7 16, 11 8, 18 11 Z"
            fill="#FB923C"
            stroke="#C2410C"
            strokeWidth="1.8"
          />
          <path d="M18 10 C22 5, 27 6, 24 11" fill="#4ADE80" stroke="#15803D" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const FruitItemSvg: React.FC<{ kind: FruitKindId }> = ({ kind }) => {
  switch (kind) {
    case 'fruit-strawberry':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path
            d="M18 31 C11 27, 8 18, 11 12 C13 9, 23 9, 25 12 C28 18, 25 27, 18 31 Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="1.6"
          />
          <path d="M12 11 L18 7 L24 11 L18 13 Z" fill="#22C55E" />
          <circle cx="15" cy="18" r="1" fill="#FEF08A" />
          <circle cx="21" cy="18" r="1" fill="#FEF08A" />
          <circle cx="18" cy="24" r="1" fill="#FEF08A" />
        </svg>
      );
    case 'fruit-mango':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path
            d="M23 7 C29 10, 29 22, 21 28 C14 32, 8 27, 10 19 C12 12, 17 5, 23 7 Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="1.6"
          />
          <path d="M23 7 L26 4" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'fruit-peach':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path
            d="M18 11 C25 8, 29 16, 26 23 C23 28, 18 30, 18 30 C18 30, 13 28, 10 23 C7 16, 11 8, 18 11 Z"
            fill="#FB7185"
            stroke="#BE123C"
            strokeWidth="1.6"
          />
          <path d="M18 11 C21 6, 26 7, 23 11" fill="#4ADE80" />
        </svg>
      );
    case 'fruit-orange':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <circle cx="18" cy="19" r="10.5" fill="#F97316" stroke="#9A3412" strokeWidth="1.6" />
          <path d="M18 8 C22 5, 26 6, 23 10" fill="#22C55E" />
          <circle cx="14" cy="16" r="1.4" fill="#FED7AA" />
        </svg>
      );
    case 'fruit-avocado':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path
            d="M18 6 C23 6, 27 17, 26 24 C25 29, 22 31, 18 31 C14 31, 11 29, 10 24 C9 17, 13 6, 18 6 Z"
            fill="#4D7C0F"
            stroke="#1A2E05"
            strokeWidth="1.6"
          />
          <ellipse cx="18" cy="20" rx="6" ry="8.5" fill="#BEF264" />
          <circle cx="18" cy="22" r="4" fill="#78350F" />
        </svg>
      );
  }
};

export const ToppingItemSvg: React.FC<{ kind: ToppingKindId }> = ({ kind }) => {
  switch (kind) {
    case 'topping-boba':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path d="M7 18 L29 18 L26 29 L10 29 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="13" cy="18" r="3" fill="#27160C" />
          <circle cx="18" cy="16" r="3" fill="#27160C" />
          <circle cx="23" cy="18" r="3" fill="#27160C" />
          <circle cx="16" cy="22" r="2.8" fill="#27160C" />
          <circle cx="21" cy="22" r="2.8" fill="#27160C" />
        </svg>
      );
    case 'topping-jelly':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <rect x="8" y="16" width="8" height="8" rx="2" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.2" />
          <rect x="15" y="12" width="8" height="8" rx="2" fill="#22C55E" stroke="#166534" strokeWidth="1.2" />
          <rect x="20" y="18" width="8" height="8" rx="2" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
        </svg>
      );
    case 'topping-pudding':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path d="M9 26 L12 14 L24 14 L27 26 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.6" />
          <path d="M12 14 L24 14 L23 17 L13 17 Z" fill="#92400E" />
        </svg>
      );
    case 'topping-cheese':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path
            d="M8 23 C8 16, 13 14, 15 16 C17 11, 22 11, 23 16 C27 16, 28 21, 27 25 L9 25 Z"
            fill="#FFFBEB"
            stroke="#F59E0B"
            strokeWidth="1.6"
          />
          <circle cx="18" cy="18" r="2" fill="#FDE047" />
        </svg>
      );
  }
};

export const PackagingItemSvg: React.FC<{
  kind: 'cup' | 'ice' | 'lid' | 'straw' | 'bag';
}> = ({ kind }) => {
  switch (kind) {
    case 'cup':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path d="M11 10 L25 10 L23 26 L13 26 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M11 15 L25 15 L23 30 L13 30 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.6" />
        </svg>
      );
    case 'ice':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <rect x="7" y="13" width="22" height="16" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.6" />
          <rect x="11" y="9" width="7" height="7" rx="1.5" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.4" />
          <rect x="19" y="10" width="7" height="7" rx="1.5" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'lid':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path d="M9 22 C10 12, 26 12, 27 22 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <rect x="7" y="21" width="22" height="4" rx="2" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
        </svg>
      );
    case 'straw':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <rect x="10" y="16" width="16" height="14" rx="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1.6" />
          <line x1="14" y1="16" x2="11" y2="6" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
          <line x1="18" y1="16" x2="19" y2="5" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="16" x2="26" y2="7" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'bag':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
          <path d="M13 13 C13 7, 23 7, 23 13" fill="none" stroke="#EC4899" strokeWidth="2.2" />
          <path d="M9 13 L27 13 L26 30 L10 30 Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
          <circle cx="18" cy="21" r="2.5" fill="#F43F5E" />
        </svg>
      );
  }
};
