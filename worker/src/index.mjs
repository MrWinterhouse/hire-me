import { KNOWLEDGE } from './knowledge.mjs';
import { buildSystemPrompt, validateBody, extractText, cleanReply, makeLimiter } from './logic.mjs';

const DEFAULT_MODEL = '@cf/google/gemma-4-26b-a4b-it';
const perMinute = makeLimiter({ max: 8, windowMs: 60_000 });
const perDay = makeLimiter({ max: 60, windowMs: 86_400_000 });

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
}
function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(origin ? cors(origin) : {}) },
  });
}
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), ms); });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowed = allowedOrigins(env);
    const originOk = allowed.includes(origin);

    if (request.method === 'OPTIONS') {
      return originOk ? new Response(null, { status: 204, headers: cors(origin) }) : new Response(null, { status: 403 });
    }
    if (url.pathname !== '/chat') return json({ error: 'Not found.' }, 404);
    if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405, originOk ? origin : '');
    if (!originOk) return json({ error: 'This origin is not allowed.' }, 403);

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!perMinute(ip) || !perDay(ip)) return json({ error: 'Too many questions. Please wait a minute and try again.' }, 429, origin);
    // Cloudflare's rate limit (see wrangler.toml). It is the stronger check, because each Worker instance above keeps its own count.
    if (env.CHAT_LIMIT && !(await env.CHAT_LIMIT.limit({ key: ip })).success) {
      return json({ error: 'Too many questions. Please wait a minute and try again.' }, 429, origin);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: 'Send a JSON body.' }, 400, origin); }
    const check = validateBody(body);
    if (!check.ok) return json({ error: check.error }, 400, origin);

    const messages = [
      { role: 'system', content: buildSystemPrompt(KNOWLEDGE) },
      ...check.history,
      { role: 'user', content: check.message },
    ];
    try {
      // enable_thinking: false stops Gemma 4 from spending its tokens on hidden reasoning, which left the visible reply empty.
      const out = await withTimeout(env.AI.run(env.MODEL || DEFAULT_MODEL, { messages, max_tokens: 350, temperature: 0.2, chat_template_kwargs: { enable_thinking: false } }), 15_000);
      const reply = cleanReply(extractText(out));
      if (!reply) return json({ error: 'No safe answer available.' }, 502, origin);
      return json({ reply }, 200, origin);
    } catch {
      return json({ error: 'The AI is unavailable right now.' }, 502, origin);
    }
  },
};
