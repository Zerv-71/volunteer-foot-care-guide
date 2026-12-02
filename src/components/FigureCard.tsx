import { useRef } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { FigureAsset } from '../types/guide';

interface FigureCardProps {
  figure: FigureAsset;
}

/**
 * 教學圖卡元件，支援點擊以原生燈箱放大檢視細節並呈現繁中對照圖說
 */
export function FigureCard({ figure }: FigureCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <figure className="figure-card" id={figure.id}>
      <div className="figure-toolbar">
        <figcaption className="figure-label">{figure.title}</figcaption>
        <button
          type="button"
          className="zoom-btn"
          onClick={openModal}
          aria-label={`放大檢視 ${figure.title}`}
        >
          <Maximize2 size={16} aria-hidden="true" />
          <span>放大看細節</span>
        </button>
      </div>

      <div className="figure-media">
        <img src={figure.src} alt={figure.alt} width={1600} height={900} />
      </div>

      {figure.captions && figure.captions.length > 0 && (
        <div className="figure-captions">
          {figure.captions.map((part) => {
            const toneClass =
              part.tone === 'bad'
                ? 'caption-box caption-box--bad'
                : 'caption-box caption-box--good';
            return (
              <div key={part.label} className={toneClass}>
                <strong>{part.label}</strong>
                <span>{part.text}</span>
              </div>
            );
          })}
        </div>
      )}

      <dialog ref={dialogRef} className="figure-dialog" aria-label={figure.title}>
        <div className="dialog-header">
          <strong className="figure-label">{figure.title}</strong>
          <button type="button" className="btn-secondary" onClick={closeModal}>
            <X size={18} aria-hidden="true" />
            <span>關閉</span>
          </button>
        </div>
        <img src={figure.src} alt={figure.alt} />
      </dialog>
    </figure>
  );
}
