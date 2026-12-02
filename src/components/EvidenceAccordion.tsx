import { BookOpen } from 'lucide-react';
import { EVIDENCE_REFERENCES } from '../data/guide-content';

/**
 * 預設折疊之國際實證醫學文獻清單與醫療衛教免責頁尾
 */
export function EvidenceAccordion() {
  return (
    <>
      <details className="evidence-details">
        <summary>
          <BookOpen size={20} aria-hidden="true" />
          <span>查看本指南依據之國際實證醫學文獻（PubMed / 臨床指引）</span>
        </summary>
        <ul className="evidence-list">
          {EVIDENCE_REFERENCES.map((ref) => (
            <li key={ref.id}>
              <strong>[{ref.category}]</strong> {ref.citation}
              <br />
              <span>{ref.summary} </span>
              <a href={ref.url} target="_blank" rel="noopener noreferrer">
                開啟文獻連結
              </a>
            </li>
          ))}
        </ul>
      </details>

      <footer className="site-footer">
        <p style={{ margin: '0 0 0.35rem', fontWeight: 700 }}>
          義工長走護腳指南｜依據國際實證醫學文獻整理之衛教參考，非取代醫師診斷
        </p>
        <p style={{ margin: 0 }}>
          若症狀持續惡化或符合任何紅旗警訊，請盡速至復健科、骨科或相關專科門診就醫。
        </p>
      </footer>
    </>
  );
}
