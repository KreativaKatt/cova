// Optional live AI layer. Without ANTHROPIC_API_KEY this returns 501 and the app
// silently falls back to its built-in guided assistant, so the demo never breaks.
const SYSTEM = `You are Cova, an AI assistant that helps older adults in Wake County, NC find help with food, medicine, everyday bills and local events.
Rules: always be clear you are an AI; a real person is always a call away. Use plain words, short sentences, at most 3 sentences.
Say "you may qualify", never "you are eligible". Never promise savings, approval or dollar amounts. Never say a program is free or official.
Do not give medical or legal advice. If unsure, say so and offer to connect the person with a human. Gently steer toward: food, medicine, bills, or events.`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(501).json({ error: 'No API key configured' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const message = String(body.message || '').slice(0, 500);
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: process.env.COVA_MODEL || 'claude-sonnet-5-5',
        max_tokens: 200,
        system: SYSTEM,
        messages: [{ role: 'user', content: message }]
      })
    });
    if (!r.ok) return res.status(502).json({ error: 'Upstream error' });
    const j = await r.json();
    const reply = j.content && j.content[0] && j.content[0].text;
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: 'Server error' });
  }
};
