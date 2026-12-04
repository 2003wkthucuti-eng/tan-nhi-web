import React from 'react';
import { ROOM_THEMES, type DecorItemKind, type RoomThemeId } from '../data/decorHomeData';

interface DecorStickerSvgProps {
  itemId: DecorItemKind;
  silhouette?: boolean;
  className?: string;
}

export const DecorStickerSvg: React.FC<DecorStickerSvgProps> = ({
  itemId,
  silhouette = false,
  className = 'w-full h-full',
}) => {
  const filterStyle = silhouette
    ? {
        filter: 'brightness(0) saturate(0) opacity(0.52) drop-shadow(0 0 4px rgba(158,131,199,0.28))',
      }
    : {
        filter: 'drop-shadow(0 4px 8px rgba(4, 3, 9, 0.55))',
      };

  const renderShape = () => {
    switch (itemId) {
      case 'bed':
        return (
          <svg viewBox="0 0 120 80" className={className} style={filterStyle}>
            <rect x="10" y="16" width="14" height="52" rx="4" fill="#463566" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="96" y="34" width="12" height="34" rx="4" fill="#463566" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="16" y="44" width="88" height="18" rx="4" fill="#2A203E" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="20" y="28" width="24" height="14" rx="5" fill="#EBE5F6" stroke="#9E83C7" strokeWidth="1.6" />
            <rect x="44" y="32" width="54" height="22" rx="6" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="2" />
            <path d="M52 34V52M70 34V52M88 34V52" stroke="#6C5294" strokeWidth="1.6" />
            <rect x="64" y="39" width="22" height="9" rx="4" fill="#9ED3BD" opacity="0.85" />
          </svg>
        );
      case 'nightstand':
        return (
          <svg viewBox="0 0 64 64" className={className} style={filterStyle}>
            <rect x="12" y="16" width="40" height="36" rx="5" fill="#3B2D54" stroke="#EBE5F6" strokeWidth="2.2" />
            <line x1="12" y1="34" x2="52" y2="34" stroke="#EBE5F6" strokeWidth="1.8" />
            <circle cx="32" cy="25" r="2.6" fill="#9ED3BD" />
            <circle cx="32" cy="43" r="2.6" fill="#9ED3BD" />
            <line x1="18" y1="52" x2="18" y2="58" stroke="#EBE5F6" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="52" x2="46" y2="58" stroke="#EBE5F6" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'desk-lamp':
        return (
          <svg viewBox="0 0 56 60" className={className} style={filterStyle}>
            <path d="M16 14H40L45 30H11L16 14Z" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="25.5" y="30" width="5" height="18" fill="#B794F4" stroke="#EBE5F6" strokeWidth="1.6" />
            <ellipse cx="28" cy="50" rx="12" ry="4" fill="#463566" stroke="#EBE5F6" strokeWidth="2" />
            <circle cx="28" cy="22" r="4" fill="#FFFDF4" opacity="0.7" />
          </svg>
        );
      case 'pendant-light':
        return (
          <svg viewBox="0 0 80 72" className={className} style={filterStyle}>
            <line x1="40" y1="2" x2="40" y2="24" stroke="#EBE5F6" strokeWidth="2.4" />
            <path d="M22 34C22 23 30 19 40 19C50 19 58 23 58 34H22Z" fill="#7E61AD" stroke="#EBE5F6" strokeWidth="2.2" />
            <circle cx="40" cy="39" r="7" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.6" />
            <path d="M26 34L22 44M54 34L58 44" stroke="#EBE5F6" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'wall-clock':
        return (
          <svg viewBox="0 0 60 60" className={className} style={filterStyle}>
            <circle cx="30" cy="30" r="22" fill="#231B36" stroke="#EBE5F6" strokeWidth="2.6" />
            <circle cx="30" cy="30" r="17" fill="#130E1E" stroke="#9ED3BD" strokeWidth="1.2" />
            <line x1="30" y1="30" x2="30" y2="18" stroke="#EBE5F6" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="30" y1="30" x2="40" y2="33" stroke="#9ED3BD" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="30" cy="30" r="2.5" fill="#EBE5F6" />
          </svg>
        );
      case 'moon-painting':
        return (
          <svg viewBox="0 0 84 60" className={className} style={filterStyle}>
            <rect x="8" y="8" width="68" height="44" rx="5" fill="#161124" stroke="#EBE5F6" strokeWidth="2.6" />
            <rect x="13" y="13" width="58" height="34" rx="2" fill="#2A1F42" />
            <circle cx="46" cy="26" r="9" fill="#EBE5F6" />
            <circle cx="50" cy="24" r="8" fill="#2A1F42" />
            <path d="M13 43L29 31L42 40L56 29L71 43V47H13V43Z" fill="#9ED3BD" opacity="0.65" />
          </svg>
        );
      case 'curtain':
        return (
          <svg viewBox="0 0 88 92" className={className} style={filterStyle}>
            <line x1="6" y1="10" x2="82" y2="10" stroke="#EBE5F6" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M12 10H36C34 38 28 54 32 82H12V10Z" fill="#7E61AD" stroke="#EBE5F6" strokeWidth="2" />
            <path d="M52 10H76V82H56C60 54 54 38 52 10Z" fill="#7E61AD" stroke="#EBE5F6" strokeWidth="2" />
            <path d="M12 50Q22 54 30 48M58 48Q66 54 76 50" stroke="#9ED3BD" strokeWidth="2" fill="none" />
          </svg>
        );
      case 'bookshelf':
        return (
          <svg viewBox="0 0 76 100" className={className} style={filterStyle}>
            <rect x="12" y="8" width="52" height="84" rx="4" fill="#32264A" stroke="#EBE5F6" strokeWidth="2.4" />
            <line x1="12" y1="35" x2="64" y2="35" stroke="#EBE5F6" strokeWidth="2" />
            <line x1="12" y1="62" x2="64" y2="62" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="18" y="17" width="8" height="17" rx="1.5" fill="#9ED3BD" />
            <rect x="28" y="20" width="7" height="14" rx="1.5" fill="#B794F4" />
            <rect x="38" y="15" width="9" height="19" rx="1.5" fill="#EBE5F6" />
            <rect x="20" y="43" width="10" height="18" rx="1.5" fill="#F3C6E8" />
            <rect x="33" y="45" width="8" height="16" rx="1.5" fill="#9ED3BD" />
            <rect x="44" y="42" width="12" height="19" rx="1.5" fill="#7E61AD" />
            <rect x="18" y="70" width="14" height="21" rx="2" fill="#9E83C7" />
            <circle cx="48" cy="79" r="7" fill="#9ED3BD" opacity="0.8" />
          </svg>
        );
      case 'wardrobe':
        return (
          <svg viewBox="0 0 82 104" className={className} style={filterStyle}>
            <rect x="14" y="8" width="54" height="84" rx="5" fill="#3D2E59" stroke="#EBE5F6" strokeWidth="2.4" />
            <line x1="41" y1="10" x2="41" y2="74" stroke="#EBE5F6" strokeWidth="1.8" />
            <line x1="14" y1="74" x2="68" y2="74" stroke="#EBE5F6" strokeWidth="1.8" />
            <circle cx="35" cy="44" r="2.5" fill="#9ED3BD" />
            <circle cx="47" cy="44" r="2.5" fill="#9ED3BD" />
            <rect x="28" y="81" width="26" height="4" rx="2" fill="#9ED3BD" />
            <line x1="20" y1="92" x2="20" y2="98" stroke="#EBE5F6" strokeWidth="3" strokeLinecap="round" />
            <line x1="62" y1="92" x2="62" y2="98" stroke="#EBE5F6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'vanity-mirror':
        return (
          <svg viewBox="0 0 60 96" className={className} style={filterStyle}>
            <ellipse cx="30" cy="42" rx="18" ry="30" fill="#1C192E" stroke="#EBE5F6" strokeWidth="2.8" />
            <ellipse cx="30" cy="42" rx="13" ry="24" fill="#9ED3BD" opacity="0.22" stroke="#9ED3BD" strokeWidth="1.2" />
            <path d="M22 30L36 44M20 40L32 52" stroke="#EBE5F6" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
            <path d="M18 71L14 88M42 71L46 88M16 80H44" stroke="#EBE5F6" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case 'sofa':
        return (
          <svg viewBox="0 0 128 74" className={className} style={filterStyle}>
            <rect x="18" y="16" width="92" height="34" rx="10" fill="#6C5294" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="10" y="28" width="16" height="28" rx="6" fill="#523D75" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="102" y="28" width="16" height="28" rx="6" fill="#523D75" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="24" y="36" width="80" height="20" rx="5" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="28" y="24" width="18" height="14" rx="4" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.5" />
            <rect x="82" y="24" width="18" height="14" rx="4" fill="#F3C6E8" stroke="#EBE5F6" strokeWidth="1.5" />
            <line x1="22" y1="56" x2="20" y2="65" stroke="#EBE5F6" strokeWidth="3" strokeLinecap="round" />
            <line x1="106" y1="56" x2="108" y2="65" stroke="#EBE5F6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'armchair':
        return (
          <svg viewBox="0 0 74 70" className={className} style={filterStyle}>
            <rect x="16" y="12" width="42" height="32" rx="10" fill="#7E61AD" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="10" y="26" width="12" height="26" rx="5" fill="#523D75" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="52" y="26" width="12" height="26" rx="5" fill="#523D75" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="20" y="34" width="34" height="18" rx="5" fill="#B794F4" stroke="#EBE5F6" strokeWidth="2" />
            <line x1="18" y1="52" x2="16" y2="61" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="56" y1="52" x2="58" y2="61" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        );
      case 'coffee-table':
        return (
          <svg viewBox="0 0 92 54" className={className} style={filterStyle}>
            <ellipse cx="46" cy="22" rx="38" ry="11" fill="#2A2242" stroke="#EBE5F6" strokeWidth="2.4" />
            <ellipse cx="46" cy="22" rx="28" ry="6.5" fill="#9ED3BD" opacity="0.22" />
            <line x1="24" y1="30" x2="20" y2="46" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="68" y1="30" x2="72" y2="46" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="46" y1="32" x2="46" y2="45" stroke="#9E83C7" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case 'floor-rug':
        return (
          <svg viewBox="0 0 140 54" className={className} style={filterStyle}>
            <ellipse cx="70" cy="27" rx="60" ry="18" fill="#2D2246" stroke="#EBE5F6" strokeWidth="2.2" />
            <ellipse cx="70" cy="27" rx="46" ry="12" fill="#6C5294" stroke="#9ED3BD" strokeWidth="1.6" strokeDasharray="4 4" />
            <ellipse cx="70" cy="27" rx="20" ry="5.5" fill="#9ED3BD" opacity="0.45" />
          </svg>
        );
      case 'floor-lamp':
        return (
          <svg viewBox="0 0 52 100" className={className} style={filterStyle}>
            <path d="M13 14H39L44 34H8L13 14Z" fill="#EBE5F6" stroke="#9E83C7" strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="26" cy="34" rx="14" ry="4" fill="#9ED3BD" opacity="0.6" />
            <line x1="26" y1="34" x2="26" y2="86" stroke="#EBE5F6" strokeWidth="3.2" />
            <ellipse cx="26" cy="88" rx="13" ry="4.5" fill="#463566" stroke="#EBE5F6" strokeWidth="2" />
          </svg>
        );
      case 'tv-console':
        return (
          <svg viewBox="0 0 106 70" className={className} style={filterStyle}>
            <rect x="14" y="28" width="78" height="28" rx="5" fill="#32264A" stroke="#EBE5F6" strokeWidth="2.2" />
            <line x1="53" y1="28" x2="53" y2="56" stroke="#EBE5F6" strokeWidth="1.8" />
            <rect x="22" y="36" width="24" height="12" rx="2" fill="#201836" stroke="#9ED3BD" strokeWidth="1.2" />
            <rect x="60" y="36" width="24" height="12" rx="2" fill="#201836" stroke="#9ED3BD" strokeWidth="1.2" />
            <line x1="22" y1="56" x2="20" y2="64" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="84" y1="56" x2="86" y2="64" stroke="#EBE5F6" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
        );
      case 'tea-table':
        return (
          <svg viewBox="0 0 100 54" className={className} style={filterStyle}>
            <rect x="10" y="20" width="80" height="12" rx="4" fill="#4E3B6E" stroke="#EBE5F6" strokeWidth="2.2" />
            <rect x="18" y="32" width="10" height="15" rx="2" fill="#362850" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="72" y="32" width="10" height="15" rx="2" fill="#362850" stroke="#EBE5F6" strokeWidth="2" />
          </svg>
        );
      case 'tea-set':
        return (
          <svg viewBox="0 0 60 46" className={className} style={filterStyle}>
            <ellipse cx="30" cy="36" rx="22" ry="5" fill="#2B213E" stroke="#EBE5F6" strokeWidth="1.8" />
            <circle cx="24" cy="24" r="9" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="2" />
            <path d="M15 22C10 20 10 26 15 26" stroke="#EBE5F6" strokeWidth="2" fill="none" />
            <path d="M33 20L38 17" stroke="#EBE5F6" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="21" y="13" width="6" height="3" rx="1.5" fill="#EBE5F6" />
            <rect x="38" y="25" width="9" height="8" rx="3" fill="#B794F4" stroke="#EBE5F6" strokeWidth="1.6" />
          </svg>
        );
      case 'incense-burner':
        return (
          <svg viewBox="0 0 50 52" className={className} style={filterStyle}>
            <path d="M16 28C16 20 34 20 34 28C34 36 30 40 25 40C20 40 16 36 16 28Z" fill="#7E61AD" stroke="#EBE5F6" strokeWidth="2" />
            <ellipse cx="25" cy="25" rx="9" ry="3" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.4" />
            <path d="M23 19Q20 13 25 8M28 18Q32 12 27 7" stroke="#EBE5F6" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.85" />
            <line x1="20" y1="39" x2="18" y2="45" stroke="#EBE5F6" strokeWidth="2" strokeLinecap="round" />
            <line x1="30" y1="39" x2="32" y2="45" stroke="#EBE5F6" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'folding-screen':
        return (
          <svg viewBox="0 0 96 98" className={className} style={filterStyle}>
            <rect x="10" y="14" width="24" height="72" rx="3" fill="#231B36" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="36" y="10" width="24" height="76" rx="3" fill="#2D2246" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="62" y="14" width="24" height="72" rx="3" fill="#231B36" stroke="#EBE5F6" strokeWidth="2" />
            <circle cx="48" cy="34" r="7" fill="#9ED3BD" opacity="0.65" />
            <path d="M16 68Q24 48 30 58M42 64Q50 42 56 60M68 68Q76 48 80 60" stroke="#9E83C7" strokeWidth="2" fill="none" />
          </svg>
        );
      case 'floor-cushion':
        return (
          <svg viewBox="0 0 64 42" className={className} style={filterStyle}>
            <ellipse cx="32" cy="24" rx="24" ry="11" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="2.2" />
            <ellipse cx="32" cy="21" rx="18" ry="7" fill="#B794F4" stroke="#9ED3BD" strokeWidth="1.2" />
            <circle cx="32" cy="21" r="2.5" fill="#EBE5F6" />
          </svg>
        );
      case 'bonsai':
        return (
          <svg viewBox="0 0 66 72" className={className} style={filterStyle}>
            <path d="M18 48H48L44 60H22L18 48Z" fill="#463566" stroke="#EBE5F6" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M33 48C33 38 26 36 28 27C29 22 36 22 38 26" stroke="#9E83C7" strokeWidth="4.2" fill="none" strokeLinecap="round" />
            <ellipse cx="24" cy="24" rx="11" ry="7" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.8" />
            <ellipse cx="42" cy="20" rx="12" ry="8" fill="#6EE7B7" stroke="#EBE5F6" strokeWidth="1.8" />
            <ellipse cx="34" cy="14" rx="9" ry="6" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.6" />
          </svg>
        );
      case 'hanging-lantern':
        return (
          <svg viewBox="0 0 56 72" className={className} style={filterStyle}>
            <line x1="28" y1="2" x2="28" y2="16" stroke="#EBE5F6" strokeWidth="2" />
            <rect x="20" y="16" width="16" height="4" rx="2" fill="#463566" stroke="#EBE5F6" strokeWidth="1.4" />
            <ellipse cx="28" cy="34" rx="14" ry="16" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="2.2" />
            <ellipse cx="28" cy="34" rx="7" ry="14" fill="#9ED3BD" opacity="0.55" />
            <rect x="20" y="49" width="16" height="4" rx="2" fill="#463566" stroke="#EBE5F6" strokeWidth="1.4" />
            <line x1="28" y1="53" x2="28" y2="65" stroke="#F3C6E8" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        );
      case 'cat-bed':
        return (
          <svg viewBox="0 0 74 50" className={className} style={filterStyle}>
            <ellipse cx="37" cy="29" rx="28" ry="14" fill="#523D75" stroke="#EBE5F6" strokeWidth="2.2" />
            <ellipse cx="37" cy="28" rx="20" ry="9" fill="#231B36" stroke="#9ED3BD" strokeWidth="1.4" />
            <circle cx="37" cy="26" r="8" fill="#0B0912" stroke="#EBE5F6" strokeWidth="1.4" />
            <path d="M31 21L33 15L36 20M39 20L42 15L43 21" fill="#0B0912" stroke="#EBE5F6" strokeWidth="1.2" />
            <circle cx="34.5" cy="26" r="1.3" fill="#9ED3BD" />
            <circle cx="39.5" cy="26" r="1.3" fill="#9ED3BD" />
          </svg>
        );
      case 'record-player':
        return (
          <svg viewBox="0 0 64 56" className={className} style={filterStyle}>
            <rect x="10" y="20" width="44" height="26" rx="5" fill="#3D2E59" stroke="#EBE5F6" strokeWidth="2.2" />
            <circle cx="28" cy="33" r="10" fill="#0F0B19" stroke="#EBE5F6" strokeWidth="1.8" />
            <circle cx="28" cy="33" r="3.2" fill="#9ED3BD" />
            <line x1="45" y1="25" x2="36" y2="35" stroke="#EBE5F6" strokeWidth="2" strokeLinecap="round" />
            <circle cx="46" cy="40" r="2.2" fill="#F3C6E8" />
          </svg>
        );
      case 'telescope':
        return (
          <svg viewBox="0 0 72 88" className={className} style={filterStyle}>
            <path d="M16 28L56 14L60 24L20 38Z" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="58" cy="19" r="5" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.8" />
            <line x1="36" y1="33" x2="20" y2="78" stroke="#EBE5F6" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="36" y1="33" x2="52" y2="78" stroke="#EBE5F6" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="36" y1="33" x2="36" y2="75" stroke="#9ED3BD" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'terrarium':
        return (
          <svg viewBox="0 0 54 58" className={className} style={filterStyle}>
            <path d="M17 16H37L43 34L35 48H19L11 34L17 16Z" fill="rgba(158, 211, 189, 0.2)" stroke="#EBE5F6" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M15 39H39L35 47H19L15 39Z" fill="#463566" />
            <circle cx="24" cy="35" r="5" fill="#9ED3BD" />
            <circle cx="32" cy="34" r="4" fill="#6EE7B7" />
            <circle cx="27" cy="24" r="2" fill="#EBE5F6" />
          </svg>
        );
      case 'garden-bench':
        return (
          <svg viewBox="0 0 116 70" className={className} style={filterStyle}>
            <rect x="14" y="18" width="88" height="20" rx="4" fill="#463566" stroke="#EBE5F6" strokeWidth="2.2" />
            <line x1="14" y1="28" x2="102" y2="28" stroke="#9ED3BD" strokeWidth="1.6" />
            <rect x="10" y="38" width="96" height="10" rx="3" fill="#6C5294" stroke="#EBE5F6" strokeWidth="2" />
            <line x1="20" y1="48" x2="20" y2="62" stroke="#EBE5F6" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="96" y1="48" x2="96" y2="62" stroke="#EBE5F6" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
        );
      case 'fountain':
        return (
          <svg viewBox="0 0 86 80" className={className} style={filterStyle}>
            <ellipse cx="43" cy="60" rx="32" ry="11" fill="#2A2242" stroke="#EBE5F6" strokeWidth="2.2" />
            <ellipse cx="43" cy="58" rx="24" ry="7" fill="#9ED3BD" opacity="0.45" />
            <rect x="37" y="34" width="12" height="24" fill="#463566" stroke="#EBE5F6" strokeWidth="2" />
            <ellipse cx="43" cy="34" rx="18" ry="6" fill="#6C5294" stroke="#EBE5F6" strokeWidth="2" />
            <path d="M43 32V16M43 16Q33 20 30 31M43 16Q53 20 56 31" stroke="#9ED3BD" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'flower-arch':
        return (
          <svg viewBox="0 0 112 110" className={className} style={filterStyle}>
            <path d="M20 98V46C20 22 92 22 92 46V98" fill="none" stroke="#EBE5F6" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M26 98V47C26 28 86 28 86 47V98" fill="none" stroke="#9E83C7" strokeWidth="2" />
            <circle cx="26" cy="36" r="7" fill="#B794F4" stroke="#EBE5F6" strokeWidth="1.5" />
            <circle cx="42" cy="24" r="8" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.5" />
            <circle cx="62" cy="22" r="7" fill="#F3C6E8" stroke="#EBE5F6" strokeWidth="1.5" />
            <circle cx="82" cy="32" r="8" fill="#9E83C7" stroke="#EBE5F6" strokeWidth="1.5" />
          </svg>
        );
      case 'crystal-ball':
        return (
          <svg viewBox="0 0 56 60" className={className} style={filterStyle}>
            <circle cx="28" cy="25" r="16" fill="#9E83C7" opacity="0.55" stroke="#EBE5F6" strokeWidth="2.4" />
            <circle cx="23" cy="20" r="4" fill="#EBE5F6" opacity="0.7" />
            <path d="M18 28Q28 22 38 28" stroke="#9ED3BD" strokeWidth="2" fill="none" />
            <path d="M16 42H40L43 50H13L16 42Z" fill="#3B2D54" stroke="#EBE5F6" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        );
      case 'snake-statue':
        return (
          <svg viewBox="0 0 68 78" className={className} style={filterStyle}>
            <rect x="16" y="54" width="36" height="14" rx="3" fill="#32264A" stroke="#EBE5F6" strokeWidth="2.2" />
            <path
              d="M24 54C20 44 46 44 42 34C38 26 24 28 28 18C30 13 36 12 41 15"
              fill="none"
              stroke="#9ED3BD"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M24 54C20 44 46 44 42 34C38 26 24 28 28 18C30 13 36 12 41 15"
              fill="none"
              stroke="#EBE5F6"
              strokeWidth="1.6"
              strokeDasharray="3 4"
              strokeLinecap="round"
            />
            <circle cx="40" cy="14.5" r="1.5" fill="#F3C6E8" />
          </svg>
        );
      case 'candle-stand':
        return (
          <svg viewBox="0 0 56 72" className={className} style={filterStyle}>
            <line x1="28" y1="20" x2="28" y2="58" stroke="#EBE5F6" strokeWidth="2.8" />
            <path d="M14 28C14 38 42 38 42 28" fill="none" stroke="#EBE5F6" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="12" y="18" width="4" height="10" fill="#EBE5F6" />
            <rect x="26" y="12" width="4" height="10" fill="#EBE5F6" />
            <rect x="40" y="18" width="4" height="10" fill="#EBE5F6" />
            <circle cx="14" cy="14" r="3" fill="#9ED3BD" />
            <circle cx="28" cy="8" r="3.5" fill="#F3C6E8" />
            <circle cx="42" cy="14" r="3" fill="#9ED3BD" />
            <ellipse cx="28" cy="60" rx="11" ry="4" fill="#463566" stroke="#EBE5F6" strokeWidth="2" />
          </svg>
        );
      case 'potted-plant':
      default:
        return (
          <svg viewBox="0 0 60 84" className={className} style={filterStyle}>
            <path d="M18 52H42L38 74H22L18 52Z" fill="#4E3B6E" stroke="#EBE5F6" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M30 52V24" stroke="#9ED3BD" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="20" cy="36" rx="10" ry="6" transform="rotate(-24 20 36)" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.6" />
            <ellipse cx="40" cy="34" rx="10" ry="6" transform="rotate(24 40 34)" fill="#6EE7B7" stroke="#EBE5F6" strokeWidth="1.6" />
            <ellipse cx="30" cy="20" rx="8" ry="11" fill="#9ED3BD" stroke="#EBE5F6" strokeWidth="1.8" />
          </svg>
        );
    }
  };

  return renderShape();
};

export const DecorRoomBackdropSvg: React.FC<{ roomTheme: RoomThemeId }> = ({ roomTheme }) => {
  const meta = ROOM_THEMES[roomTheme];

  return (
    <svg
      viewBox="0 0 640 360"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`wall-${roomTheme}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={meta.wallTopHex} />
          <stop offset="100%" stopColor={meta.wallBottomHex} />
        </linearGradient>
      </defs>

      {/* Tường phòng */}
      <rect x="0" y="0" width="640" height="236" fill={`url(#wall-${roomTheme})`} />

      {/* Đường phào trần & chân tường */}
      <line x1="0" y1="22" x2="640" y2="22" stroke={meta.accentHex} strokeOpacity="0.22" strokeWidth="1.5" />
      <rect x="0" y="226" width="640" height="10" fill={meta.accentHex} fillOpacity="0.16" />

      {/* Sàn nhà / sân vườn */}
      <rect x="0" y="236" width="640" height="124" fill={meta.floorHex} />

      {/* Vân sàn nhẹ tạo chiều sâu không gian */}
      <line x1="0" y1="274" x2="640" y2="274" stroke={meta.accentHex} strokeOpacity="0.1" />
      <line x1="0" y1="316" x2="640" y2="316" stroke={meta.accentHex} strokeOpacity="0.1" />
      <line x1="160" y1="236" x2="105" y2="360" stroke={meta.accentHex} strokeOpacity="0.08" />
      <line x1="320" y1="236" x2="320" y2="360" stroke={meta.accentHex} strokeOpacity="0.08" />
      <line x1="480" y1="236" x2="535" y2="360" stroke={meta.accentHex} strokeOpacity="0.08" />

      {/* Cửa sổ / kiến trúc riêng theo loại phòng */}
      {roomTheme === 'garden-house' ? (
        <>
          <rect x="0" y="0" width="640" height="236" fill="#0B161A" />
          <circle cx="520" cy="68" r="24" fill="#EBE5F6" opacity="0.26" />
          <path d="M0 196 Q160 156 320 186 T640 176 L640 236 L0 236 Z" fill="#132627" />
          <rect x="0" y="236" width="640" height="124" fill="#0F1C1D" />
        </>
      ) : roomTheme === 'mystic-villa' ? (
        <>
          <path d="M440 214V92C440 52 540 52 540 92V214Z" fill="#090612" stroke={meta.accentHex} strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="490" cy="96" r="14" fill="#EBE5F6" opacity="0.28" />
          <path d="M96 214V102C96 68 180 68 180 102V214Z" fill="#160F24" stroke={meta.accentHex} strokeOpacity="0.22" strokeWidth="1.5" />
        </>
      ) : (
        <>
          {/* Cửa sổ kính đêm trăng */}
          <rect
            x={roomTheme === 'living-room' ? 464 : 428}
            y="64"
            width="104"
            height="112"
            rx="8"
            fill="#0A0914"
            stroke={meta.accentHex}
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <circle
            cx={roomTheme === 'living-room' ? 534 : 498}
            cy="96"
            r="12"
            fill="#EBE5F6"
            opacity="0.35"
          />
          <line
            x1={roomTheme === 'living-room' ? 516 : 480}
            y1="64"
            x2={roomTheme === 'living-room' ? 516 : 480}
            y2="176"
            stroke={meta.accentHex}
            strokeOpacity="0.25"
          />
          <line
            x1={roomTheme === 'living-room' ? 464 : 428}
            y1="120"
            x2={roomTheme === 'living-room' ? 568 : 532}
            y2="120"
            stroke={meta.accentHex}
            strokeOpacity="0.25"
          />
        </>
      )}
    </svg>
  );
};
