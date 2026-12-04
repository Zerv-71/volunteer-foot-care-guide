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

    // 明確驗證圖 5 下方依序嵌入脛前肌與腳踝疼痛自救法兩支 YouTube 影片
    const tibialisIframe = screen.getByTitle('脛前肌伸展及滾筒放鬆示範影片（腳踝卡卡、小腿前側緊繃）');
    expect(tibialisIframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/kbzScqGDmgk');

    const tibialisFallbackLink = screen.getByRole('link', { name: /前往 YouTube 觀看脛前肌示範/ });
    expect(tibialisFallbackLink).toHaveAttribute('href', 'https://www.youtube.com/watch?v=kbzScqGDmgk');

    const anklePainIframe = screen.getByTitle('怎麼沒有早點知道的腳踝疼痛自救法！（三個字SunGuts）');
    expect(anklePainIframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/2_g-GatLZ4w');

    const anklePainFallbackLink = screen.getByRole('link', { name: /前往 YouTube 觀看腳踝自救法/ });
    expect(anklePainFallbackLink).toHaveAttribute('href', 'https://www.youtube.com/watch?v=2_g-GatLZ4w');

    const fig05 = container.querySelector('#fig-05');
    const videoFig05 = container.querySelector('#video-fig-05');
    const videoFig05Ankle = container.querySelector('#video-fig-05-ankle');
    const fig08 = container.querySelector('#fig-08');
    expect(fig05).not.toBeNull();
    expect(videoFig05).not.toBeNull();
    expect(videoFig05Ankle).not.toBeNull();
    expect(fig08).not.toBeNull();
    expect(fig05!.compareDocumentPosition(videoFig05!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      videoFig05!.compareDocumentPosition(videoFig05Ankle!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(videoFig05Ankle!.compareDocumentPosition(fig08!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    // 明確驗證圖 6 下方嵌入之 YouTube iframe 與備用外連
    const videoIframe = screen.getByTitle('Rathleff 墊毛巾慢速單腳提踵動作示範影片');
    expect(videoIframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/GHgEgPGiExU');

    const fallbackLink = screen.getByRole('link', { name: /前往 YouTube 觀看示範影片/ });
    expect(fallbackLink).toHaveAttribute('href', 'https://www.youtube.com/watch?v=GHgEgPGiExU');

    // 確認影片區塊緊接在圖 6（#fig-06）之後、圖 10（#fig-10）之前
    const fig06 = container.querySelector('#fig-06');
    const videoCard = fig06?.nextElementSibling;
    const fig10 = container.querySelector('#fig-10');
    expect(fig06).not.toBeNull();
    expect(videoCard).not.toBeNull();
    expect(videoCard).toHaveClass('video-embed-card');
    expect(fig10).not.toBeNull();
    expect(videoCard!.compareDocumentPosition(fig10!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
