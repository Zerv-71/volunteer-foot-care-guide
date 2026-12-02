import { ShieldCheck } from 'lucide-react';
import { GUIDE_FIGURES } from '../data/guide-content';
import { FigureCard } from './FigureCard';
import { PreWalkChecklist } from './PreWalkChecklist';

/**
 * 階段一：出發前暖身與裝備準備（鞋款解剖、打勾清單、3 分鐘動態暖身）
 */
export function StagePrepareSection() {
  return (
    <section id="stage-prepare" className="stage-section" aria-labelledby="prepare-heading">
      <div className="stage-header">
        <span className="stage-badge">階段 1｜出發前</span>
        <h2 id="prepare-heading" className="stage-title">
          事前裝備準備與 3 分鐘動態暖身
        </h2>
      </div>

      <p>
        徒步投遞文宣常在水泥／柏油硬地上連續走數小時、反覆爬無電梯公寓樓梯。
        實證研究指出，出發前挑對「吸震但不軟塌」的鞋款與排汗襪，再用動態暖身喚醒踝關節與小腿，能大幅減少第一線腳底過勞與抽筋。
      </p>

      <h3 className="subsection-title">
        <ShieldCheck size={20} aria-hidden="true" />
        <span>長走鞋款挑選結構與傷腳地雷</span>
      </h3>

      <FigureCard figure={GUIDE_FIGURES.fig07} />

      <div className="info-grid">
        <div className="info-card">
          <h3>為什麼不能穿太軟的「踩屎感」鞋？</h3>
          <p>
            2026 年系統性回顧（PMID: 41907659）提醒：長走應選「具緩衝力的軟底」來吸收路面衝擊，
            但鞋底若過度軟塌且缺乏足弓支撐，足底肌肉必須每一步拼命收縮穩住足弓，反而更快痠痛！
          </p>
        </div>
        <div className="info-card info-card--amber">
          <h3>高風險部位先貼「透氣紙膠帶」</h3>
          <p>
            依戶外步行水泡預防系統性回顧（PMID: 28602272）與美國皮膚科醫學會建議：
            穿排汗合成纖維襪（避開吸汗濕悶的純棉襪），並在腳跟或小趾容易磨破處預先貼上透氣紙膠帶。
          </p>
        </div>
      </div>

      <PreWalkChecklist />

      <h3 className="subsection-title">出發前 3 分鐘動態暖身（做完再出門）</h3>
      <p>
        出發前不建議死命拉靜態筋（超過 60 秒反而可能短暫降低肌肉反應力），改做這套動態暖身即可：
      </p>

      <FigureCard figure={GUIDE_FIGURES.fig01} />
    </section>
  );
}
