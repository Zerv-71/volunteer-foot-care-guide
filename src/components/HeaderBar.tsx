import { Footprints } from 'lucide-react';
import type { FontScale } from '../types/guide';

interface HeaderBarProps {
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
}

const SCALE_OPTIONS: { value: FontScale; label: string }[] = [
  { value: 'normal', label: '標準' },
  { value: 'large', label: '大字' },
  { value: 'xlarge', label: '特大' },
];

const NAV_LINKS = [
  { href: '#stage-prepare', label: '1. 事前準備' },
  { href: '#stage-walking', label: '2. 投遞途中' },
  { href: '#stage-recovery', label: '3. 回家緩解' },
  { href: '#stage-redflags', label: '4. 就醫警訊' },
];

/**
 * 置頂導覽列，提供三段字體放大與各階段快速跳轉
 */
export function HeaderBar({ fontScale, onChangeFontScale }: HeaderBarProps) {
  return (
    <header className="sticky-header">
      <div className="sticky-header-inner">
        <div className="header-top-row">
          <div className="brand-mark">
            <Footprints size={22} aria-hidden="true" />
            <span>義工長走護腳指南</span>
          </div>

          <div className="font-scale-group" role="group" aria-label="調整字體大小">
            <span className="font-scale-label">字體大小：</span>
            {SCALE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className="scale-btn"
                aria-pressed={fontScale === option.value}
                onClick={() => onChangeFontScale(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <nav className="quick-nav" aria-label="指南階段快速導覽">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="quick-nav-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
