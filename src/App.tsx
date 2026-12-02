import { useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { EvidenceAccordion } from './components/EvidenceAccordion';
import { HeaderBar } from './components/HeaderBar';
import { RedFlagTriage } from './components/RedFlagTriage';
import { StagePrepareSection } from './components/StagePrepareSection';
import { StageRecoverySection } from './components/StageRecoverySection';
import { StageWalkingSection } from './components/StageWalkingSection';
import { useFontScale } from './hooks/use-font-scale';

/**
 * 義工長走護腳指南主頁面：整合字體縮放與四階段實證照護內容
 */
export function App() {
  const { fontScale, setFontScale } = useFontScale();

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ behavior: 'auto' });
      }
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <HeaderBar fontScale={fontScale} onChangeFontScale={setFontScale} />

      <main className="page-shell">
        <section className="hero-banner" aria-labelledby="hero-title">
          <div className="hero-eyebrow">徒步投遞文宣義工專用・實證護腳指南</div>
          <h1 id="hero-title" className="hero-title">
            出發前準備・投遞途中防護・回家舒緩全圖解
          </h1>
          <p className="hero-lead">
            發放文宣需要長時間在硬地行走、背負重量與反覆爬樓梯。本指南彙整國際物理治療與運動醫學實證，
            從挑鞋暖身、省力步態到回家 10 分鐘黃金放鬆與足底筋膜炎照護，幫您照顧好雙腳、走得長久又安心。
          </p>
        </section>

        <StagePrepareSection />
        <StageWalkingSection />
        <StageRecoverySection />
        <RedFlagTriage />
        <EvidenceAccordion />
      </main>

      <button
        type="button"
        className="btn-primary back-to-top"
        onClick={scrollToTop}
        aria-label="回到頁面頂部"
      >
        <ArrowUp size={18} aria-hidden="true" />
        <span>回頂部</span>
      </button>
    </>
  );
}

export default App;
