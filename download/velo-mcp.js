#!/usr/bin/env node
/* Velo MCP 서버 — Claude 같은 AI가 Velo 영상 편집기를 직접 편집하게 해 줍니다.
 * 설치 없이 Node.js(18 이상)만 있으면 됩니다:  node velo-mcp.js
 * Claude(MCP 클라이언트) ⇄(stdio)⇄ 이 서버 ⇄(WebSocket 127.0.0.1:52818)⇄ Velo 편집기 ("🤖 AI 연결" 버튼) */
'use strict';
const http = require('http'), crypto = require('crypto');
const PORT = +(process.env.VELO_MCP_PORT || 52818);
const ORIGINS = [/^https:\/\/yoonslog\.github\.io$/, /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/, /^null$/, /^app:\/\//, /^file:\/\//];
const log = (...a) => process.stderr.write('[velo-mcp] ' + a.join(' ') + '\n');

/* ---------- 최소 WebSocket 서버 (외부 패키지 없음) ---------- */
let editor = null, nextId = 1; const pending = new Map();
function wsSend(sock, text) {
  const p = Buffer.from(text, 'utf8'), n = p.length; let h;
  if (n < 126) h = Buffer.from([0x81, n]);
  else if (n < 65536) { h = Buffer.alloc(4); h[0] = 0x81; h[1] = 126; h.writeUInt16BE(n, 2); }
  else { h = Buffer.alloc(10); h[0] = 0x81; h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
  sock.write(Buffer.concat([h, p]));
}
function onSocket(sock) {
  let buf = Buffer.alloc(0), frag = [], fragOp = 0;
  sock.on('data', d => {
    buf = Buffer.concat([buf, d]);
    for (;;) {
      if (buf.length < 2) return;
      const fin = !!(buf[0] & 0x80), op = buf[0] & 15, masked = !!(buf[1] & 0x80); let len = buf[1] & 127, off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      if (len > 64 * 1024 * 1024) { sock.destroy(); return; }
      const need = off + (masked ? 4 : 0) + len; if (buf.length < need) return;
      let pay = buf.subarray(off + (masked ? 4 : 0), need);
      if (masked) { const m = buf.subarray(off, off + 4); pay = Buffer.from(pay); for (let i = 0; i < pay.length; i++) pay[i] ^= m[i & 3]; }
      buf = buf.subarray(need);
      if (op === 8) { sock.end(); return; }
      if (op === 9) { const pg = Buffer.concat([Buffer.from([0x8a, pay.length]), pay]); if (pay.length < 126) sock.write(pg); continue; }
      if (op === 10) continue;
      if (op === 1 || op === 2) { frag = [pay]; fragOp = op; } else if (op === 0) frag.push(pay);
      if (fin) { const msg = Buffer.concat(frag).toString('utf8'); frag = []; if (fragOp === 1) onEditorMessage(sock, msg); }
    }
  });
  const gone = () => { if (editor === sock) { editor = null; for (const [, p] of pending) p.reject(new Error('Velo 편집기와 연결이 끊겼습니다.')); pending.clear(); log('편집기 연결 끊김'); } };
  sock.on('close', gone); sock.on('error', gone);
}
function onEditorMessage(sock, msg) {
  let m; try { m = JSON.parse(msg); } catch (e) { return; }
  if (m.hello === 'velo-editor') { editor = sock; log('편집기 연결됨 (Velo ' + m.version + ')'); return; }
  const p = pending.get(m.id); if (!p) return; pending.delete(m.id); clearTimeout(p.timer);
  m.ok ? p.resolve(m.result) : p.reject(new Error(m.error || '편집기 오류'));
}
const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }); res.end('velo-mcp 실행 중'); });
server.on('upgrade', (req, sock) => {
  const origin = req.headers.origin || 'null';
  if (!ORIGINS.some(r => r.test(origin)) || (req.url || '').split('?')[0] !== '/velo' || !req.headers['sec-websocket-key']) { sock.write('HTTP/1.1 403 Forbidden\r\n\r\n'); sock.destroy(); log('거부된 연결:', origin); return; }
  const acc = crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + acc + '\r\n\r\n');
  if (editor && editor !== sock) { try { editor.destroy(); } catch (e) {} }
  onSocket(sock);
});
server.on('error', e => { log('포트 ' + PORT + ' 사용 불가: ' + e.message + ' (이미 다른 velo-mcp가 실행 중일 수 있습니다)'); });
server.listen(PORT, '127.0.0.1', () => log('편집기 연결 대기 중: ws://127.0.0.1:' + PORT + '/velo'));

function callEditor(op, args) {
  return new Promise((resolve, reject) => {
    if (!editor) return reject(new Error('Velo 편집기가 연결되어 있지 않습니다. 편집기를 열고 위쪽의 "🤖 AI 연결" 버튼을 눌러 주세요.'));
    const id = nextId++, timer = setTimeout(() => { pending.delete(id); reject(new Error('편집기 응답 시간 초과')); }, 30000);
    pending.set(id, { resolve, reject, timer }); wsSend(editor, JSON.stringify({ id, op, args: args || {} }));
  });
}

/* ---------- MCP 도구 정의 ---------- */
const num = (d) => ({ type: 'number', description: d }), str = (d) => ({ type: 'string', description: d });
const obj = (properties, required) => ({ type: 'object', properties, required: required || [], additionalProperties: false });
const TOOLS = [
  ['get_project', '프로젝트 전체 상태(해상도, 길이, 트랙, 소스, 폴더, 모든 클립 요약)를 읽는다. 편집 전에 항상 먼저 호출.', obj({})],
  ['get_clip', '클립 하나의 모든 속성(JSON)을 읽는다.', obj({ id: str('클립 id') }, ['id'])],
  ['list_templates', '사용할 수 있는 자막 템플릿, 등장/반복 애니메이션, 전환, 마스크, 가속 이름 목록.', obj({})],
  ['add_text', '자막(글자) 클립을 추가한다. start/duration은 초. template로 스타일 지정(예: "100점 (아래 하늘색 띠)"), props로 세부 속성(skew 기울기, band 아랫부분 색 띠 등) 지정 가능. x,y는 화면의 % (50,50=가운데).',
    obj({ text: str('내용'), start: num('시작(초), 생략하면 재생 헤드'), duration: num('길이(초), 기본 4'), track: str('V2~V5'), x: num('가로 %'), y: num('세로 %'), size: num('글자 크기'), color: str('글자 색 #rrggbb'), font: str('글꼴 이름'), bold: { type: 'boolean' }, template: str('템플릿 이름'), props: { type: 'object', description: '추가 클립 속성(예: ain, ainD, loop, skew, band, bandC, bandH, bandA, strokes, sh)' } })],
  ['add_clip', '보관함의 소스(영상/사진/오디오)를 타임라인에 넣는다. 영상은 영상+오디오 두 클립으로 들어간다.', obj({ source_id: str('get_project의 sources[].id'), track: str('V1~V5 또는 A1~A3'), start: num('시작(초)') }, ['source_id'])],
  ['add_shape', '도형/요소 클립 추가. props는 도형 속성.', obj({ props: { type: 'object' }, start: num('시작(초)'), duration: num('길이(초)'), track: str('트랙') })],
  ['update_clip', '클립 속성을 바꾼다(깊은 병합: fx, lum, mask, tin, tout). 예: {x:50,y:30,scale:120,rot:5,op:80,text:"..",size:90,fx:{blur:20},mask:{type:"circle",mw:60},ain:"pop",loop:"float",bgb:70(흐린 배경),skew:15}. 영상/사진 마스크 type: circle,ellipse,rect,round,text.', obj({ id: str('클립 id'), props: { type: 'object' } }, ['id', 'props'])],
  ['move_clip', '클립을 다른 시간/트랙으로 옮긴다.', obj({ id: str('클립 id'), start: num('새 시작(초)'), track: str('새 트랙') }, ['id'])],
  ['trim_clip', '원본 기준 in/out 지점(초)을 바꿔 클립 앞뒤를 자른다.', obj({ id: str('클립 id'), in_point: num('원본 시작(초)'), out_point: num('원본 끝(초)') }, ['id'])],
  ['split_clip', '타임라인 시간(초) at에서 클립을 둘로 자른다(연결된 오디오도 같이).', obj({ id: str('클립 id'), at: num('타임라인 시간(초)') }, ['id', 'at'])],
  ['delete_clips', '클립 삭제. ripple=true면 뒤 클립을 당겨 빈틈을 메운다.', obj({ ids: { type: 'array', items: { type: 'string' } }, ripple: { type: 'boolean' } }, ['ids'])],
  ['set_keyframes', '속성 키프레임 설정. prop: x,y,scale,rot,op,vol. keys: [[클립 안 시간(초), 값, 가속(선택: in,out,io,fast,snap,back,hold 또는 [x1,y1,x2,y2])], ...]. constant를 주면 키프레임을 지우고 고정값으로.', obj({ id: str('클립 id'), prop: str('x|y|scale|rot|op|vol'), keys: { type: 'array', items: { type: 'array' } }, constant: num('고정값') }, ['id', 'prop'])],
  ['set_speed', '클립 재생 속도(%) 변경. 100=보통.', obj({ id: str('클립 id'), percent: num('10~1600') }, ['id', 'percent'])],
  ['set_transition', '클립 시작(in)/끝(out)에 전환 효과. type은 list_templates의 transitions, 지우려면 none.', obj({ id: str('클립 id'), type: str('전환 이름 또는 none'), where: str('in|out'), duration: num('초') }, ['id', 'type'])],
  ['set_track', '트랙 숨기기/잠그기.', obj({ track: str('V1~V5, A1~A3'), hidden: { type: 'boolean' }, locked: { type: 'boolean' } }, ['track'])],
  ['create_folder', '보관함 폴더 만들기.', obj({ name: str('폴더 이름') }, ['name'])],
  ['move_source', '보관함 소스를 폴더로 옮기기(folder_id 생략하면 폴더 밖).', obj({ source_id: str('소스 id'), folder_id: str('폴더 id') }, ['source_id'])],
  ['delete_source', '보관함에서 소스 삭제(그 소스를 쓰는 클립도 같이 지워짐, undo로 복구 가능).', obj({ source_id: str('소스 id') }, ['source_id'])],
  ['set_project', '작품 해상도/프레임레이트 변경.', obj({ width: num('가로'), height: num('세로'), fps: num('24|30|60') })],
  ['seek', '재생 헤드를 time(초)로 이동.', obj({ time: num('초') }, ['time'])],
  ['play', '재생 시작.', obj({})], ['pause', '재생 정지.', obj({})],
  ['undo', '직전 편집 되돌리기.', obj({})], ['redo', '되돌린 편집 다시 실행.', obj({})],
  ['screenshot', '미리보기 화면을 이미지로 받는다. time을 주면 그 시간으로 이동해서 캡처. 편집 결과를 눈으로 확인할 때 사용.', obj({ time: num('초'), width: num('이미지 가로 픽셀(기본 960)') })],
].map(([name, description, inputSchema]) => ({ name, description, inputSchema }));

/* ---------- MCP (JSON-RPC over stdio) ---------- */
function send(o) { process.stdout.write(JSON.stringify(o) + '\n'); }
async function handle(m) {
  const { id, method, params } = m;
  if (method === 'initialize') return send({ jsonrpc: '2.0', id, result: { protocolVersion: (params && params.protocolVersion) || '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'velo-mcp', version: '1.0.0' },
    instructions: 'Velo 영상 편집기를 조작합니다. 먼저 get_project로 상태를 읽고, 편집 후 screenshot으로 결과를 확인하세요. 시간 단위는 초, 화면 좌표는 %입니다. 모든 편집은 undo로 되돌릴 수 있습니다.' } });
  if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
  if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  if (method === 'tools/call') {
    const name = params && params.name;
    if (!TOOLS.some(t => t.name === name)) return send({ jsonrpc: '2.0', id, error: { code: -32602, message: '알 수 없는 도구: ' + name } });
    try {
      const r = await callEditor(name, params.arguments || {});
      if (r && r.__image) return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'image', data: r.__image, mimeType: r.mime || 'image/jpeg' }] } });
      return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(r, null, 1) }] } });
    } catch (e) { return send({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: String(e.message || e) }] } }); }
  }
  if (id !== undefined && id !== null) send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
}
let inbuf = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', d => { inbuf += d; let i; while ((i = inbuf.indexOf('\n')) >= 0) { const line = inbuf.slice(0, i).trim(); inbuf = inbuf.slice(i + 1); if (!line) continue; try { handle(JSON.parse(line)); } catch (e) { log('잘못된 입력:', e.message); } } });
process.stdin.on('end', () => process.exit(0));
