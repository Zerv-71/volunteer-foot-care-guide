import type {
  ChecklistItem,
  EvidenceReference,
  FigureAsset,
  RecoveryTimerStep,
  RedFlagQuestion,
  VideoResource,
} from '../types/guide';

function assetPath(relativePath: string): string {
  const base = import.meta.env.BASE_URL ?? './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath}`;
}

export const TIBIALIS_VIDEO: VideoResource = {
  embedUrl: 'https://www.youtube-nocookie.com/embed/kbzScqGDmgk',
  watchUrl: 'https://www.youtube.com/watch?v=kbzScqGDmgk',
  title: '脛前肌伸展及滾筒放鬆示範影片（腳踝卡卡、小腿前側緊繃）',
  description:
    '搭配圖 5 觀看實作示範：坐姿 4 字往後扳腳背伸展（15 秒 × 10 次）＋ 四足跪撐「小腿微內轉」滾筒放鬆（避開硬脛骨，膝下至腳背滾 15 下）。',
  buttonLabel: '前往 YouTube 觀看脛前肌示範',
};

export const ANKLE_PAIN_VIDEO: VideoResource = {
  embedUrl: 'https://www.youtube-nocookie.com/embed/2_g-GatLZ4w',
  watchUrl: 'https://www.youtube.com/watch?v=2_g-GatLZ4w',
  title: '怎麼沒有早點知道的腳踝疼痛自救法！（三個字SunGuts）',
  description:
    '延伸搭配圖 5 觀看：由物理治療師三個字 SunGuts 解析腳踝疼痛成因與居家自救舒緩方式，協助長走後腳踝不適的義工安全放鬆。',
  buttonLabel: '前往 YouTube 觀看腳踝自救法',
};

export const RATHLEFF_VIDEO: VideoResource = {
  embedUrl: 'https://www.youtube-nocookie.com/embed/GHgEgPGiExU',
  watchUrl: 'https://www.youtube.com/watch?v=GHgEgPGiExU',
  title: 'Rathleff 墊毛巾慢速單腳提踵動作示範影片',
  description:
    '搭配圖 6 觀看實作示範：注意毛巾捲只墊在五根腳趾下方，保持「上舉 3 秒 → 頂端停 2 秒 → 放下 3 秒」的穩慢節奏。',
  buttonLabel: '前往 YouTube 觀看示範影片',
};

export const PREWALK_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'shoes',
    label: '吸震緩震＋具足弓支撐的運動鞋',
    detail: '避免穿鞋底磨斜的舊鞋、超薄平底鞋、夾腳拖或過軟無支撐海綿鞋。',
  },
  {
    id: 'socks',
    label: '排汗合成纖維運動襪（可多帶 1 雙備用替換）',
    detail: '避開吸汗後潮濕易磨腳起水泡的純棉襪；流汗或淋雨可中途更換。',
  },
  {
    id: 'tape',
    label: '醫療透氣紙膠帶',
    detail: '出發前先貼在腳後跟、小趾外側等過去容易磨破起水泡的位置預防剪力摩擦。',
  },
  {
    id: 'backpack',
    label: '雙肩後背式背包（嚴禁單肩大提袋）',
    detail: '將文宣平均分配於雙肩，重物貼近背部；大疊文宣建議分批補給，不一次背太重。',
  },
  {
    id: 'water',
    label: '飲用水壺與隨身小點心',
    detail: '定時補水與電解質能降低小腿肌肉疲勞抽筋風險。',
  },
  {
    id: 'firstaid',
    label: 'OK 繃、厚海綿減壓貼與外用舒緩凝膠（視需要）',
    detail: '若有熱點摩擦可立即貼上保護；破皮處不可塗藥膏。',
  },
  {
    id: 'warmup',
    label: '出發前完成 3 分鐘動態暖身（圖 1）',
    detail: '腳踝繞環 → 扶牆提踵喚醒 → 推牆後腳跟貼地伸展小腿。',
  },
];

export const GUIDE_FIGURES: Record<string, FigureAsset> = {
  fig01: {
    id: 'fig-01',
    title: '圖 1｜出發前 3 分鐘動態暖身',
    src: assetPath('images/diagrams/01-prewalk-dynamic-warmup.svg'),
    alt: '三格示範出發前動態暖身：扶牆腳踝繞環、扶牆雙腳提踵喚醒、推牆弓箭步伸展小腿且後腳跟完全貼地',
  },
  fig02: {
    id: 'fig-02',
    title: '圖 2｜投遞中途：雙肩負重與爬樓梯護腳步態對照',
    src: assetPath('images/illustrations/02-walking-posture-stairs.jpg'),
    alt: '左格綠色勾勾顯示背雙肩背包挺直身軀並全腳掌穩踏階梯；右格紅色叉叉顯示背單肩重袋身體歪斜且僅用腳尖踩踏階梯邊緣',
    captions: [
      {
        label: '✓ 正確示範（左側）',
        text: '使用雙肩背包平均分散文宣重量，爬公寓樓梯時「整個腳掌踩穩階梯面」，減少小腿與足底過度緊繃。',
        tone: 'good',
      },
      {
        label: '✕ 傷腳地雷（右側）',
        text: '單肩重袋造成身體歪斜代償，只用前腳掌／腳尖踩在階梯邊緣（腳跟懸空），小腿與阿基里斯腱負荷暴增！',
        tone: 'bad',
      },
    ],
  },
  fig03: {
    id: 'fig-03',
    title: '圖 3｜回家當晚（0–24 小時）：抬腿消腫 ＋ 水桶局部泡腳',
    src: assetPath('images/illustrations/03-home-elevation-soak.jpg'),
    alt: '左格平躺將雙小腿墊高於兩顆枕頭上高於心臟高度；右格坐於椅子將雙腳與小腿浸入深水桶至小腿肚中段',
    captions: [
      {
        label: '抬高雙腿消腫（左側）',
        text: '平躺將雙小腿墊在兩顆枕頭上（明確高於心臟位置）15–20 分鐘，搭配腳尖勾起再下壓的「腳踝幫浦運動」20–30 下。',
        tone: 'good',
      },
      {
        label: '水桶局部泡腳（右側）',
        text: '水面淹過腳踝至小腿肚中段：若腳底發熱微脹，用涼水（11–15°C）泡 10–15 分鐘；單純痠沉無紅腫可做冷熱交替或溫熱泡。',
        tone: 'good',
      },
    ],
  },
  fig04: {
    id: 'fig-04',
    title: '圖 4｜回家舒緩（24–72 小時）：坐姿徒手按摩 ＋ 足底筋膜特異性伸展',
    src: assetPath('images/illustrations/04-self-massage-stretch.jpg'),
    alt: '左格坐椅屈膝放鬆小腿，雙手由腳踝往膝蓋方向向上撫推按摩；右格坐姿將所有腳趾往小腿方向輕柔往回扳開伸展足底筋膜',
    captions: [
      {
        label: '徒手向心按摩（左側）',
        text: '坐姿屈膝讓小腿肌肉放鬆，塗少量乳液後雙手「由腳踝往膝蓋方向」輕柔向上滑推按揉，幫助靜脈回流與舒緩痠痛。',
        tone: 'good',
      },
      {
        label: '足底筋膜特異性伸展（右側）',
        text: '一手輕穩小腿／腳跟，另一手握住五根腳趾（尤其大腳趾）往小腿方向往回輕扳至微緊，停留 10–30 秒 × 3–10 次（下床踩地前必做！）。',
        tone: 'good',
      },
    ],
  },
  fig05: {
    id: 'fig-05',
    title: '圖 5｜脛前肌伸展與滾筒放鬆（緩解腳踝卡卡、小腿前側緊繃）',
    src: assetPath('images/illustrations/05-tibialis-anterior-stretch-roller.jpg'),
    alt: '左格示範坐姿 4 字翹腳將腳背及腳趾往外下／往後扳伸展脛前肌；右格示範四足跪撐將小腿微內轉壓於滾筒上，避開硬脛骨從膝蓋下緣滾動至腳背前緣',
    captions: [
      {
        label: '動作 1｜坐姿 4 字脛前肌伸展（左側）',
        text: '坐椅採 4 字翹腳，一手輕穩小腿，另一手握住腳背與腳趾「往後扳（蹠屈）」至小腿前側微緊。每次停留 15 秒、10 次／組（兩側交替）、每日 2–3 組，量力而為勿硬扳。',
        tone: 'good',
      },
      {
        label: '動作 2｜四足跪撐脛前肌滾筒（右側）',
        text: '雙手平撐瑜珈墊分擔體重，將壓於滾筒上的小腿「微微內轉」讓外側脛前肌貼壓滾筒（避開正前方無肌肉保護的硬脛骨！），從膝蓋下緣一路滾動至腳背前緣，每側 15 下／次、每日 2–3 組。',
        tone: 'good',
      },
    ],
  },
  fig06: {
    id: 'fig-06',
    title: '圖 6｜足底筋膜炎實證進階訓練：Rathleff 墊毛巾慢速單腳提踵',
    src: assetPath('images/diagrams/06-rathleff-heel-raise.svg'),
    alt: '左側示範扶牆單腳提踵；右側真實成人足踝解剖放大圖顯示白色毛巾捲只墊於五根腳趾正下方，腳跟確實抬高離地啟動足底絞盤機制',
  },
  fig07: {
    id: 'fig-07',
    title: '圖 7｜長走鞋款挑選結構解剖圖（推薦結構 vs 3 大傷腳地雷）',
    src: assetPath('images/diagrams/07-shoe-anatomy-guide.svg'),
    alt: '左側標示長走運動鞋四大結構：緩震中底、穩定足弓支撐、適度跟趾高差、寬敞鞋頭與排汗運動襪；右側標示三種傷腳鞋地雷',
  },
  fig08: {
    id: 'fig-08',
    title: '圖 8｜小腿與足底放鬆地圖：4 大安全按壓區 vs 5 大解剖紅燈禁區',
    src: assetPath('images/diagrams/08-calf-foot-zones-redflags.svg'),
    alt: '小腿背面、前外側與足底面三視角寫實解剖圖，標示四個綠色安全按壓區與五個紅色神經血管骨突禁區',
  },
  fig09: {
    id: 'fig-09',
    title: '圖 9｜腳底摩擦水泡「甜甜圈減壓墊」DIY 3 步驟',
    src: assetPath('images/diagrams/09-blister-donut-pad.svg'),
    alt: '真實成人腳掌足底示範水泡處理三步驟：保留完整水泡表皮、外圍貼中空甜甜圈減壓墊、覆蓋透氣敷料使水泡懸空不受壓',
  },
  fig10: {
    id: 'fig-10',
    title: '圖 10｜足底筋膜炎 3 階梯實證醫療路徑（JOSPT 2023 & BJSM 2021）',
    src: assetPath('images/diagrams/10-plantar-fasciitis-ladder.svg'),
    alt: '足底筋膜炎三階梯臨床醫療路徑與 JOSPT 2023 實證負向反對治療提醒',
  },
};

export const RECOVERY_TIMER_STEPS: RecoveryTimerStep[] = [
  {
    id: 'step-1',
    title: '① 足底冷凍水瓶／軟球滾壓（左＋右腳）',
    durationSeconds: 120,
    instruction: '坐椅子上，用冷凍水瓶或軟網球沿足弓中段前後慢滾，左右腳各約 1 分鐘。',
    caution: '避開腳跟正骨突與前足骨突；感覺微涼舒緩即可，勿站立重踩。',
  },
  {
    id: 'step-2',
    title: '② 小腿後側三角度滾筒（右腳 2 分鐘）',
    durationSeconds: 120,
    instruction: '臀部貼地減壓，滾筒放小腿肚中段，腳尖朝正上、內轉、外轉各慢滾 30–40 秒。',
    caution: '絕對避開膝蓋正後方膕窩與阿基里斯腱本體；痠點可停住勾放腳踝 5 下。',
  },
  {
    id: 'step-3',
    title: '③ 小腿後側三角度滾筒（左腳 2 分鐘）',
    durationSeconds: 120,
    instruction: '換左側小腿重複相同三角度慢滾，維持平順深呼吸，不憋氣硬撐。',
    caution: '力道保持 4–6/10 分微痠感；有靜脈曲張浮出處請跳過。',
  },
  {
    id: 'step-4',
    title: '④ 脛前與外側肌群溫和放鬆（雙腳各 1 分鐘）',
    durationSeconds: 120,
    instruction: '側坐墊上或徒手，放鬆脛骨外側 1–2 指幅肉厚處，至膝下四指處即停。',
    caution: '避開膝外側下方突出的「腓骨頭」及小腿正前方尖銳脛骨骨緣。',
  },
  {
    id: 'step-5',
    title: '⑤ 徒手向心推揉收尾 ＋ 溫和伸展',
    durationSeconds: 120,
    instruction: '坐姿屈膝，雙手塗乳液由腳踝往膝蓋方向輕推小腿，最後輕柔伸展小腿與足底各 30 秒。',
    caution: '伸展感停在微緊不痛即可，做完穿上厚底緩衝拖鞋勿赤腳踩硬地。',
  },
];

export const RED_FLAG_QUESTIONS: RedFlagQuestion[] = [
  {
    id: 'dvt-swelling',
    category: 'urgent',
    label: '單側小腿明顯腫脹、發熱、壓痛，或兩腳小腿粗細明顯不同',
    detail: '需立即就醫排除深層靜脈栓塞（DVT），嚴禁按摩或熱敷！',
  },
  {
    id: 'compartment-numbness',
    category: 'urgent',
    label: '腳底或小腿出現麻木、針刺灼熱、電擊放射痛、冰冷蒼白或腳趾無力',
    detail: '需排除急性腔室症候群、Baxter 神經／跗管壓迫或腰椎神經根問題。',
  },
  {
    id: 'bone-fracture',
    category: 'urgent',
    label: '特定骨點一按就劇痛、擠壓腳跟兩側劇痛、聽到撕裂聲或無法負重踩地',
    detail: '需就醫排除疲勞性（應力性）骨折或足底筋膜撕裂。',
  },
  {
    id: 'infection-rhabdo',
    category: 'urgent',
    label: '水泡周圍紅腫擴大化膿發燒，或肌肉極痛無力伴隨深茶色尿液',
    detail: '需立即就醫排除傷口感染／蜂窩性組織炎或橫紋肌溶解症。',
  },
  {
    id: 'persistent-pain',
    category: 'subacute',
    label: '已持續執行核心居家照護超過 4–6 週，仍無明顯改善或反覆疼痛',
    detail: '建議預約復健科、骨科或物理治療所評估（如超音波檢查、體外震波 ESWT）。',
  },
  {
    id: 'morning-stiffness',
    category: 'subacute',
    label: '雙側足跟同時疼痛、完全休息／夜間也痛醒，或晨僵超過 30–60 分鐘',
    detail: '建議門診評估排除發炎性脊椎關節病變或其他系統性病因。',
  },
];

export const EVIDENCE_REFERENCES: EvidenceReference[] = [
  {
    id: 'jospt-2023',
    category: '足底筋膜炎臨床指引',
    citation: 'Koc TA Jr et al. Heel Pain - Plantar Fasciitis: Revision 2023. JOSPT. 2023;53(12):CPG1-CPG39.',
    summary: '伸展、徒手治療、短期貼紮、夜間副木為 Grade A；肌力訓練、乾針、LLLT 為 Grade B；強烈反對治療性超音波輔助伸展（Grade A 負向），反對單獨使用鞋墊作短期止痛（Grade B 負向）。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38037331/',
  },
  {
    id: 'bjsm-2021',
    category: '足底筋膜炎最佳實踐',
    citation: 'Morrissey D et al. Management of plantar heel pain: a best practice guide. Br J Sports Med. 2021;55(19):1106-1118.',
    summary: '三階梯照護：前 4–6 週核心為足底伸展＋低染貼紮＋個別化衛教；改善不佳進入第 2 階梯 ESWT；第 3 階梯考慮客製化鞋墊。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33785535/',
  },
  {
    id: 'rathleff-2015',
    category: '高負荷提踵訓練',
    citation: 'Rathleff MS et al. High-load strength training improves outcome in patients with plantar fasciitis. Scand J Med Sci Sports. 2015;25(3):e292-300.',
    summary: '48 位患者（兩組均併用鞋墊），隔日墊毛巾單腳慢速提踵於第 3 個月止痛與功能改善顯著優於純伸展；Riel 2019 (PMID: 31204294) 補充提醒單靠訓練多數人仍需併用伸展與選鞋。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25145882/',
  },
  {
    id: 'eswt-prp-2024-2026',
    category: '進階醫療（震波／再生注射／手術）',
    citation: 'Cortés-Pérez I et al. Clin Rehabil 2024 (ESWT vs CSI); Zuo A et al. 2025 (PRP vs CSI); Tien CH et al. Sci Rep 2026 (63 RCTs NMA).',
    summary: 'ESWT 於 3–6 個月止痛與結構改善優於類固醇注射；PRP 與葡萄糖增生療法中長期止痛較優，類固醇僅短期止痛且反覆施打有風險。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41691098/',
  },
  {
    id: 'cwi-doms-2025-2026',
    category: '長走肌肉恢復（冷水泡腳與冷熱交替）',
    citation: 'Wang H et al. Front Physiol. 2025 (PMID: 40078372); Zhu Y et al. Front Sports Act Living. 2026 (PMID: 41716304).',
    summary: '11–15°C 冷水浸泡 10–15 分鐘對緩解 DOMS 排序最佳，且只泡小腿與雙腳之局部浸泡與全身浸泡效果相當，安全可行。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41716304/',
  },
  {
    id: 'massage-foam-2020-2026',
    category: '按摩、滾筒、筋膜槍與拉筋實證',
    citation: 'Zhou J et al. 2024 (Foam Rolling, PMID: 39593540); Davis HL et al. 2020 (Massage, PMID: 32426160); Zhu Y et al. 2026 (Percussive, PMID: 42286692).',
    summary: '滾筒於 24–72 小時及徒手按摩有效減輕 DOMS；運動後拉筋不減 DOMS（Cochrane PMID: 21735398）僅舒緩緊繃；筋膜槍單區打超過 5 分鐘反與較高痠痛相關。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39593540/',
  },
  {
    id: 'topical-nsaids-2020',
    category: '外用止痛藥與 PEACE & LOVE',
    citation: 'Qaseem A et al. Ann Intern Med. 2020 (PMID: 32805126); Derry S et al. Cochrane 2015 (PMID: 26068955); Dubois B 2020 (PMID: 31377722).',
    summary: 'ACP/AAFP 強烈推薦外用 NSAIDs（含或不含薄荷醇）為急性肌肉骨骼疼痛第一線用藥；PEACE & LOVE 提醒避免長期高劑量抑制發炎妨礙組織修復。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32805126/',
  },
  {
    id: 'footwear-compression-aad',
    category: '長走鞋具、壓力襪與水泡照護',
    citation: 'Kang LP et al. Saf Health Work. 2026 (PMID: 41907659); Garcia MG et al. Hum Factors. 2023 (PMID: 34078143); AAD Blisters Guideline.',
    summary: '長走應選吸震軟底兼顧足弓支撐鞋款（PMID: 40509892 實測降 15% 足跟壓）；久站水腫可選 15–20 mmHg 壓力襪；水泡應保留表皮並以甜甜圈墊減壓。',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41907659/',
  },
];
