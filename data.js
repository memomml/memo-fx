// XAUUSD Daily Trading Journal Data (Pure RR Tracking — No Capital Needed)
// อัปเดตเพิ่มออเดอร์ใหม่ใน array TRADES ด้านล่างนี้ทุกวัน
window.JOURNAL_CONFIG = {
  brandName: "MEMO FX",
  brandSub: "XAUUSD",
  subtitle: "Daily Sniper RR Journal & Recap Workspace",
  symbol: "OANDA:XAUUSD"
};

window.TRADES = [
  {
    id: 1,
    date: "2026-12-22",
    time: "22:13 UTC+7",
    session: "NEW YORK",
    pair: "XAUUSD",
    timeframe: "1H / 15m",
    side: "SELL",
    status: "PENDING", // PENDING | OPEN | WIN | LOSS | BE
    setupName: "S&R Flip 3,630 + Macro Descending Trendline",
    tags: ["S&R Flip", "Macro Trendline", "Bearish Structure", "Sniper Entry"],
    entry: 3628.00,
    sl: 3633.00,
    slDistance: 5.00,
    tps: [
      { label: "TP 1", price: 3603.00, distance: 25.00, rr: 5, winEst: "30–50%", note: "แบ่งปิด 40–50% + เลื่อน SL กันหน้าทุน", hit: false },
      { label: "TP 2", price: 3588.00, distance: 40.00, rr: 8, winEst: "22–38%", note: "แบ่งปิดเพิ่ม 30% + เลื่อน SL ล็อกที่ TP 1", hit: false },
      { label: "TP 3", price: 3568.00, distance: 60.00, rr: 12, winEst: "15–28%", note: "ปิดทั้งหมดบริเวณ Major Support (3,567.93)", hit: false }
    ],
    maxRR: 12,
    resultRR: null, // เก็บเป็น RR ล้วนเมื่อปิดไม้ เช่น +5.0, +12.0, -1.0, 0
    chartImage: "./charts/trade-001.png",
    tvLayoutUrl: "https://www.tradingview.com/chart/narGbyq5/",
    tvSnapshotUrl: "https://www.tradingview.com/x/A4bzIgTj/",
    checklist: [
      { text: "เทรนด์หลัก 4H / 1H ชัดเจน (Bearish Lower High / Lower Low)", checked: true },
      { text: "โซนเข้ามี Confluence 2 อย่างขึ้นไป (S&R Flip + Macro Trendline)", checked: true },
      { text: "SL แคบตามโครงสร้าง (5.0 pts) รีด RR ได้เกิน 1:5", checked: true },
      { text: "รอแท่งเทียนคอนเฟิร์ม TF 5m/15m ที่โซนก่อนเข้า", checked: false }
    ],
    analysis: {
      structure: "โครงสร้าง 4H และ 1H เป็นขาลงชัดเจน (Lower High: 3,719.30 → 3,690.31 → 3,630.00 และ Lower Low: 3,567.93) ราคาเพิ่งเด้งกลับขึ้นมาทดสอบแนวต้านย่อย",
      confluence: "จุดซ้อนทับระหว่าง S&R Flip แนวรับเดิมที่หลุดลงมา (3,630.00) + เส้นเทรนด์ไลน์ขาลงหลักสีน้ำเงินจาก High 3,719.30",
      executionPlan: "รอราคาดีดขึ้นมาโซน 3,627.50–3,630.00 แล้วสังเกตแท่งเทียนปฏิเสธราคาใน TF 5m/15m (กันสะบัดไส้กิน SL เหนือเลขกลม 3,630) ก่อนกด SELL SL แคบ 5 เหรียญที่ 3,633.00"
    },
    recap: "รอราคาเข้าโซนเกี่ยวออเดอร์ (อัปเดตล่าสุด: แท่ง 1H ชนเส้นประ Inner Trendline ที่ 3,614.36 แล้วทิ้งไส้บนกดลงมาแถว 3,606–3,612 ยังอยู่ในโครงสร้างขาลง)"
  }
];
