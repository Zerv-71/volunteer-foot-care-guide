import { ExternalLink, PlayCircle } from 'lucide-react';
import type { VideoResource } from '../types/guide';

interface VideoEmbedCardProps {
  id?: string;
  headingId: string;
  video: VideoResource;
}

/**
 * 統一呈現 YouTube 無追蹤內嵌播放器與 LINE／行動瀏覽器備用外連卡片
 */
export function VideoEmbedCard({ id, headingId, video }: VideoEmbedCardProps) {
  return (
    <div id={id} className="video-embed-card" aria-labelledby={headingId}>
      <div className="video-embed-header">
        <h4 id={headingId} className="video-embed-title">
          <PlayCircle size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
          {video.title}
        </h4>
      </div>

      <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)' }}>{video.description}</p>

      <div className="video-frame-wrapper">
        <iframe
          src={video.embedUrl}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="video-actions">
        <small style={{ color: 'var(--text-secondary)' }}>
          若手機（例如 LINE 內建瀏覽器）無法直接播放內嵌影片，請點右側按鈕開啟 YouTube 觀看：
        </small>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <span>{video.buttonLabel}</span>
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
