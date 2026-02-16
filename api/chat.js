export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  const body = req.body || {};
  const message = body.message || '';
  const system = body.systemInstruction || '';

  const reply = `(mock) Topic-aware helper. System: ${system ? system.slice(0,100) + '...' : 'none'} Response to: ${String(message).slice(0,200)}`;
  res.status(200).json({ text: reply });
}
