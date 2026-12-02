import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders all 10 instructional images, switches font scale, and embeds Rathleff YouTube video below Figure 6', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '出發前準備・投遞途中防護・回家舒緩全圖解',
    );

    // 確認 10 張教學圖皆出現在主頁面（每個 FigureCard 在燈箱內另有 1 張同圖，故查詢 figure > .figure-media img）
    const figureImages = container.querySelectorAll('.figure-card .figure-media img');
    expect(figureImages).toHaveLength(10);

    // 切換字體縮放至特大
    await user.click(screen.getByRole('button', { name: '特大' }));
    expect(document.documentElement.dataset.fontScale).toBe('xlarge');

    // 明確驗證圖 6 下方嵌入之 YouTube iframe 與備用外連
    const videoIframe = screen.getByTitle('Rathleff 墊毛巾慢速單腳提踵動作示範影片');
    expect(videoIframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/GHgEgPGiExU');

    const fallbackLink = screen.getByRole('link', { name: /前往 YouTube 觀看示範影片/ });
    expect(fallbackLink).toHaveAttribute('href', 'https://www.youtube.com/watch?v=GHgEgPGiExU');

    // 確認影片區塊緊接在圖 6（#fig-06）之後、圖 10（#fig-10）之前
    const fig06 = container.querySelector('#fig-06');
    const videoCard = container.querySelector('.video-embed-card');
    const fig10 = container.querySelector('#fig-10');
    expect(fig06).not.toBeNull();
    expect(videoCard).not.toBeNull();
    expect(fig10).not.toBeNull();
    expect(fig06!.compareDocumentPosition(videoCard!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(videoCard!.compareDocumentPosition(fig10!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
