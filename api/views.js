// The view counter, as a small Vercel function next to the page (/api/views). POST: one more view, GET: only look.
// Vercel keeps no numbers by itself, so the number lives at Abacus, a free counter service, under a name that says nothing.
// The visitor's browser only ever talks to this site; Abacus sees this server and never the visitor.
const NAME = process.env.VIEWS_KEY || 'nd096434d38bd76ad/k9b66b6eef5d58323';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const r = await fetch('https://abacus.jasoncameron.dev/' + (req.method === 'POST' ? 'hit/' : 'get/') + NAME, { signal: AbortSignal.timeout(5000) });
    if (r.status === 404) return res.status(200).json({ views: 0 });
    const n = (await r.json()).value;
    if (!r.ok || typeof n !== 'number') throw new Error('no number');
    res.status(200).json({ views: n });
  } catch (e) { res.status(503).json({ views: null }); }
};
