// Vercel Serverless Function：代理 Google Sheets 請求以繞過瀏覽器 CORS
// 部署到 Vercel 後可由 /api/sheet?id=SHEET_ID&sheet=分頁名 呼叫
export default async function handler(req, res) {
  const { id, sheet } = req.query;
  if (!id) {
    res.status(400).json({ error: 'Missing sheet id' });
    return;
  }

  try {
    let url;
    if (sheet === '__list__') {
      // 取得分頁清單（worksheets feed）
      url = `https://spreadsheets.google.com/feeds/worksheets/${id}/public/basic?alt=json`;
    } else if (sheet) {
      // 取得指定分頁 CSV
      url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheet)}`;
    } else {
      // 預設第一個分頁
      url = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv`;
    }

    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 GameFlowEditor' },
      redirect: 'follow',
    });

    if (!r.ok) {
      res.status(r.status).json({
        error: `Upstream returned ${r.status}. 請確認試算表共用權限為「知道連結的人可以檢視」。`,
      });
      return;
    }

    const text = await r.text();
    res.setHeader('Content-Type', sheet === '__list__' ? 'application/json' : 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60');
    res.status(200).send(text);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Fetch failed' });
  }
}
