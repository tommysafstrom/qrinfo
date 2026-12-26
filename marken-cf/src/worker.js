// Pinne-pinne-pinne (förr Märkesjakten) – Cloudflare Worker + Durable Object (SQLite)
// Statiska filer (index.html, app.js) ligger i ../public och serveras av Cloudflare.
// Allt under /api/ och /m/ går till en enda Durable Object som äger databasen.

import { DurableObject } from 'cloudflare:workers';
import MUTA_QR from './muta-qr.jpg';
const MUTA_NR = '070-540 18 38';

const COOKIE = 'mk';
const SHAPES = ['round', 'shield', 'pin', 'flag', 'rosette', 'blob'];
const NA = ['Järn','Stål','Åsk','Storm','Granit','Turbo','Dunder','Blixt','Kaos','Titan','Viking','Ninja','Bärsärk','Frost','Lava','Raket','Krom','Mega','Strump','Skägg','Kaffe','Snooze','Lego','Mjölk','Pyjamas','Banan','Gylf','Smör','Kudd','Toarulls'];
const NB = ['vargen','björnen','örnen','hammaren','draken','tjuren','kobran','kraken','tigern','orkanen','krossaren','vikingen','älgen','hajen','lejonet','gorillan','falken','bävern','mästaren','monstret'];

// Första start: Tommy (styrelsen) och Testbärt. Bara hasharna av länkkoderna ligger här.
const SEED = [
  { name: 'Tommy', nick: 'Vikingtjuren', hash: '72ecd0672af758502a4de8a8732a2e1ec9f8accca34526ca7c5c2db439200b4d', board: 1 },
  { name: 'Testbärt', nick: 'Testvargen', hash: '47ed863602bb4c7afbd17f39d1599cc3da250dcef694e165b0d5615247ca7fff', board: 0 },
];

// Ny adminlänk till styrelsen när den gamla tappats bort. Bara hashen ligger här.
const RECOVER = [{ id: '2026-12-22', hash: 'c99811091e71fb5663b48a1bd9d8d9b7cfe0f68096f621de4b8f00dc2194d1d8' }];

const rnd = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const genNick = () => NA[rnd(NA.length)] + NB[rnd(NB.length)];
const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const newToken = () => b64url(crypto.getRandomValues(new Uint8Array(18)));
async function sha(t) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(t)));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const txt = (v, n) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const okId = v => /^[a-z0-9_]{1,24}$/.test(String(v));
const okKey = v => /^[a-z0-9]{1,16}$/.test(String(v));
const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', ...extra } });
const cookieOf = req => {
  for (const part of (req.headers.get('Cookie') || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === COOKIE) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
};

export class Marken extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`
        create table if not exists members(id integer primary key autoincrement, name text not null, nick text not null default '', token_hash text unique not null, is_board integer not null default 0, created_at integer not null, last_seen integer);
        create table if not exists earned(member_id integer not null, badge text not null, at integer not null, primary key(member_id, badge));
        create table if not exists custom(id integer primary key autoincrement, n text, s text, k text, sh text, i text, p text, d text, by_member integer, at integer);
        create table if not exists proposals(id integer primary key autoincrement, member_id integer, n text, s text, k text, sh text, i text, p text, d text, at integer, status text not null default 'pending', decided_at integer);
        create table if not exists settings(k text primary key, v text);
        create table if not exists photos(member_id integer primary key, data blob not null, at integer not null);
        create table if not exists nominations(id integer primary key autoincrement, member_id integer, to_member integer, badge text, why text not null default '', at integer, status text not null default 'pending', decided_at integer);
      `);
      if (!this.q("select name from pragma_table_info('members') where name='photo_at'").length) this.sql.exec('alter table members add column photo_at integer');
      if (!this.q("select name from pragma_table_info('members') where name='hidden'").length) this.sql.exec('alter table members add column hidden integer not null default 0');
      const n = this.sql.exec('select count(*) as n from members').one().n;
      // Ny personlig länk till an1 (en gång, när an1 finns som medlem).
      if (!this.q("select k from settings where k='link:an1:2026-12-26'").length) {
        const t = this.q("select id from members where lower(trim(name))='an1' order by id limit 1")[0];
        if (t) {
          this.sql.exec('update members set token_hash=? where id=?', 'b03395c30ea74e57aba1018e0cbd8e31bc09a8c91821653ed0e292c24c7a363a', t.id);
          this.sql.exec("insert into settings(k,v) values('link:an1:2026-12-26','1')");
        }
      }
      // Testbärt: dold testperson med ny länk och Glömt flest (en gång).
      if (!this.q("select k from settings where k='testbart:2026-12-26'").length) {
        const ts = Date.now();
        let t = this.q("select id from members where name='Testbärt' order by id limit 1")[0];
        if (t) this.sql.exec('update members set token_hash=?, hidden=1 where id=?', 'faaa911c30ccb4435e6d4666bbcb998118f84f09a128cfcc0a3ca7ff5ab79303', t.id);
        else { this.sql.exec("insert into members(name,nick,token_hash,created_at,hidden) values('Testbärt','Testvargen',?,?,1)", 'faaa911c30ccb4435e6d4666bbcb998118f84f09a128cfcc0a3ca7ff5ab79303', ts); t = { id: this.sql.exec('select last_insert_rowid() as id').one().id }; }
        const bd = this.q('select id from members where is_board=1 order by id limit 1')[0];
        if (bd && !this.q("select id from nominations where to_member=? and badge='glomtflest' and status='ok'", t.id).length)
          this.sql.exec("insert into nominations(member_id,to_member,badge,why,at,status,decided_at) values(?,?,?,?,?,'ok',?)", bd.id, t.id, 'glomtflest', 'Testutdelning från styrelsen.', ts, ts);
        this.sql.exec("insert into settings(k,v) values('testbart:2026-12-26','1')");
      }
      // Engångsutdelning: Glömt flest till an1 (görs när an1 finns som medlem).
      if (!this.q("select k from settings where k='award:glomtflest:an1'").length) {
        const t = this.q("select id from members where lower(trim(name))='an1' order by id limit 1")[0];
        const bd = this.q('select id from members where is_board=1 order by id limit 1')[0];
        if (t && bd) {
          const ts = Date.now();
          this.sql.exec("insert into nominations(member_id,to_member,badge,why,at,status,decided_at) values(?,?,?,?,?,'ok',?)", bd.id, t.id, 'glomtflest', 'Ingen har lämnat kvar så mycket i en stuga som du. Styrelsen är imponerad.', ts, ts);
          this.sql.exec("insert into settings(k,v) values('award:glomtflest:an1','1')");
        }
      }
      // Engångsrättning: Ankbärt ska ha en anka som motiv.
      if (!this.q("select k from settings where k='fix:ankbart'").length) {
        this.sql.exec("update proposals set i='duck' where lower(n)='ankbärt'");
        this.sql.exec("update custom set i='duck' where lower(n)='ankbärt'");
        this.sql.exec("insert into settings(k,v) values('fix:ankbart','1')");
      }
      // Återställning av styrelsens länk (körs en gång per id).
      for (const r of RECOVER) if (!this.q('select k from settings where k=?', 'rec:' + r.id).length) {
        this.sql.exec('update members set token_hash=? where id=(select id from members where is_board=1 order by id limit 1)', r.hash);
        this.sql.exec("insert into settings(k,v) values(?, '1')", 'rec:' + r.id);
      }
      if (n === 0) for (const s of SEED) this.sql.exec('insert into members(name,nick,token_hash,is_board,created_at) values(?,?,?,?,?)', s.name, s.nick, s.hash, s.board, Date.now());
    });
  }

  q(sql, ...b) { return this.sql.exec(sql, ...b).toArray(); }
  auto() { return this.q("select v from settings where k='auto'")[0]?.v === '1'; }

  async who(req) {
    const t = cookieOf(req);
    if (!t || t.length > 64) return null;
    return this.q('select id,name,nick,is_board from members where token_hash=?', await sha(t))[0] || null;
  }

  async fetch(req) {
    try { return await this.route(req); }
    catch (e) { console.error(e); return json({ error: 'serverfel' }, 500); }
  }

  async route(req) {
    const url = new URL(req.url), p = url.pathname, origin = url.origin;
    const link = t => `${origin}/m/${t}`;

    if (p.startsWith('/m/') && req.method === 'GET') {
      const t = decodeURIComponent(p.slice(3));
      const ok = t.length <= 64 && this.q('select id from members where token_hash=?', await sha(t))[0];
      if (!ok) return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:40px;text-align:center"><h1>Länken fungerar inte</h1><p>Den kan ha bytts ut. Be Tommy om en ny.</p>', { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } });
      const cur = await this.who(req);
      if (cur && cur.id !== ok.id && url.searchParams.get('byt') !== '1') {
        const nx = this.q('select name from members where id=?', ok.id)[0]?.name || 'någon annan';
        const e = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Byta person?</title><body style="font:18px/1.5 system-ui;margin:0;min-height:100vh;display:grid;place-items:center;background:#ffcf3a;color:#1b1830;text-align:center;padding:24px"><div style="max-width:30em"><h1 style="font-size:30px;margin:0 0 12px">Byta person?</h1><p>Du är inloggad som <b>${e(cur.name)}</b> här. Länken du öppnade tillhör <b>${e(nx)}</b>.</p><p><a href="/" style="display:block;background:#1b1830;color:#fff;padding:14px;border-radius:999px;text-decoration:none;font-weight:700;margin:18px 0 10px">Fortsätt som ${e(cur.name)}</a><a href="?byt=1" style="display:block;border:2px solid #1b1830;color:#1b1830;padding:12px;border-radius:999px;text-decoration:none;font-weight:700">Logga in som ${e(nx)}</a></p><p style="font-size:14px;opacity:.75">Vill du bara testa länken? Öppna den i ett privat fönster i stället.</p></div>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
      }
      return new Response(null, { status: 302, headers: { Location: '/', 'Cache-Control': 'no-store',
        'Set-Cookie': `${COOKIE}=${encodeURIComponent(t)}; Path=/; Max-Age=${60 * 60 * 24 * 400}; HttpOnly; Secure; SameSite=Lax` } });
    }
    if (!p.startsWith('/api/')) return json({ error: 'saknas' }, 404);
    const path = p.slice(5);

    if (path === 'logout') return json({ ok: true }, 200, { 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` });
    if (req.method !== 'GET' && !(req.headers.get('Content-Type') || '').startsWith('application/json')) return json({ error: 'json' }, 415);
    const me = await this.who(req);
    if (!me) return json({ error: 'login' }, 401);
    let body = {};
    if (req.method === 'POST') { const t = await req.text(); if (t.length > (path === 'photo' ? 400000 : 20000)) return json({ error: 'stor' }, 413); try { body = JSON.parse(t || '{}'); } catch { return json({ error: 'json' }, 400); } }
    const board = !!me.is_board, now = Date.now();

    if (req.method === 'GET' && path === 'state') {
      this.sql.exec('update members set last_seen=? where id=?', now, me.id);
      // Dolda medlemmar syns bara för styrelsen och för sig själva.
      const hid = new Set(board ? [] : this.q('select id from members where hidden=1').map(r => r.id));
      hid.delete(me.id);
      const vis = id => !hid.has(id);
      return json({
        me: { id: me.id, name: me.name, nick: me.nick, board },
        members: this.q('select id,name,nick,is_board as board,photo_at as photo,hidden from members order by id').filter(m => vis(m.id)).map(m => ({ ...m, board: !!m.board, hidden: board ? !!m.hidden : undefined })),
        earned: this.q('select member_id as m,badge as b,at from earned').filter(e => vis(e.m)),
        custom: this.q('select id,n,s,k,sh,i,p,d,by_member as by,at from custom order by id'),
        proposals: this.q('select id,member_id as u,n,s,k,sh,i,p,d,status,at,decided_at as dat from proposals order by id desc limit 300').filter(p => vis(p.u)),
        nominations: this.q('select id,member_id as u,to_member as "to",badge,why,status,at,decided_at as dat from nominations order by id desc limit 1000').filter(n => vis(n.u) && vis(n.to)),
        auto: this.auto(),
        muta: MUTA_NR,
      });
    }
    if (req.method === 'GET' && path === 'muta-qr') return new Response(MUTA_QR, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=86400', 'X-Robots-Tag': 'noindex' } });
    const pm = path.match(/^photo\/(\d+)$/);
    if (req.method === 'GET' && pm) {
      const r = this.q('select data from photos where member_id=?', parseInt(pm[1], 10))[0];
      if (!r) return json({ error: 'saknas' }, 404);
      return new Response(r.data, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
    }
    if (req.method !== 'POST') return json({ error: 'metod' }, 405);

    if (path === 'photo') {
      let bin;
      try { bin = Uint8Array.from(atob(String(body.data || '')), c => c.charCodeAt(0)); } catch { return json({ error: 'bild' }, 400); }
      if (bin.length < 200 || bin.length > 280000 || bin[0] !== 0xFF || bin[1] !== 0xD8 || bin[2] !== 0xFF) return json({ error: 'bild' }, 400);
      this.sql.exec('insert into photos(member_id,data,at) values(?,?,?) on conflict(member_id) do update set data=excluded.data, at=excluded.at', me.id, bin.buffer, now);
      this.sql.exec('update members set photo_at=? where id=?', now, me.id);
      return json({ ok: true });
    }
    if (path === 'photo/remove') {
      this.sql.exec('delete from photos where member_id=?', me.id);
      this.sql.exec('update members set photo_at=null where id=?', me.id);
      return json({ ok: true });
    }

    if (path === 'nick') { this.sql.exec('update members set nick=? where id=?', txt(body.nick, 24), me.id); return json({ ok: true }); }
    if (path === 'earn') {
      if (!okId(body.badge)) return json({ error: 'badge' }, 400);
      this.sql.exec('insert or ignore into earned(member_id,badge,at) values(?,?,?)', me.id, body.badge, now); return json({ ok: true });
    }
    if (path === 'unearn') { this.sql.exec('delete from earned where member_id=? and badge=?', me.id, String(body.badge)); return json({ ok: true }); }
    if (path === 'propose') {
      const f = { n: txt(body.n, 32), s: txt(body.s, 10).toUpperCase(), k: txt(body.k, 20), d: txt(body.d, 160) };
      if (!f.n || !f.s || !f.d || !SHAPES.includes(body.sh) || !okKey(body.i) || !okKey(body.p)) return json({ error: 'fält' }, 400);
      if (this.sql.exec("select count(*) as n from proposals where member_id=? and status='pending'", me.id).one().n >= 20) return json({ error: 'för många' }, 429);
      if (me.is_board) {
        // Styrelsens egna förslag antas direkt.
        this.ctx.storage.transactionSync(() => {
          this.sql.exec("insert into proposals(member_id,n,s,k,sh,i,p,d,at,status,decided_at) values(?,?,?,?,?,?,?,?,?,'ok',?)", me.id, f.n, f.s, f.k, body.sh, body.i, body.p, f.d, now, now);
          this.sql.exec('insert into custom(n,s,k,sh,i,p,d,by_member,at) values(?,?,?,?,?,?,?,?,?)', f.n, f.s, f.k, body.sh, body.i, body.p, f.d, me.id, now);
        });
        return json({ ok: true, board: true });
      }
      this.sql.exec('insert into proposals(member_id,n,s,k,sh,i,p,d,at) values(?,?,?,?,?,?,?,?,?)', me.id, f.n, f.s, f.k, body.sh, body.i, body.p, f.d, now);
      return json({ ok: true });
    }
    if (path === 'nominate') {
      const to = parseInt(body.to, 10);
      const tgt = this.q('select id,hidden from members where id=?', to)[0];
      if (!okId(body.badge) || !Number.isInteger(to) || !tgt || (tgt.hidden && !board && to !== me.id)) return json({ error: 'fält' }, 400);
      if (this.sql.exec("select count(*) as n from nominations where member_id=? and status='pending'", me.id).one().n >= 30) return json({ error: 'för många' }, 429);
      const auto = this.auto();
      this.sql.exec('insert into nominations(member_id,to_member,badge,why,at,status,decided_at) values(?,?,?,?,?,?,?)', me.id, to, body.badge, txt(body.why, 200), now, auto ? 'ok' : 'pending', auto ? now : null);
      return json({ ok: true, auto });
    }

    // ---- Styrelsen ----
    if (!board) return json({ error: 'board' }, 403);
    if (path === 'award') {
      const to = parseInt(body.to, 10);
      if (!okId(body.badge) || !Number.isInteger(to) || !this.q('select id from members where id=?', to)[0]) return json({ error: 'fält' }, 400);
      this.sql.exec("insert into nominations(member_id,to_member,badge,why,at,status,decided_at) values(?,?,?,?,?,'ok',?)", me.id, to, body.badge, txt(body.why, 200), now, now);
      return json({ ok: true });
    }
    if (path === 'auto') {
      const on = !!body.on;
      let n = 0;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("insert into settings(k,v) values('auto',?) on conflict(k) do update set v=excluded.v", on ? '1' : '0');
        if (on) { n = this.sql.exec("select count(*) as n from nominations where status='pending'").one().n; this.sql.exec("update nominations set status='ok',decided_at=? where status='pending'", now); }
      });
      return json({ ok: true, on, approved: n });
    }
    if (path === 'decide') {
      const st = body.ok ? 'ok' : 'no', id = parseInt(body.id, 10);
      if (body.kind === 'p') {
        this.ctx.storage.transactionSync(() => {
          const r = this.q("select * from proposals where id=? and status='pending'", id)[0];
          if (!r) return;
          this.sql.exec('update proposals set status=?,decided_at=? where id=?', st, now, id);
          if (body.ok) this.sql.exec('insert into custom(n,s,k,sh,i,p,d,by_member,at) values(?,?,?,?,?,?,?,?,?)', r.n, r.s, r.k, r.sh, r.i, r.p, r.d, r.member_id, now);
        });
      } else if (body.kind === 'n') {
        this.sql.exec("update nominations set status=?,decided_at=? where id=? and status='pending'", st, now, id);
      } else return json({ error: 'kind' }, 400);
      return json({ ok: true });
    }
    if (path === 'members') {
      const name = txt(body.name, 40); if (!name) return json({ error: 'namn' }, 400);
      const t = newToken();
      this.sql.exec('insert into members(name,nick,token_hash,created_at) values(?,?,?,?)', name, txt(body.nick, 24) || genNick(), await sha(t), now);
      return json({ id: this.sql.exec('select last_insert_rowid() as id').one().id, link: link(t) });
    }
    let m = path.match(/^members\/(\d+)\/(link|remove|photo-remove|hide)$/);
    if (m) {
      const id = parseInt(m[1], 10);
      if (!this.q('select id from members where id=?', id)[0]) return json({ error: 'saknas' }, 404);
      if (m[2] === 'hide') { this.sql.exec('update members set hidden=? where id=?', body.hidden ? 1 : 0, id); return json({ ok: true }); }
      if (m[2] === 'photo-remove') { this.sql.exec('delete from photos where member_id=?', id); this.sql.exec('update members set photo_at=null where id=?', id); return json({ ok: true }); }
      if (m[2] === 'link') { const t = newToken(); this.sql.exec('update members set token_hash=? where id=?', await sha(t), id); return json({ link: link(t) }); }
      if (id === me.id) return json({ error: 'själv' }, 400);
      this.ctx.storage.transactionSync(() => {
        for (const s of ['delete from photos where member_id=?', 'delete from earned where member_id=?', 'delete from proposals where member_id=?', 'delete from nominations where member_id=? or to_member=?', 'delete from members where id=?'])
          this.sql.exec(s, ...Array(s.split('?').length - 1).fill(id));
      });
      return json({ ok: true });
    }
    return json({ error: 'saknas' }, 404);
  }
}

export default {
  async fetch(req, env) {
    const p = new URL(req.url).pathname;
    if (p.startsWith('/api/') || p.startsWith('/m/')) return env.MARKEN.get(env.MARKEN.idFromName('main')).fetch(req);
    return env.ASSETS.fetch(req);
  },
};
