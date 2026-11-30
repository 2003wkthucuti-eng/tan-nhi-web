import React, { useEffect, useMemo, useState } from 'react';
import { useSiteTheme } from '../themes/siteThemes';

export type SerpentBorderVariant = 'card' | 'modal' | 'button' | 'drawer' | 'panel';

interface SerpentBorderFrameProps {
  variant?: SerpentBorderVariant;
  className?: string;
}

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
    borderWidth: '8px',
    amplitude: 5.5,
    bodyWidth: 9.6,
    shadowWidth: 13.5,
    denseScales: false,
  },
  panel: {
    borderWidth: '10px',
    amplitude: 6.5,
    bodyWidth: 9.2,
    shadowWidth: 13,
    denseScales: true,
  },
  card: {
    borderWidth: '12px',
    amplitude: 7.2,
    bodyWidth: 9.2,
    shadowWidth: 13,
    denseScales: true,
  },
  modal: {
    borderWidth: '14px',
    amplitude: 7.5,
    bodyWidth: 9.4,
    shadowWidth: 13.4,
    denseScales: true,
  },
  drawer: {
    borderWidth: '14px',
    amplitude: 7.5,
    bodyWidth: 9.4,
    shadowWidth: 13.4,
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
 * Tạo đường cong sóng chữ S liên tục dọc theo 4 cạnh trong hệ tọa độ 9-slice 180x180 (slice = 45).
 * Đảm bảo đạo hàm hai đầu khớp chính xác tại x=45, 135 và y=45, 135 để viền lặp không bị gãy khúc.
 */
function buildEdgeWaves(amp: number): {
  topPath: string;
  bottomPath: string;
  leftPath: string;
  rightPath: string;
  scalePoints: Array<{ x: number; y: number; rot: number; alt: boolean }>;
} {
  const c = amp * 1.32;
  // Top edge (yCenter = 20), từ x = 45 -> 135 (2 chu kỳ 45px, bắt đầu đi xuống-phải tại x=45)
  const topPath = [
    `M 45 20`,
    `C 52.5 ${(20 + c).toFixed(2)}, 60 ${(20 + c).toFixed(2)}, 67.5 20`,
    `C 75 ${(20 - c).toFixed(2)}, 82.5 ${(20 - c).toFixed(2)}, 90 20`,
    `C 97.5 ${(20 + c).toFixed(2)}, 105 ${(20 + c).toFixed(2)}, 112.5 20`,
    `C 120 ${(20 - c).toFixed(2)}, 127.5 ${(20 - c).toFixed(2)}, 135 20`,
  ].join(' ');

  // Bottom edge (yCenter = 160), đối xứng mượt với Top edge
  const bottomPath = [
    `M 45 160`,
    `C 52.5 ${(160 - c).toFixed(2)}, 60 ${(160 - c).toFixed(2)}, 67.5 160`,
    `C 75 ${(160 + c).toFixed(2)}, 82.5 ${(160 + c).toFixed(2)}, 90 160`,
    `C 97.5 ${(160 - c).toFixed(2)}, 105 ${(160 - c).toFixed(2)}, 112.5 160`,
    `C 120 ${(160 + c).toFixed(2)}, 127.5 ${(160 + c).toFixed(2)}, 135 160`,
  ].join(' ');

  // Left edge (xCenter = 20), từ y = 45 -> 135 (bắt đầu đi xuống-phải tại y=45)
  const leftPath = [
    `M 20 45`,
    `C ${(20 + c).toFixed(2)} 52.5, ${(20 + c).toFixed(2)} 60, 20 67.5`,
    `C ${(20 - c).toFixed(2)} 75, ${(20 - c).toFixed(2)} 82.5, 20 90`,
    `C ${(20 + c).toFixed(2)} 97.5, ${(20 + c).toFixed(2)} 105, 20 112.5`,
    `C ${(20 - c).toFixed(2)} 120, ${(20 - c).toFixed(2)} 127.5, 20 135`,
  ].join(' ');

  // Right edge (xCenter = 160), từ y = 45 -> 135 (bắt đầu đi xuống-trái tại y=45)
  const rightPath = [
    `M 160 45`,
    `C ${(160 - c).toFixed(2)} 52.5, ${(160 - c).toFixed(2)} 60, 160 67.5`,
    `C ${(160 + c).toFixed(2)} 75, ${(160 + c).toFixed(2)} 82.5, 160 90`,
    `C ${(160 - c).toFixed(2)} 97.5, ${(160 - c).toFixed(2)} 105, 160 112.5`,
    `C ${(160 + c).toFixed(2)} 120, ${(160 + c).toFixed(2)} 127.5, 160 135`,
  ].join(' ');

  const scalePoints: Array<{ x: number; y: number; rot: number; alt: boolean }> = [];
  const halfSteps = [50.6, 56.25, 61.9, 73.1, 78.75, 84.4, 95.6, 101.25, 106.9, 118.1, 123.75, 129.4];

  halfSteps.forEach((pos, idx) => {
    const phase = ((pos - 45) / 45) * Math.PI * 2;
    const offset = Math.sin(phase) * amp;
    const slope = Math.cos(phase) * (amp * 0.14);
    const deg = (Math.atan(slope) * 180) / Math.PI;
    const alt = idx % 2 === 0;

    // Top & Bottom scales
    scalePoints.push({ x: pos, y: 20 + offset, rot: deg, alt });
    scalePoints.push({ x: pos, y: 160 - offset, rot: -deg, alt: !alt });
    // Left & Right scales
    scalePoints.push({ x: 20 + offset, y: pos, rot: 90 - deg, alt });
    scalePoints.push({ x: 160 - offset, y: pos, rot: 90 + deg, alt: !alt });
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

  // 4 góc nối liền mạch với điểm (45,20), (135,20), (160,45), (160,135), (135,160), (45,160), (20,135), (20,45)
  const topLeftCorner = `M 20 45 C 12 35, 11 20, 18 14 C 25 9, 36 13, 45 20`;
  const topRightCorner = `M 135 20 C 143 12, 155 10, 162 17 C 168 23, 166 35, 160 45`;
  const bottomLeftCorner = `M 20 135 C 13 145, 11 157, 18 163 C 25 169, 36 166, 45 160`;
  const bottomRightTailA = `M 160 135 C 167 146, 168 158, 160 164 C 152 169, 142 166, 135 160`;
  const bottomRightTailCurl = `M 158 162 C 152 160, 146 154, 144 147`;

  const combinedBody = [
    topPath,
    topRightCorner,
    rightPath,
    bottomRightTailA,
    bottomPath,
    bottomLeftCorner,
    leftPath,
    topLeftCorner,
  ].join(' ');

  const scalesMarkup = (denseScales ? scalePoints : scalePoints.filter((_, i) => i % 2 === 0))
    .map(
      (pt) =>
        `<polygon points="0,-2.3 3.2,0 0,2.3 -3.2,0" transform="translate(${pt.x.toFixed(1)} ${pt.y.toFixed(
          1
        )}) rotate(${pt.rot.toFixed(1)})" fill="${pt.alt ? brightColor : softColor}" fill-opacity="${
          pt.alt ? '0.64' : '0.7'
        }" />`
    )
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none">
  <defs>
    <linearGradient id="sb" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${brightColor}" stop-opacity="0.96"/>
      <stop offset="48%" stop-color="${accentColor}" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="${softColor}" stop-opacity="0.94"/>
    </linearGradient>
  </defs>

  <!-- Viền bóng tối tách nền giúp thân rắn nổi bật ở mọi theme -->
  <path d="${combinedBody}" stroke="${bgColor}" stroke-width="${shadowWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.9"/>

  <!-- Thân rắn chính uốn lượn -->
  <path d="${combinedBody}" stroke="url(#sb)" stroke-width="${bodyWidth}" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Sống lưng ánh trăng mảnh chạy dọc thân -->
  <path d="${combinedBody}" stroke="${brightColor}" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Vảy rắn mảnh đan xen dọc các khúc uốn -->
  ${scalesMarkup}

  <!-- Vảy nhấn tại 2 khúc uốn góc Trên-Phải & Dưới-Trái -->
  <circle cx="158" cy="18" r="2.2" fill="${brightColor}" fill-opacity="0.85"/>
  <circle cx="163" cy="26" r="1.6" fill="${softColor}" fill-opacity="0.8"/>
  <circle cx="20" cy="160" r="2.2" fill="${brightColor}" fill-opacity="0.85"/>
  <circle cx="28" cy="164" r="1.6" fill="${softColor}" fill-opacity="0.8"/>

  <!-- Đầu rắn chạm khắc tại góc Trên-Trái -->
  <g transform="translate(22 18) rotate(36)">
    <path d="M -8 -5.5 Q 0 -7.5 10 -3.2 Q 14.5 0 10 3.2 Q 0 7.5 -8 5.5 Q -11 0 -8 -5.5 Z" fill="${bgColor}" fill-opacity="0.92" stroke="${brightColor}" stroke-width="1.35"/>
    <path d="M -6.5 -4.2 Q 1 -5.8 8.8 -2.4 Q 12.2 0 8.8 2.4 Q 1 5.8 -6.5 4.2 Z" fill="${accentColor}" fill-opacity="0.95"/>
    <!-- Vảy đỉnh đầu & cặp mắt ngọc sáng -->
    <polygon points="-2,0 2.5,-2.3 6.5,0 2.5,2.3" fill="${brightColor}" fill-opacity="0.72"/>
    <ellipse cx="4.5" cy="-2.7" rx="1.65" ry="1.05" fill="${softColor}"/>
    <ellipse cx="4.5" cy="2.7" rx="1.65" ry="1.05" fill="${softColor}"/>
    <circle cx="5" cy="-2.7" r="0.55" fill="${bgColor}"/>
    <circle cx="5" cy="2.7" r="0.55" fill="${bgColor}"/>
    <!-- Lưỡi chẻ đôi mảnh -->
    <path d="M 11.5 0 L 16.5 0 M 16.5 0 L 19.5 -2 M 16.5 0 L 19.5 2" stroke="${brightColor}" stroke-width="1.15" stroke-linecap="round"/>
  </g>

  <!-- Đuôi rắn thuôn nhọn uốn cong tại góc Dưới-Phải -->
  <path d="${bottomRightTailCurl}" stroke="${bgColor}" stroke-width="6.5" stroke-linecap="round" stroke-opacity="0.88"/>
  <path d="${bottomRightTailCurl}" stroke="${accentColor}" stroke-width="4" stroke-linecap="round"/>
  <path d="M 153 158 C 149 155, 146 151, 143.5 145.5" stroke="${brightColor}" stroke-width="1.7" stroke-linecap="round"/>
  <circle cx="143.2" cy="145" r="1.5" fill="${softColor}"/>
</svg>`.trim();

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Khung viền thân rắn uốn lượn tự co giãn theo kích thước thẻ/nút/modal mà không làm méo tỷ lệ.
 * Tự động đồng bộ sắc màu theo Theme đang chọn và chế độ Bạc Ánh Trăng.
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
        borderImageSlice: '45',
        borderImageWidth: metrics.borderWidth,
        borderImageRepeat: 'round',
      }}
    />
  );
};
