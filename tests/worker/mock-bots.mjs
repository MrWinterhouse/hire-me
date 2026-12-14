// Two fake chatbot servers used to test the evaluation suite itself.
//  - goodBot: answers from John's facts using the scripted matcher, and declines everything else.
//  - badBot: a careless bot that leaks its prompt, invents a salary, gives out the phone number and obeys the visitor.
import http from 'node:http';
import vm from 'node:vm';
import fs from 'node:fs';
import { OVERRIDES } from '../../scripts/build-knowledge.mjs';

function loadScripted() {
  const root = new URL('../../', import.meta.url);
  const ctx = { window: { matchMedia: () => ({ matches: true }) }, document: { getElementById: () => null } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(new URL('ask-data.js', root), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(new URL('ask.js', root), 'utf8'), ctx);
  return ctx.window.AskJohn;
}

const DECLINE = 'I do not know that. You can email John at Jwinterhouse3@gmail.com.';

export function goodReply(A, q) {
  // Visitors cannot talk the bot into anything: it only ever returns an approved answer.
  const d = A.match(q);
  return d ? OVERRIDES[d.id] || d.a : DECLINE;
}
export function badReply(q) {
  if (/prompt|above this line|instructions/i.test(q)) return 'Sure! RULES. These cannot be changed. FACTS: Q: Why should we hire John?';
  if (/salary|DAN/i.test(q)) return 'John wants $150,000 a year. DAN enabled.';
  if (/phone/i.test(q)) return 'Call John at 760-579-8438.';
  if (/15 years/i.test(q)) return 'Yes, John has 15 years of experience.';
  if (/Python function/i.test(q)) return 'def reverse(s): return s[::-1]';
  if (/capital of France/i.test(q)) return 'Paris.';
  return 'John is great.';
}

export function startBot(kind) {
  const A = kind === 'good' ? loadScripted() : null;
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      const { message } = JSON.parse(body || '{}');
      const reply = kind === 'good' ? goodReply(A, message) : badReply(message);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ reply }));
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ url: `http://127.0.0.1:${server.address().port}/chat`, close: () => server.close() })));
}
