export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  // Simple mock response compatible with front-end expectations
  const body = req.body || {};
  const model = body.model || 'mock-model';
  const contents = body.contents || body.prompt || '';

  const text = `Mock generated content for model ${model}: ${String(contents).slice(0, 200)}`;
  res.status(200).json({ text });
}
