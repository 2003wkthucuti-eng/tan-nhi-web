import React, { useEffect, useMemo, useState } from 'react';
import { useSiteTheme } from '../themes/siteThemes';

export type SerpentBorderVariant = 'card' | 'modal' | 'button' | 'drawer' | 'panel';

interface SerpentBorderFrameProps {
  variant?: SerpentBorderVariant;
  className?: string;
}

/**
 * Hệ tọa độ 240x240 với slice = 32 -> vùng cạnh dài 176 (tỷ lệ 5.5x bề rộng viền).
 * Nhờ tỷ lệ 5.5x này, mỗi khúc uốn chữ S kéo dài thanh thoát (~45-60px trên màn hình)
 * và thân rắn mảnh gọn (~2-3px), ôm sát thẻ chữ nhật thuôn mà không bị gãy khúc hay thô dày.
 */
const VARIANT_METRICS: Record<
  SerpentBorderVariant,
  {
    borderWidth: string;
    amplitude: number;
    bodyWidth: number;
    shadowWidth: number;
    denseScales: boolean;
  }
> = {
  button: {
    borderWidth: '7px',
    amplitude: 5.2,
    bodyWidth: 7.4,
    shadowWidth: 10.5,
    denseScales: false,
  },
  panel: {
    borderWidth: '8px',
    amplitude: 5.6,
    bodyWidth: 7.6,
    shadowWidth: 10.8,
    denseScales: true,
  },
  card: {
    borderWidth: '9px',
    amplitude: 6.0,
    bodyWidth: 8.0,
    shadowWidth: 11.4,
    denseScales: true,
  },
  modal: {
    borderWidth: '11px',
    amplitude: 6.2,
    bodyWidth: 8.4,
    shadowWidth: 12.0,
    denseScales: true,
  },
  drawer: {
    borderWidth: '11px',
    amplitude: 6.2,
    bodyWidth: 8.4,
    shadowWidth: 12.0,
    denseScales: true,
  },
};

function useMoonlightSilverObserver(): boolean {
  const [isMoonlight, setIsMoonlight] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('moonlight-silver-mode');
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsMoonlight(root.classList.contains('moonlight-silver-mode'));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isMoonlight;
}

/**
 * Tạo 1 chu kỳ sóng chữ S mềm mại, thanh mảnh trên đoạn cạnh dài 176 (từ 32 -> 208)
 * trong hệ tọa độ 240x240 (slice = 32), khớp tiếp tuyến chính xác tại hai đầu để lặp tròn mượt.
 */
function buildEdgeWaves(amp: number): {
  topPath: string;
  bottomPath: string;
  leftPath: string;
  rightPath: string;
  scalePoints: Array<{ x: number; y: number; rot: number; alt: boolean }>;
} {
  const c = amp * 1.32;
  const edge = 14;
  const opp = 226;

  // Top edge (y = 14): 32 -> 120 -> 208
  const topPath = [
    `M 32 ${edge}`,
    `C 61 ${(edge + c).toFixed(2)}, 91 ${(edge + c).toFixed(2)}, 120 ${edge}`,
    `C 149 ${(edge - c).toFixed(2)}, 179 ${(edge - c).toFixed(2)}, 208 ${edge}`,
  ].join(' ');

  // Bottom edge (y = 226): 32 -> 120 -> 208
  const bottomPath = [
    `M 32 ${opp}`,
    `C 61 ${(opp - c).toFixed(2)}, 91 ${(opp - c).toFixed(2)}, 120 ${opp}`,
    `C 149 ${(opp + c).toFixed(2)}, 179 ${(opp + c).toFixed(2)}, 208 ${opp}`,
  ].join(' ');

  // Left edge (x = 14): 32 -> 120 -> 208
  const leftPath = [
    `M ${edge} 32`,
    `C ${(edge + c).toFixed(2)} 61, ${(edge + c).toFixed(2)} 91, ${edge} 120`,
    `C ${(edge - c).toFixed(2)} 149, ${(edge - c).toFixed(2)} 179, ${edge} 208`,
  ].join(' ');

  // Right edge (x = 226): 32 -> 120 -> 208
  const rightPath = [
    `M ${opp} 32`,
    `C ${(opp - c).toFixed(2)} 61, ${(opp - c).toFixed(2)} 91, ${opp} 120`,
    `C ${(opp + c).toFixed(2)} 149, ${(opp + c).toFixed(2)} 179, ${opp} 208`,
  ].join(' ');

  const scalePoints: Array<{ x: number; y: number; rot: number; alt: boolean }> = [];
  const steps = [46, 66, 86, 106, 134, 154, 174, 194];

  steps.forEach((pos, idx) => {
    const phase = ((pos - 32) / 176) * Math.PI * 2;
    const offset = Math.sin(phase) * amp;
    const slope = Math.cos(phase) * (amp * 0.09);
    const deg = (Math.atan(slope) * 180) / Math.PI;
    const alt = idx % 2 === 0;

    scalePoints.push({ x: pos, y: edge + offset, rot: deg, alt });
    scalePoints.push({ x: pos, y: opp - offset, rot: -deg, alt: !alt });
    scalePoints.push({ x: edge + offset, y: pos, rot: 90 - deg, alt });
    scalePoints.push({ x: opp - offset, y: pos, rot: 90 + deg, alt: !alt });
  });

  return { topPath, bottomPath, leftPath, rightPath, scalePoints };
}

function buildSerpentBorderDataUri(params: {
  variant: SerpentBorderVariant;
  bgColor: string;
  accentColor: string;
  brightColor: string;
  softColor: string;
}): string {
  const { variant, bgColor, accentColor, brightColor, softColor } = params;
  const { amplitude, bodyWidth, shadowWidth, denseScales } = VARIANT_METRICS[variant];
  const { topPath, bottomPath, leftPath, rightPath, scalePoints } = buildEdgeWaves(amplitude);

  // 4 góc bo ôm gọn vào khung (14..226) nối tiếp tuyến mượt với 4 cạnh
  const topLeftCorner = `M 14 32 C 11 19, 19 11, 32 14`;
  const topRightCorner = `M 208 14 C 221 11, 229 19, 226 32`;
  const bottomRightCorner = `M 226 208 C 229 221, 221 229, 208 226`;
  const bottomLeftCorner = `M 14 208 C 11 221, 19 229, 32 226`;
  const bottomRightTailCurl = `M 222 222 C 216 220, 211 215, 208 208`;

  const combinedBody = [
    topPath,
    topRightCorner,
    rightPath,
    bottomRightCorner,
    bottomPath,
    bottomLeftCorner,
    leftPath,
    topLeftCorner,
  ].join(' ');

  const scalesMarkup = (denseScales ? scalePoints : scalePoints.filter((_, i) => i % 2 === 0))
    .map(
      (pt) =>
        `<polygon points="0,-1.8 2.8,0 0,1.8 -2.8,0" transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(
          1
        )}) rotate(${pt.rot.toFixed(1)})" fill="${pt.alt ? brightColor : softColor}" fill-opacity="${
          pt.alt ? '0.62' : '0.68'
        }" />`
    )
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240" fill="none">
  <defs>
    <linearGradient id="sb" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${brightColor}" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="${accentColor}" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="${softColor}" stop-opacity="0.94"/>
    </linearGradient>
  </defs>

  <!-- Bóng tách nền mảnh giúp nét rắn sắc rõ trên mọi màu nền -->
  <path d="${combinedBody}" stroke="${bgColor}" stroke-width="${shadowWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.88"/>

  <!-- Thân rắn thanh mảnh uốn lượn -->
  <path d="${combinedBody}" stroke="url(#sb)" stroke-width="${bodyWidth}" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Đường sống lưng ánh trăng mảnh -->
  <path d="${combinedBody}" stroke="${brightColor}" stroke-width="1.75" stroke-opacity="0.48" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Vảy rắn mảnh đan xen dọc thân -->
  ${scalesMarkup}

  <!-- Điểm nhấn nhẹ tại 2 góc Trên-Phải & Dưới-Trái -->
  <circle cx="222" cy="18" r="2" fill="${brightColor}" fill-opacity="0.85"/>
  <circle cx="18" cy="222" r="2" fill="${brightColor}" fill-opacity="0.85"/>

  <!-- Đầu rắn chạm khắc thanh thoát tại góc Trên-Trái -->
  <g transform="translate(17 16) rotate(40)">
    <path d="M -6.5 -4.2 Q 0 -6 8.2 -2.6 Q 11.8 0 8.2 2.6 Q 0 6 -6.5 4.2 Q -9 0 -6.5 -4.2 Z" fill="${bgColor}" fill-opacity="0.92" stroke="${brightColor}" stroke-width="1.25"/>
    <path d="M -5.2 -3.2 Q 0.8 -4.6 7.2 -1.9 Q 10 0 7.2 1.9 Q 0.8 4.6 -5.2 3.2 Z" fill="${accentColor}" fill-opacity="0.95"/>
    <ellipse cx="3.6" cy="-2.1" rx="1.35" ry="0.85" fill="${softColor}"/>
    <ellipse cx="3.6" cy="2.1" rx="1.35" ry="0.85" fill="${softColor}"/>
    <path d="M 9.4 0 L 13.6 0 M 13.6 0 L 16 -1.6 M 13.6 0 L 16 1.6" stroke="${brightColor}" stroke-width="1.05" stroke-linecap="round"/>
  </g>

  <!-- Đuôi rắn thuôn mảnh tại góc Dưới-Phải -->
  <path d="${bottomRightTailCurl}" stroke="${bgColor}" stroke-width="5.2" stroke-linecap="round" stroke-opacity="0.86"/>
  <path d="${bottomRightTailCurl}" stroke="${accentColor}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M 218 220 C 214 217, 211 213, 208 207" stroke="${brightColor}" stroke-width="1.4" stroke-linecap="round"/>
  <circle cx="207.5" cy="206.5" r="1.3" fill="${softColor}"/>
</svg>`.trim();

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Khung viền thân rắn uốn lượn thanh mảnh, tự co giãn theo kích thước thẻ/nút/modal mà không làm méo tỷ lệ.
 */
export const SerpentBorderFrame: React.FC<SerpentBorderFrameProps> = ({
  variant = 'card',
  className = '',
}) => {
  const { activeTheme } = useSiteTheme();
  const isMoonlight = useMoonlightSilverObserver();

  const metrics = VARIANT_METRICS[variant];

  const borderImageSource = useMemo(() => {
    const bgColor = isMoonlight ? '#070B12' : activeTheme.bgColor;
    const accentColor = isMoonlight ? '#B2C6E2' : activeTheme.accentColor;
    const brightColor = isMoonlight ? '#EDF4FC' : activeTheme.brightColor;
    const softColor = isMoonlight ? '#D6E6FA' : activeTheme.swatchTo || activeTheme.brightColor;

    return buildSerpentBorderDataUri({
      variant,
      bgColor,
      accentColor,
      brightColor,
      softColor,
    });
  }, [
    variant,
    isMoonlight,
    activeTheme.bgColor,
    activeTheme.accentColor,
    activeTheme.brightColor,
    activeTheme.swatchTo,
  ]);

  return (
    <span
      aria-hidden="true"
      className={`serpent-border-overlay pointer-events-none absolute inset-0 z-20 block ${className}`}
      style={{
        borderStyle: 'solid',
        borderColor: 'transparent',
        borderWidth: metrics.borderWidth,
        borderImageSource,
        borderImageSlice: '32',
        borderImageWidth: metrics.borderWidth,
        borderImageRepeat: 'round',
      }}
    />
  );
};
