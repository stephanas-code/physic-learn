import http from 'http';
import { URL } from 'url';
import fs from 'fs';
import path from 'path';

const PORT = process.env.PORT || 3001;
// Proxy now runs in mock-only mode for offline/local usage.
const USE_MOCK = true;
console.log('Proxy running in MOCK mode (no upstream calls).');

const handler = async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'POST' && url.pathname === '/api/generate') {
    let body = '';
    for await (const chunk of req) body += chunk;
    try {
      const payload = JSON.parse(body);
      // Always return a simple mock response. The front-end will parse { text }.
      const mockText = `Mock generated content for model ${payload.model || 'mock-model'} with prompt: ${String(payload.contents || payload)}.`;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ text: mockText }));
    } catch (err) {
      console.error('Proxy generate error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: String(err) }));
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/chat') {
    let body = '';
    for await (const chunk of req) body += chunk;
    try {
      const payload = JSON.parse(body);
      const text = `(mock) Response to: ${payload.message || ''}`;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ text }));
    } catch (err) {
      console.error('Proxy chat error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: String(err) }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
};

const server = http.createServer(handler);
server.listen(PORT, () => console.log(`Proxy server listening on http://localhost:${PORT}`));
