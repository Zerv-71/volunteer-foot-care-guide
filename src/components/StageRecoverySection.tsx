import { ExternalLink, HeartPulse, PlayCircle } from 'lucide-react';
import { GUIDE_FIGURES, RATHLEFF_VIDEO, TIBIALIS_VIDEO } from '../data/guide-content';
import { FigureCard } from './FigureCard';
import { RecoveryTimerWidget } from './RecoveryTimerWidget';

/**
 * 階段三：回家後緩解疼痛完整流程與足底筋膜炎實證進階照護（含圖 6 下方影片嵌入）
 */
export function StageRecoverySection() {
  return (
    <section id="stage-recovery" className="stage-section" aria-labelledby="recovery-heading">
      <div className="stage-header">
        <span className="stage-badge">階段 3｜回家舒緩</span>
        <h2 id="recovery-heading" className="stage-title">
          回家後緩解小腿與腳掌疼痛（依時程實證處置）
        </h2>
      </div>

      <p>
        長走後的痠痛多半在 <strong>24–72 小時</strong> 達到高峰（延遲性肌肉痠痛 DOMS）。
        在家請把握「<strong>先抬腿消腫與泡腳 → 再溫和滾筒按摩避開禁區 → 穿厚底室內拖鞋</strong>」的順序。
      </p>

      <h3 className="subsection-title">步驟 1（回家當晚 0–24 小時）：抬腿消腫 ＋ 水桶局部泡腳</h3>
      <FigureCard figure={GUIDE_FIGURES.fig03} />

      <h3 className="subsection-title">步驟 2（當晚～第 3 天）：徒手按揉、滾筒放鬆與解剖禁區</h3>
      <FigureCard figure={GUIDE_FIGURES.fig04} />
      <FigureCard figure={GUIDE_FIGURES.fig05} />

      {/* 緊接於圖 5 正下方之脛前肌示範影片嵌入區塊 */}
      <div id="video-fig-05" className="video-embed-card" aria-labelledby="tibialis-video-heading">
        <div className="video-embed-header">
          <h4 id="tibialis-video-heading" className="video-embed-title">
            <PlayCircle size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            {TIBIALIS_VIDEO.title}
          </h4>
        </div>

        <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)' }}>
          {TIBIALIS_VIDEO.description}
        </p>

        <div className="video-frame-wrapper">
          <iframe
            src={TIBIALIS_VIDEO.embedUrl}
            title={TIBIALIS_VIDEO.title}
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
            href={TIBIALIS_VIDEO.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>前往 YouTube 觀看脛前肌示範</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <FigureCard figure={GUIDE_FIGURES.fig08} />

      <div className="info-grid">
        <div className="info-card info-card--danger">
          <h3>⚠️ 避雷：別拿「筋膜槍」狂打小腿或腳底！</h3>
          <p>
            2026 年最新統合分析（PMID: 42286692）指出，震動筋膜槍並未顯著減輕運動後痠痛，
            且<strong>單一肌群施打超過 5 分鐘反而與較高的痠痛分數相關</strong>；請改用徒手輕推與坐姿滾筒即可。
          </p>
        </div>
        <div className="info-card">
          <h3>💡 迷思破解：拉筋能消除「鐵腿」嗎？</h3>
          <p>
            Cochrane 實證（PMID: 21735398）證實運動後拉筋<strong>無法消除 DOMS 痠痛</strong>；
            但溫和伸展小腿與足底仍可緩解當下緊繃感，並幫助預防演變為慢性足底筋膜炎。
          </p>
        </div>
      </div>

      <RecoveryTimerWidget />

      <h3 className="subsection-title">步驟 3：居家安全用藥與腳底水泡處理</h3>
      <div className="info-grid">
        <div className="info-card">
          <h3>止痛建議：優先外用止痛消炎凝膠／貼布</h3>
          <p>
            美國內科醫師學會（ACP/AAFP 2020 指引, PMID: 32805126）強烈推薦{' '}
            <strong>外用 NSAIDs（含或不含薄荷醇凝膠）</strong>為急性肌肉骨骼疼痛第一線用藥，腸胃與腎臟負擔遠低於口服藥。
            注意：破皮或水泡處不可塗藥或貼藥布；若非必要，避免長期高劑量服用口服消炎藥以免干擾軟組織修復（PEACE &amp; LOVE 原則）。
          </p>
        </div>
        <div className="info-card">
          <h3>在家也要穿「厚底緩衝拖鞋」</h3>
          <p>
            腳掌過勞後足底脂肪墊與筋膜很脆弱，在家<strong>切忌赤腳踩冰冷硬磁磚或木地板</strong>。
            穿上一雙具足弓支撐的厚底拖鞋，能立刻減少隔天早上下床第一步的針刺痛。
          </p>
        </div>
      </div>

      <FigureCard figure={GUIDE_FIGURES.fig09} />

      <h3 className="subsection-title">
        <HeartPulse size={20} aria-hidden="true" />
        <span>專區：若已出現「早上第一步腳跟針刺痛」（足底筋膜炎進階照護）</span>
      </h3>
      <p>
        在急性劇痛稍微緩解後，可依照實證推薦的 <strong>Rathleff 高負荷慢速提踵</strong>{' '}
        （JOSPT 2023 Grade B）搭配足底伸展（Grade A）與合適鞋墊，逐步強化足底筋膜耐受力：
      </p>

      <FigureCard figure={GUIDE_FIGURES.fig06} />

      {/* 緊接於圖 6 正下方之嵌入影片區塊 */}
      <div className="video-embed-card" aria-labelledby="rathleff-video-heading">
        <div className="video-embed-header">
          <h4 id="rathleff-video-heading" className="video-embed-title">
            <PlayCircle size={20} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            {RATHLEFF_VIDEO.title}
          </h4>
        </div>

        <p style={{ margin: '0 0 0.75rem', color: 'var(--text-secondary)' }}>
          {RATHLEFF_VIDEO.description}
        </p>

        <div className="video-frame-wrapper">
          <iframe
            src={RATHLEFF_VIDEO.embedUrl}
            title={RATHLEFF_VIDEO.title}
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
            href={RATHLEFF_VIDEO.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>前往 YouTube 觀看示範影片</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <FigureCard figure={GUIDE_FIGURES.fig10} />
    </section>
  );
}
