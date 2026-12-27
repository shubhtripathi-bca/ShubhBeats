export default async function handler(req, res) {
  const q = req.query.q || 'Arijit Singh';
  const urls = [
    `https://saavn.dev/api/search/songs?query=${encodeURIComponent(q)}&limit=15`,
    `https://jiosaavn-api-privatecvc2.vercel.app/search/songs?query=${encodeURIComponent(q)}`
  ];
  for (const url of urls) {
    try {
      const r = await fetch(url);
      if (r.ok) {
        const data = await r.json();
        return res.status(200).json(data);
      }
    } catch (e) {}
  }
  return res.status(502).json({ error: 'Upstream API failed' });
}
