import { Backpack } from 'lucide-react';
import { GUIDE_FIGURES } from '../data/guide-content';
import { FigureCard } from './FigureCard';

/**
 * 階段二：投放文宣途中的負重分配、上下樓梯步態與中途防護
 */
export function StageWalkingSection() {
  return (
    <section id="stage-walking" className="stage-section" aria-labelledby="walking-heading">
      <div className="stage-header">
        <span className="stage-badge stage-badge--amber">階段 2｜投遞途中</span>
        <h2 id="walking-heading" className="stage-title">
          投放文宣時的負重、爬樓梯與防護原則
        </h2>
      </div>

      <p>
        挨家挨戶投遞信箱時，最傷腳的往往不是平地走路本身，而是「單肩背整疊重文宣造成身體歪斜」以及「趕時間只用前腳掌／腳尖踩踏階梯邊緣」。
      </p>

      <FigureCard figure={GUIDE_FIGURES.fig02} />

      <div className="info-grid">
        <div className="info-card">
          <h3>
            <Backpack size={18} style={{ verticalAlign: 'text-bottom' }} aria-hidden="true" />{' '}
            雙肩分擔＋分批減重
          </h3>
          <ul>
            <li>改用雙肩後背式背包，調整肩帶讓背包貼緊背部不晃動。</li>
            <li>文宣若很重，請分批放在集中點或推車補給，不要一次背負過量重量上樓梯。</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>爬無電梯公寓樓梯省力護腳法</h3>
          <ul>
            <li>上樓時儘量讓「整個腳掌」踩進階梯面（避免腳跟懸空只踮腳尖硬蹬）。</li>
            <li>下樓時膝蓋微彎保持彈性緩衝，善用樓梯扶手分擔重量。</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>每 60–90 分鐘安排 3 分鐘微休息</h3>
          <ul>
            <li>找椅子坐下稍微抬腳或雙手輕輕活動腳踝，補充水分與電解質。</li>
            <li>覺得腳底某處開始發熱刺磨（熱點），立刻停下來貼上紙膠帶或 OK 繃，別等到起水泡才處理。</li>
          </ul>
        </div>

        <div className="info-card info-card--amber">
          <h3>若路線常須定點久站：壓力襪小提醒</h3>
          <ul>
            <li>
              針對長時間站立引起的下肢水腫與小腿酸脹，實證支持{' '}
              <strong>15–20 mmHg 漸進式小腿壓力襪</strong>（穿超過 20 mmHg 並無額外益處，且不建議只因單純長走硬穿過緊壓力襪以免悶熱摩破皮膚）。
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
