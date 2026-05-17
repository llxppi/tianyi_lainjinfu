const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// 读取 .env
const env = {};
try {
  fs.readFileSync(path.join(__dirname, '.env'), 'utf8')
    .split('\n').forEach(line => {
      const [k, ...v] = line.split('=');
      if (k && v.length) env[k.trim()] = v.join('=').trim();
    });
} catch {}

const MIME = {
  '.html': 'text/html', '.js': 'application/javascript',
  '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon',
};

function proxyPost(targetUrl, apiKey, body, res) {
  const url = new URL(targetUrl);
  const req = https.request({
    hostname: url.hostname,
    path: url.pathname,
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(body),
    },
  }, upstream => {
    res.writeHead(upstream.statusCode, { 'Content-Type': 'application/json' });
    upstream.pipe(res);
  });
  req.on('error', () => { res.writeHead(502); res.end('{}'); });
  req.write(body);
  req.end();
}

function readBody(req) {
  return new Promise(resolve => {
    let data = '';
    req.on('data', chunk => data += chunk);
    req.on('end', () => resolve(data));
  });
}

http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/chat') {
    const body = await readBody(req);
    return proxyPost('https://api.qnaigc.com/v1/chat/completions', env.TIANYI_API_KEY || '', body, res);
  }

  if (req.method === 'POST' && req.url === '/api/image') {
    const body = await readBody(req);
    return proxyPost('https://deeprouter.top/v1/images/generations', env.IMAGE_API_KEY || '', body, res);
  }

  // 静态文件
  const filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'text/plain' });
    res.end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log('Server running'));
