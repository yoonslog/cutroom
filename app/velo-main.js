"use strict";
(function(css,body){var st=document.querySelector("head style")||document.head.appendChild(document.createElement("style"));st.textContent=css;Array.prototype.slice.call(document.body.children).forEach(function(e){if(e.tagName!=="SCRIPT")e.remove();});document.body.insertAdjacentHTML("afterbegin",body);})("\n@font-face{font-family:'Pretendard';font-weight:100 600;font-display:swap;src:url('fonts/Pretendard-Medium.woff2') format('woff2')}\n@font-face{font-family:'Pretendard';font-weight:700 849;font-display:swap;src:url('fonts/Pretendard-ExtraBold.woff2') format('woff2')}\n@font-face{font-family:'Pretendard';font-weight:850 1000;font-display:swap;src:url('fonts/Pretendard-Black.woff2') format('woff2')}\n@font-face{font-family:'Pretendard Black';font-weight:100 1000;font-display:swap;src:url('fonts/Pretendard-Black.woff2') format('woff2')}\n/* 레이아웃: 첫 화면(홈: 프로젝트 생성 배너 · 빠른 시작 · 내 작품) → 편집 작업 영역(위 패널 탭 | 프로그램 모니터 / 프로젝트·효과 | 툴 | 타임라인). 눈이 편한 회청색 어두운 테마. */\n:root{\n  color-scheme:dark;\n  --bg:#17191f; --panel:#21242c; --panel2:#2c303b; --line:#3b404d;\n  --text:#f2f4f8; --dim:#aeb5c4;\n  --accent:#2fd5c5; --accent2:#4f7dff; --accent-ink:#04201d;\n  --c-video:#4c87de; --c-still:#8c76d6; --c-text:#dc6aa2; --c-adj:#79819a; --c-audio:#35ad88; --danger:#ff7676;\n  --font:\"IBM Plex Sans KR\",\"Noto Sans KR\",system-ui,sans-serif;\n}\n*{box-sizing:border-box}\nhtml,body{height:100%;margin:0}\nbody{background:var(--bg);color:var(--text);font:13.5px/1.5 var(--font);overflow:hidden}\nbutton,select,input,textarea{font:inherit;color:inherit}\nbutton{background:var(--panel2);border:1px solid var(--line);border-radius:6px;padding:4px 10px;cursor:pointer;white-space:nowrap}\nbutton:hover:not(:disabled){border-color:var(--dim)}\nbutton:disabled{opacity:.4;cursor:default}\nbutton.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:600}\nbutton.on{border-color:var(--accent);color:var(--accent)}\nbutton.mini{padding:1px 7px;font-size:12px;min-width:26px}\nbutton.ghost{background:none;border-color:transparent}\nbutton.danger{color:var(--danger)}\n:focus-visible{outline:2px solid var(--accent);outline-offset:1px}\nselect,input[type=number],input[type=text],textarea{background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:3px 7px}\ninput[type=range]{accent-color:var(--accent);min-width:0;flex:1}\ninput[type=color]{width:32px;height:24px;padding:0;border:1px solid var(--line);border-radius:5px;background:none;flex:0 0 32px}\n.num{font-variant-numeric:tabular-nums}\n.hint{font-size:12.5px;color:var(--dim);margin:0 0 8px}\n[hidden]{display:none!important}\n\n/* ---------- 홈 ---------- */\n#home{position:fixed;inset:0;overflow:auto;padding:28px clamp(16px,3vw,44px) 40px;background:#111318}\n.homeTop{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:18px;flex-wrap:wrap}\n.homeTop .brand{font-size:18px;font-weight:700;margin-right:auto;order:-1;width:100%}\n.homeTop .brand b{color:var(--accent)}\n.homeTop select,.homeTop button{padding:8px 14px;border-radius:9px;background:var(--panel);border-color:var(--panel)}\n#who{font-size:12.5px;color:var(--dim);display:flex;align-items:center;gap:8px}\n#who img{width:26px;height:26px;border-radius:50%}\n.hero{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px}\n#create{width:100%;height:170px;border:0;border-radius:14px;background:linear-gradient(115deg,#25f0d8 0%,#22d0e6 45%,#4f7dff 100%);color:#061016;font-size:clamp(24px,3.4vw,40px);font-weight:700;letter-spacing:.02em;display:flex;align-items:center;justify-content:center;gap:16px}\n#create:hover{filter:brightness(1.05)}\n#create span{font-weight:400;font-size:1.3em;line-height:1}\n.quick{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-top:12px}\n.quick button{background:none;border:0;border-radius:12px;padding:14px 6px;display:flex;flex-direction:column;align-items:center;gap:8px;color:#d7dbe4;white-space:normal;line-height:1.25;font-size:13.5px}\n.quick button:hover,.quick button:focus-visible{background:var(--panel2)}\n.quick svg{width:34px;height:34px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.side{background:var(--panel);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}\n.side .art{height:150px;background:#000;display:grid;place-items:center}\n.side .dots{display:flex;gap:6px;justify-content:center;padding:10px 0 4px}\n.side .dots button{width:7px;height:7px;padding:0;border-radius:99px;background:#4a505d;border:0}\n.side .dots button.on{width:22px;background:var(--accent)}\n.side .txt{padding:6px 18px 18px}\n.side h3{margin:0 0 6px;font-size:17px}\n.side p{margin:0 0 10px;color:var(--dim);font-size:13px}\n.listHead{display:flex;align-items:center;gap:6px;margin:32px 0 12px}\n.listHead h2{font-size:18px;margin:0 auto 0 0}\n.listHead input{width:200px}\n#projGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px}\n#projGrid.list{grid-template-columns:1fr}\n.pcard{background:var(--panel);border:1px solid transparent;border-radius:12px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;position:relative;text-align:left;padding:0}\n.pcard:hover,.pcard:focus-visible{border-color:var(--accent)}\n.pcard .pth{aspect-ratio:16/9;background:#0b0c10 center/cover;display:grid;place-items:center;color:#59606f;font-size:12px}\n.pcard .pinfo{padding:9px 11px 11px;display:flex;flex-direction:column;gap:2px}\n.pcard .pname{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pcard .pmeta{font-size:12px;color:var(--dim);display:flex;gap:6px;align-items:center;flex-wrap:wrap}\n.pcard .tag{font-size:11px;padding:0 7px;border-radius:99px;background:#1d4c48;color:#8ff3e7}\n.pcard .tag.join{background:#2a3566;color:#b9c8ff}\n.pcard .more{position:absolute;top:6px;right:6px;background:#000a;border:0;padding:2px 9px;font-size:16px;line-height:1.2}\n.pcard .avs{display:flex}.pcard .avs img{width:20px;height:20px;border-radius:50%;margin-left:-5px;border:2px solid var(--panel)}\n#projGrid.list .pcard{flex-direction:row;align-items:center}\n#projGrid.list .pth{width:140px;flex:0 0 140px}\n#projGrid.list .more{position:static;margin:0 10px 0 auto;background:var(--panel2)}\n.empty{grid-column:1/-1;display:grid;place-items:center;gap:10px;padding:50px 0;color:var(--dim);text-align:center}\n.empty svg{width:90px;height:80px}\n#menu{position:fixed;z-index:80;background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:5px;display:none;min-width:170px;box-shadow:0 10px 30px #0008}\n#menu button{display:block;width:100%;text-align:left;background:none;border:0;padding:7px 10px;border-radius:6px}\n#menu button:hover{background:var(--panel)}\n\n/* ---------- 편집기 ---------- */\n#app{height:100%;display:grid;grid-template-rows:auto minmax(0,1.08fr) 6px minmax(0,1fr);gap:0}\n.split{background:var(--bg);position:relative;z-index:3}\n.split:hover,.split.on{background:var(--accent)}\n.split.h{cursor:row-resize}.split.v{cursor:col-resize}\n#top{display:flex;align-items:center;gap:6px;padding:6px 12px;background:var(--panel);border-bottom:1px solid var(--line);flex-wrap:wrap}\n#top .sp{flex:1}\n#pname{background:none;border:1px solid transparent;font-weight:600;width:200px;padding:3px 6px}\n#pname:hover,#pname:focus{border-color:var(--line);background:var(--bg)}\n#saveState{font-size:12px;color:var(--dim)}\n#collabBar{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--dim)}\n#collabBar img{width:22px;height:22px;border-radius:50%;border:2px solid var(--accent)}\n.rowA{display:grid;grid-template-columns:minmax(0,1fr) 6px minmax(0,1.25fr);gap:0;min-height:0}\n.rowB{display:grid;grid-template-columns:300px 6px 60px minmax(0,1fr);gap:0;min-height:0}\n#tools{border-left:3px solid var(--bg);border-right:3px solid var(--bg)}\n.frame{background:var(--panel);display:grid;grid-template-rows:auto minmax(0,1fr);min-height:0;min-width:0}\n.tabs{display:flex;border-bottom:1px solid var(--line);overflow-x:auto}\n.tabs button{border:0;border-radius:0;background:none;color:var(--dim);padding:7px 11px;border-bottom:2px solid transparent}\n.tabs button.on{color:var(--text);border-bottom-color:var(--accent)}\n.tabs .title{padding:7px 11px;color:var(--dim)}\n.body{overflow:auto;padding:10px 12px;min-height:0}\n#pgmBody{display:grid;grid-template-rows:minmax(0,1fr) auto;padding:0;overflow:hidden}\n#stage{display:grid;place-items:center;min-height:0;padding:4px;overflow:hidden;background:#0a0b0e}\n#cv{background:#000;box-shadow:0 0 0 1px #56607a,0 8px 28px #000c;touch-action:none}\n#monFrame.max{position:fixed;inset:0;z-index:30}\n#monFrame.max .transport{padding:8px 10px 12px}\n.pcard .pick{position:absolute;top:6px;left:6px;width:24px;height:24px;border-radius:7px;border:2px solid #fff;background:#000a;display:grid;place-items:center;font-size:15px;font-weight:700;color:var(--accent-ink)}\n.pcard.picked{border-color:var(--accent)}.pcard.picked .pick{background:var(--accent);border-color:var(--accent)}\n#projGrid.list .pick{position:static;margin-left:10px;flex:0 0 24px}\n#cv.type{cursor:text}\n.transport{display:flex;align-items:center;justify-content:center;gap:6px;padding:5px 10px 8px;flex-wrap:wrap}\n.tc{font-size:14px;color:var(--accent)}\n.tc span{color:var(--dim)}\n#srcView{display:grid;grid-template-rows:minmax(0,1fr) auto auto;height:100%;gap:6px}\n#srcView video,#srcView .ph{width:100%;height:100%;min-height:60px;object-fit:contain;background:#000;display:grid;place-items:center;color:var(--dim)}\n.row{display:flex;align-items:center;gap:6px;margin-bottom:6px}\n.row>label{flex:0 0 76px;font-size:12.5px;color:var(--dim)}\n.row .val{flex:0 0 50px;text-align:right;font-size:12px;font-variant-numeric:tabular-nums}\n.row textarea{flex:1;min-height:58px;resize:vertical}\n.row select,.row input[type=number],.row input[type=text]{flex:1;min-width:0}\n.sw{width:24px;padding:0;height:22px;font-size:12px;flex:0 0 24px}\n.sec{border-top:1px solid var(--line);margin-top:10px;padding-top:8px}\n.sec>h3,.body>h3{font-size:12.5px;font-weight:600;margin:0 0 7px;display:flex;align-items:center;gap:6px}\n.sec>h3 .sp{flex:1}\n.chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}\n.subtabs{display:flex;gap:4px;margin-bottom:10px}\n.subtabs button{flex:1}\n.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;margin-bottom:8px}\n.gcard{padding:0;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;background:var(--panel2);text-align:left}\n.updbar{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;background:var(--panel2,#222834);border:1px solid var(--accent,#2fd5c5);box-shadow:0 8px 28px rgba(0,0,0,.45);font-size:13px;max-width:90vw;flex-wrap:wrap}\n.updbar .hint{opacity:.7;max-width:380px}\n.tprog{width:160px;height:6px;border-radius:3px;background:#ffffff22;overflow:hidden}.tprog i{display:block;height:100%;width:0;background:var(--accent,#2fd5c5)}\nbody.picking #cv{cursor:crosshair}\n.livepv{position:sticky;top:0;z-index:3;margin:0 0 8px;border-radius:8px;overflow:hidden;border:1px solid var(--line,#39404f);cursor:pointer;background:#0c0e13}.livepv canvas{width:100%;height:130px;object-fit:contain;display:block}\n.gcard canvas{width:100%;aspect-ratio:16/9;display:block;background:#0c0e13}\n.gcard span{padding:4px 8px;font-size:12px;white-space:normal;line-height:1.3}\n.gcard.on{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}\n.stk{display:flex;align-items:center;gap:6px;margin:0 0 6px 0}\n.stk .lbl{flex:0 0 76px;font-size:12.5px;color:var(--dim)}\n#binBar{display:flex;gap:5px;margin-bottom:8px;flex-wrap:wrap}\n#binList{display:flex;flex-direction:column;gap:5px}\n#binList.grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}\n.src{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:7px;align-items:center;padding:4px;border:1px solid var(--line);border-radius:6px;background:var(--panel2);cursor:grab;user-select:none;touch-action:none}\n.src.cur{border-color:var(--accent)}\n.src .th{width:52px;height:30px;border-radius:3px;background:#000 center/cover;display:grid;place-items:center;font-size:11px;color:var(--dim)}\n.src .nm{font-size:12.5px;overflow-wrap:anywhere;line-height:1.2}\n.src .meta{font-size:11px;color:var(--dim)}\n.src.off .nm{color:var(--danger)}\n#binList.grid .src{grid-template-columns:1fr;text-align:center}\n#binList.grid .src .th{width:100%;height:54px}\n#binList.grid .src button{display:none}\n.bfolder{border:1px solid var(--line);border-radius:8px;padding:3px;background:#ffffff08}.bfh{display:flex;gap:6px;align-items:center;padding:5px 6px;cursor:pointer;font-weight:600;border-radius:6px}.bfh:hover{background:#ffffff12}.bfn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bfc{font-size:11px;opacity:.6}.bfi{display:flex;flex-direction:column;gap:5px;padding:4px 2px 2px}.bfi.grid{display:grid;grid-template-columns:1fr 1fr}.bfe{font-size:11.5px;opacity:.55;padding:8px;text-align:center}.bfl{font-size:11px;opacity:.55;padding:4px 2px 0}.bfolder.over{outline:2px dashed var(--accent,#2fd5c5)}\n.fxItem{display:flex;align-items:center;gap:6px;padding:3px 0}\n.fxItem span{flex:1}\n#ghost{position:fixed;pointer-events:none;z-index:70;background:var(--accent);color:var(--accent-ink);padding:2px 8px;border-radius:4px;font-size:12px;display:none}\n#tools{background:var(--panel);display:flex;flex-direction:column;gap:4px;padding:6px 4px}\n#tools button{padding:5px 0;font-size:11.5px;line-height:1.2;white-space:normal}\n#tools button b{display:block;font-size:14px}\n#tlFrame{grid-template-rows:auto minmax(0,1fr)!important}\n#tlBar{display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--line);flex-wrap:wrap;background:#1b1e25}\n#tlTc{font:600 19px/1 var(--font);color:#4c9bff;font-variant-numeric:tabular-nums;letter-spacing:.02em;min-width:128px}\n.ib{width:34px;height:30px;padding:0;display:inline-grid;place-items:center;background:#2b2f39;border:1px solid #3a404d;border-radius:6px;color:#cfd5e1}\n.ib svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.ib.on{background:#3b4a63;color:#9cc8ff;border-color:#4c9bff}\n.tlwrap{display:grid;grid-template-columns:minmax(0,1fr) 92px;min-height:0}\n#meter{background:#14161b;border-left:1px solid var(--line);display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:0}\n#meterCv{width:100%;height:100%;display:block}\n#meterTxt{font:11.5px var(--font);color:#cfd5e1;padding:4px 8px 8px;font-variant-numeric:tabular-nums;border-top:1px solid var(--line)}\n#meterTxt div{display:flex;justify-content:space-between}\n#tlBar .sp{flex:1}\n#tlBar label{font-size:12px;color:var(--dim)}\n#zoom{flex:0 0 110px}\n#tl{display:grid;grid-template-columns:196px minmax(0,1fr);overflow-y:auto;min-height:0;align-content:start;background:#17191f}\n#tlHead>div{font-size:12px;color:var(--dim);display:flex;align-items:center;gap:6px;padding:0 8px 0 6px;border-bottom:1px solid #2a2e38;background:#1e2128}\n.th-tgt,.th-id{width:30px;height:28px;border-radius:5px;border:0;padding:0;font:700 12px var(--font);color:#fff;background:#2f3542;flex:0 0 30px}\n.th-tgt.on,.th-id{background:#2f6fe4}\n.th-id.a{background:#2f6fe4}\n.th-ic{width:24px;height:24px;padding:0;border:0;background:none;color:#9aa3b5;display:grid;place-items:center;flex:0 0 24px;font:700 11.5px var(--font)}\n.th-ic svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.8}\n.th-ic.on{color:#ffd166}.th-ic.ms{border:1px solid #4a5162;border-radius:4px;width:22px;height:20px}\n.th-ic.ms.on{background:#ffd166;color:#111;border-color:#ffd166}\n.th-ic.ms.solo.on{background:#4cd964;border-color:#4cd964}\n.th-name{color:#d6dbe6;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tlHead>div.gap,.track.gap{background:var(--bg)}\n#tlScroll{overflow-x:auto;overflow-y:hidden;border-left:1px solid var(--line)}\n#tlInner{position:relative;min-width:100%}\n#tlInner.tC .clip{cursor:crosshair}\n#tlInner.tA .clip,#tlInner.tA .track{cursor:e-resize}\n.ruler{height:34px;position:relative;overflow:hidden;border-bottom:1px solid var(--line);cursor:ew-resize;user-select:none;background:#1b1e25}\n.mark{position:absolute;top:2px;width:10px;height:13px;margin-left:-5px;background:#4c9bff;clip-path:polygon(0 0,100% 0,100% 65%,50% 100%,0 65%);cursor:pointer;z-index:4}\n.mark.in{background:#ff8a3d}\n.tick{position:absolute;bottom:0;height:12px;border-left:1px solid #5a6172;font-size:11px;color:#aab1c1;font-variant-numeric:tabular-nums}\n.tick span{position:absolute;bottom:13px;left:3px;white-space:nowrap}\n.tick.mi{height:6px;border-color:#3e4453}\n.track{position:relative;border-bottom:1px solid #2a2e38;background:#1a1d24}\n.track.lock{background:repeating-linear-gradient(135deg,#1a1d24 0 8px,#20232b 8px 16px)}\n.track.off{opacity:.4}\n.clip{position:absolute;top:2px;bottom:2px;border-radius:4px;overflow:hidden;font-size:12px;color:#fff;cursor:grab;user-select:none;touch-action:none;border:1px solid #ffffff2a;display:flex;align-items:flex-start}\n.clip .hdr{position:absolute;left:0;right:0;top:0;height:18px;background:#0004;pointer-events:none}\n.clip .strip{position:absolute;left:0;right:0;top:18px;bottom:0;display:flex;overflow:hidden;pointer-events:none}\n.clip .strip i{flex:0 0 auto;height:100%;background:#000 center/cover;border-right:1px solid #0006}\n.clip canvas.wv{position:absolute;left:0;top:18px;pointer-events:none}\n.clip .vline{position:absolute;left:0;right:0;height:9px;margin-top:-4px;cursor:ns-resize;z-index:4}\n.clip .vline:before{content:'';position:absolute;left:0;right:0;top:4px;height:2px;background:#ffd84a;opacity:.85}\n.clip .vline:hover:before,.clip .vline.on:before{opacity:1;height:3px}\n.clip .vtip{position:absolute;right:4px;top:-14px;font-size:10px;color:#ffd84a;display:none;background:#000a;padding:0 3px;border-radius:3px}\n.clip .vline:hover .vtip,.clip .vline.on .vtip{display:block}\n.numv{cursor:text;border-bottom:1px dashed #ffffff55}\n.numv:hover{color:#fff;border-bottom-color:var(--accent,#2fd5c5)}\n.numin{width:64px;font:inherit;text-align:right;padding:0 3px;background:#0d0f13;color:#fff;border:1px solid var(--accent,#2fd5c5);border-radius:4px}\n.th-rz{position:absolute;left:0;right:0;bottom:-3px;height:6px;cursor:ns-resize;z-index:5}\n.th-rz:hover{background:#4f8cff88}\n.clip.video{background:#24597d} .clip.image,.clip.sample{background:var(--c-still)} .clip.text{background:var(--c-text)}\n.clip.shape{background:#c98a2e} .clip.adj{background:var(--c-adj)} .clip.adj.tfx{background:linear-gradient(90deg,#f2c14e,#e8743b)} .clip.audio{background:#1f4a66}\n.clip.audio.music{background:#3f5f20}\n.clip.sel{border-color:#fff;box-shadow:0 0 0 1px #4c9bff, inset 0 0 0 1px #fff}\n.clip .lb{padding:1px 7px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;text-shadow:0 1px 2px #0008;position:relative}\n.clip .thumb{flex:0 0 auto;height:100%;aspect-ratio:16/9;background:#0006 center/cover;pointer-events:none}\n.clip .hl,.clip .hr{position:absolute;top:0;bottom:0;width:7px;cursor:ew-resize;background:#fff3;z-index:2}\n.clip .hl{left:0}.clip .hr{right:0}\n.clip .hl:hover,.clip .hr:hover{background:#fff9}\n.clip .tri,.clip .tro{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,#fff5 0 4px,#fff2 4px 8px);pointer-events:none}\n.clip .tri{left:0}.clip .tro{right:0}\n.clip .wave{position:absolute;left:0;right:0;top:50%;height:40%;transform:translateY(-50%);background:repeating-linear-gradient(90deg,#ffffff40 0 2px,transparent 2px 5px);pointer-events:none;mask:linear-gradient(#000,#000)}\n.clip .anb,.clip .ane{position:absolute;bottom:0;height:7px;background:#ffd84a;z-index:3;cursor:ew-resize;border-radius:2px;opacity:.9}\n.clip .anb{left:0}.clip .ane{right:0}\n.clip .anb:hover,.clip .ane:hover{opacity:1;height:9px}\n.clip .kf{position:absolute;bottom:9px;width:11px;height:11px;background:#fff;transform:translateX(-50%) rotate(45deg);border:1px solid #0008;z-index:3;cursor:pointer}\n.clip .kf.ease{border-radius:50%;transform:translateX(-50%);background:#ffd25a}\n.clip .kf.hold{transform:translateX(-50%);background:#ff7a7a;border-radius:1px}\n.clip .kf:hover{background:#2fd5c5}.clip .kf.drag{cursor:ew-resize}\n.clip .kf.sel{outline:2px solid var(--accent,#2fd5c5);outline-offset:1px}\n.kfa .props{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}\n.kfa .props button.on{background:var(--accent,#2fd5c5);color:#062}\n.kfa .klist{display:flex;flex-direction:column;gap:3px;margin:6px 0 10px}\n.kfa .krow{display:grid;grid-template-columns:62px 58px 1fr;gap:6px;align-items:center;padding:4px 6px;border-radius:6px;background:#ffffff08;cursor:pointer;font-size:12px}\n.kfa .krow.on{background:#2fd5c522;outline:1px solid var(--accent,#2fd5c5)}\n.kfa .krow select{font-size:12px}\n.kfa .curve{display:grid;grid-template-columns:1fr;gap:6px}\n.kfa canvas{width:100%;border-radius:8px;background:#11151d;display:block;touch-action:none}\n.kfa .presets{display:flex;gap:5px;flex-wrap:wrap}\n.kfa .presets button{font-size:12px;padding:4px 8px}\n.kfa .presets button.on{outline:1px solid var(--accent,#2fd5c5)}\n#box{position:relative}#box>.x{position:absolute;top:10px;right:10px;padding:0 9px}\n.code{font:700 34px/1.2 var(--font);letter-spacing:.18em;color:var(--accent);text-align:center;margin:8px 0 12px;font-variant-numeric:tabular-nums}\n.pchip{border:1px solid;border-radius:99px;padding:0 8px;font-size:12px}\n.grid9{display:grid;grid-template-columns:repeat(3,30px);gap:4px}\n.grid9 button{width:30px;height:26px;padding:0;font-size:11px}\n.richbar{display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin:0 0 6px 82px}\n.richbar button{padding:1px 8px;min-width:28px}\n#cvEdit{position:fixed;z-index:85;background:#000a;border:2px dashed var(--accent);border-radius:6px;resize:none;overflow:hidden;padding:2px 6px;outline:none;caret-color:var(--accent)}\n#cvBar{position:fixed;z-index:86;background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:4px;display:flex;gap:4px;align-items:center;box-shadow:0 6px 20px #0008}\n#cvBar button{padding:1px 8px;min-width:28px}\n#menu{max-height:80vh;overflow:auto}\n#menu button{display:flex;justify-content:space-between;gap:24px;align-items:center}\n#menu button:disabled{opacity:.4}\n#menu .mk{color:var(--dim);font-size:12px}\n#menu .msep{height:1px;background:var(--line);margin:4px 2px}\n#menu .mhead{font-size:11.5px;color:var(--dim);padding:5px 10px 2px}\n.krow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--line)}\n.krow .kc{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;align-items:center}\n.krow kbd{cursor:pointer}.krow kbd:hover{border-color:var(--danger)}\n.krow .none{font-size:12px;color:var(--dim)}\n.krow button.cap{border-color:var(--accent);color:var(--accent)}\n#keyList{max-height:55vh;overflow:auto;margin:8px 0}\n.preset{display:flex;flex-direction:column;gap:4px}\n.preset .pa{display:flex;gap:4px}.preset .pa button{flex:1;padding:1px 4px;font-size:12px}\n.marq{position:absolute;border:1.5px solid var(--accent);background:rgba(47,213,197,.14);z-index:6;pointer-events:none;border-radius:2px}\n.tlguide{position:absolute;top:0;bottom:0;width:0;border-left:1.5px solid #ff3dbb;z-index:6;pointer-events:none}\n.rcur{position:fixed;z-index:84;pointer-events:none;display:flex;align-items:flex-start;gap:2px;transition:left .08s linear,top .08s linear}\n.rcur svg{width:18px;height:18px;filter:drop-shadow(0 1px 1px #0008)}\n.rcur span{font-size:11.5px;font-weight:600;color:#fff;padding:1px 6px;border-radius:6px;margin-top:12px;white-space:nowrap}\n#ph{position:absolute;top:0;bottom:0;width:0;border-left:2px solid #4c9bff;pointer-events:none;z-index:5}\n#ph::after{content:\"\";position:absolute;left:-9px;top:4px;width:16px;height:26px;border-radius:4px;background:#4c9bff;box-shadow:0 1px 3px #0008}\n#ph .phh{position:absolute;left:-9px;top:4px;width:16px;height:26px;cursor:ew-resize;pointer-events:auto}\n#ph::before{display:none;content:\"\";position:absolute;left:-7px;top:0;border:6px solid transparent;border-top:8px solid var(--accent)}\n\n#modal{position:fixed;inset:0;background:#000a;display:none;place-items:center;z-index:90;padding:16px}\n#modal.show{display:grid}\n#box{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:20px;width:min(500px,100%);max-height:100%;overflow:auto}\n#box h3{margin:0 0 12px;font-size:16px}\n#box video{width:100%;border-radius:5px;background:#000;margin-bottom:10px;max-height:240px}\n#box .acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n#box ol{padding-left:20px;margin:0 0 8px;color:var(--dim);font-size:13px}\n#box ol li{margin-bottom:4px}\n.keys{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:12.5px;margin:0}\n.keys dt,.keys dd{margin:0}.keys dd{color:var(--dim)}\nkbd{font:11.5px var(--font);border:1px solid var(--line);border-bottom-width:2px;border-radius:4px;padding:0 5px;background:var(--panel2)}\n.bar{height:8px;background:var(--bg);border-radius:99px;overflow:hidden;margin:10px 0}\n.bar i{display:block;height:100%;width:0;background:var(--accent);transition:width .2s}\n#stage{position:relative}\n#vload{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:none;align-items:center;gap:8px;padding:7px 12px;border-radius:99px;background:#000a;color:#fff;font-size:12px;pointer-events:none;z-index:5}\n#vload.on{display:flex}\n#vload b{width:12px;height:12px;border:2px solid #fff4;border-top-color:#fff;border-radius:50%;animation:vspin .7s linear infinite}\n#vload .vbar{width:70px;height:4px;background:#fff3;border-radius:9px;overflow:hidden}\n#vload .vbar i{display:block;height:100%;width:40%;background:var(--accent);animation:vslide 1s ease-in-out infinite}\n@keyframes vspin{to{transform:rotate(360deg)}}@keyframes vslide{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}\n#toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:var(--panel2);border:1px solid var(--line);padding:9px 15px;border-radius:9px;display:none;z-index:95;max-width:90%}\n#pool{position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;overflow:hidden}\n#pool video{width:2px;height:2px}\n\n@media (max-width:980px){.hero{grid-template-columns:1fr}.quick{grid-template-columns:repeat(3,1fr)}}\n@media (max-width:860px){\n  body{overflow:auto}#app{height:auto}\n  .split{display:none}.rowA{grid-template-columns:1fr!important}.rowA .frame{height:320px}\n  .rowB{grid-template-columns:1fr 60px!important}#app{grid-template-rows:auto auto 0 auto!important}.rowB #projFrame{grid-column:1/-1;height:230px}.rowB #tlFrame{grid-column:1;grid-row:2;height:330px}\n  .rowB #tools{grid-row:2;grid-column:2}\n}\n#studioWrap{position:fixed;inset:0;z-index:300;background:#14161b;display:flex;flex-direction:column}\n#studioWrap .sbar{height:34px;flex:0 0 34px;display:flex;align-items:center;gap:10px;padding:0 10px;background:#0c0e12;border-bottom:1px solid var(--line);font-size:13px}\n#studioWrap .sbar b{color:var(--accent)}\n#studioWrap iframe{flex:1;border:0;width:100%;min-height:0;background:#14161b}\n#netInfo{color:var(--accent);font-size:12px;white-space:nowrap}\n#chatBox{position:fixed;right:16px;bottom:16px;width:320px;height:min(440px,70vh);z-index:60;background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 36px #000a;display:flex;flex-direction:column}\n#chatBox[hidden]{display:none}\n.chd{display:flex;justify-content:space-between;align-items:center;padding:8px 8px 8px 14px;border-bottom:1px solid var(--line)}\n#chatList{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:9px}\n.cmsg{max-width:86%;align-self:flex-start}.cmsg.me{align-self:flex-end}\n.cmsg .cw{display:flex;gap:7px;font-size:11.5px;color:var(--dim);margin-bottom:2px}.cmsg.me .cw{justify-content:flex-end}\n.cmsg .ct{background:var(--panel2);border-radius:9px;padding:6px 10px;white-space:pre-wrap;overflow-wrap:anywhere}.cmsg.me .ct{background:#1d4f4b}\n.cin{display:flex;gap:6px;padding:9px;border-top:1px solid var(--line)}.cin input{flex:1;min-width:0}\n.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:12px}\n.vitem{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px;min-width:0}.vitem.on{border-color:var(--accent)}\n.vth{height:104px;border-radius:6px;background:#000 center/contain no-repeat;display:grid;place-items:center;color:var(--dim);position:relative}\n.vth input{position:absolute;top:6px;left:6px;width:18px;height:18px;accent-color:var(--accent)}\n.vitem .nm{margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vitem .meta{font-size:12px;color:var(--dim)}\n.vst{font-size:12px;color:var(--accent)}.vst.no{color:#ffb45e}\n.vact{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}\n","\n\n<!-- ================= 홈 ================= -->\n<section id=\"home\">\n  <div class=\"homeTop\">\n    <div class=\"brand\"><img src=\"favicon.png\" alt=\"\" style=\"height:22px;vertical-align:middle;margin-right:4px\"><b>Ve</b>lo</div>\n    <select id=\"aspect\" aria-label=\"새 프로젝트 화면 비율\">\n      <option value=\"1920x1080\">▭ 16:9</option>\n      <option value=\"3840x2160\">▭ 16:9 4K</option>\n      <option value=\"1080x1920\">▯ 9:16 쇼츠</option>\n      <option value=\"1080x1080\">□ 1:1</option>\n      <option value=\"1440x1080\">▭ 4:3</option>\n      <option value=\"2560x1080\">▭ 21:9</option>\n    </select>\n    <span style=\"flex:1\"></span>\n    <span id=\"who\"></span>\n    <button id=\"bLogin\" hidden>👤 로그인</button>\n    <button id=\"bJoin\" hidden>🖧 서버 참여</button>\n    <button id=\"openStudio\" title=\"썸네일 · 이미지 편집 · 이미지 애니메이션\">🖼 이미지 편집기</button>\n    <button id=\"openFile\">📁 프로젝트 열기</button>\n    <input id=\"projFile\" type=\"file\" accept=\".json,application/json\" hidden>\n  </div>\n  <div class=\"hero\">\n    <div>\n      <button id=\"create\"><span>＋</span>프로젝트 생성</button>\n      <div class=\"quick\" id=\"quick\"></div>\n    </div>\n    <aside class=\"side\">\n      <div class=\"art\"><canvas id=\"sideArt\" width=\"320\" height=\"150\" style=\"width:100%;height:150px\"></canvas></div>\n      <div class=\"dots\" id=\"sideDots\"></div>\n      <div class=\"txt\" id=\"sideTxt\"></div>\n    </aside>\n  </div>\n  <div class=\"listHead\">\n    <h2>내 작품</h2>\n    <input id=\"q\" type=\"text\" placeholder=\"작품 검색\" aria-label=\"작품 검색\" hidden>\n    <span id=\"selBar\" hidden style=\"display:none;align-items:center;gap:6px\"><b id=\"selCnt\" class=\"num\"></b><button id=\"selAll\">모두 선택</button><button id=\"selDel\" class=\"danger\">선택한 작품 삭제</button><button id=\"selOff\">취소</button></span>\n    <button id=\"bVault\" title=\"가져온 영상이 모이는 곳. 작품에서 지워도 남습니다\">🎞 영상 저장고</button>\n    <button class=\"ghost\" id=\"bSel\" title=\"작품을 여러 개 골라 한 번에 지우기 (Ctrl+클릭으로도 고를 수 있습니다)\">☑ 선택</button>\n    <button class=\"ghost\" id=\"bSearch\" title=\"검색\">🔍</button>\n    <button class=\"ghost\" id=\"bRefresh\" title=\"새로고침\">⟳</button>\n    <button class=\"ghost\" id=\"bView\" title=\"목록/카드 보기\">☰</button>\n  </div>\n  <div id=\"projGrid\"></div>\n</section>\n<div id=\"chatBox\" hidden><div class=\"chd\"><b>💬 채팅</b><button id=\"chatX\" class=\"mini ghost\" aria-label=\"채팅 닫기\">✕</button></div><div id=\"chatList\"></div><div class=\"cin\"><input id=\"chatIn\" type=\"text\" maxlength=\"1000\" placeholder=\"메시지를 입력하고 Enter\" aria-label=\"채팅 메시지\"><button id=\"chatGo\" class=\"primary\">보내기</button></div></div>\n\n<!-- ================= 편집기 ================= -->\n<div id=\"app\" hidden>\n<header id=\"top\">\n  <button id=\"bHome\" title=\"첫 화면으로\">← 홈</button>\n  <input id=\"pname\" type=\"text\" aria-label=\"프로젝트 이름\">\n  <span id=\"saveState\"></span>\n  <span id=\"collabBar\"></span>\n  <span id=\"netInfo\" class=\"num\"></span>\n  <button id=\"bChat\" hidden>💬 채팅</button>\n  <button id=\"undo\" title=\"Ctrl+Z\">↶</button>\n  <button id=\"redo\" title=\"Ctrl+Shift+Z\">↷</button>\n  <span class=\"sp\"></span>\n  <button id=\"bImport\" title=\"Ctrl+I\">가져오기</button>\n  <button id=\"bStudio\" title=\"Velo Studio: 썸네일 · 이미지 · 이미지 애니메이션을 만들어 타임라인에 넣습니다\">🖼 이미지 편집기</button>\n  <button id=\"bCollab\">공동 작업</button>\n  <button id=\"bCap\" title=\"말소리를 인식해 자막을 자동으로 만듭니다\">🎙 자동 자막</button>\n  <button id=\"bAI\" title=\"Claude 같은 AI가 이 편집기를 조작하도록 연결 (MCP)\">🤖 AI 연결</button>\n  <button id=\"bLayout\" title=\"패널 위치와 크기\">🧩 화면 배치</button>\n  <button id=\"bKeys\">⌨ 단축키</button>\n  <select id=\"res\" aria-label=\"시퀀스 크기\">\n    <option value=\"1280x720\">16:9 · 720p</option>\n    <option value=\"1920x1080\">16:9 · 1080p</option>\n    <option value=\"2560x1440\">16:9 · 1440p (2K)</option>\n    <option value=\"3840x2160\">16:9 · 4K</option>\n    <option value=\"1080x1920\">9:16 · 쇼츠</option>\n    <option value=\"2160x3840\">9:16 · 쇼츠 4K</option>\n    <option value=\"1080x1080\">1:1</option>\n    <option value=\"1440x1080\">4:3</option>\n    <option value=\"2560x1080\">21:9</option>\n  </select>\n  <button id=\"export\" class=\"primary\" title=\"Ctrl+M\">내보내기</button>\n  <input id=\"file\" type=\"file\" accept=\"video/*,audio/*,image/*\" multiple hidden>\n</header>\n<section class=\"rowA\">\n  <div class=\"frame\" id=\"panelFrame\">\n    <div class=\"tabs\" id=\"topTabs\"></div>\n    <div class=\"body\" id=\"topBody\"></div>\n  </div>\n  <div class=\"split v\" id=\"splitA\" title=\"끌어서 크기 조절 · 두 번 누르면 원래대로\"></div>\n  <div class=\"frame\" id=\"monFrame\">\n    <div class=\"tabs\"><span class=\"title\">프로그램 모니터</span></div>\n    <div class=\"body\" id=\"pgmBody\">\n      <div id=\"stage\"><canvas id=\"cv\" width=\"1280\" height=\"720\"></canvas><div id=\"vload\"><b></b><span>영상 불러오는 중…</span><div class=\"vbar\"><i></i></div></div></div>\n      <div class=\"transport\">\n        <span class=\"tc num\" id=\"tc\">00:00:00</span>\n        <button id=\"toStart\" title=\"Home\">⏮</button>\n        <button id=\"stepB\" title=\"←\">◀</button>\n        <button id=\"play\" class=\"primary\" title=\"Space\">▶ 재생</button>\n        <button id=\"stepF\" title=\"→\">▶</button>\n        <button id=\"toEnd\" title=\"End\">⏭</button>\n        <button id=\"bGrabThumb\" title=\"지금 장면으로 썸네일 만들기\">📸 썸네일</button>\n        <button id=\"bMonMax\" title=\"미리보기 화면을 창 가득 크게 보기 ( ` 키 · Esc로 돌아가기)\">⛶ 크게 보기</button>\n        <span class=\"tc num\"><span id=\"tcTotal\">00:00:00</span></span>\n      </div>\n    </div>\n  </div>\n</section>\n<div class=\"split h\" id=\"splitH\" title=\"끌어서 크기 조절 · 두 번 누르면 원래대로\"></div>\n<section class=\"rowB\">\n  <div class=\"frame\" id=\"projFrame\">\n    <div class=\"tabs\" id=\"botTabs\"></div>\n    <div class=\"body\" id=\"botBody\"></div>\n  </div>\n  <div class=\"split v\" id=\"splitB\" title=\"끌어서 크기 조절 · 두 번 누르면 원래대로\"></div>\n  <div id=\"tools\"></div>\n  <div class=\"frame\" id=\"tlFrame\">\n    <div id=\"tlBar\">\n      <span id=\"tlTc\" title=\"재생 헤드 위치 (시:분:초:프레임)\">00:00:00:00</span>\n      <button class=\"ib\" id=\"bSnap\" title=\"스냅 (S)\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 3v8a6 6 0 0 0 12 0V3h-4v8a2 2 0 0 1-4 0V3z\"/><path d=\"M6 7h4M14 7h4\"/></svg></button>\n      <button class=\"ib\" id=\"bLink\" title=\"연결 / 연결 해제 (Ctrl+L)\"><svg viewBox=\"0 0 24 24\"><path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/></svg></button>\n      <button class=\"ib\" id=\"bCut\" title=\"재생 헤드에서 자르기 (E · Ctrl+K)\"><svg viewBox=\"0 0 24 24\"><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M8.5 8 20 19M8.5 16 20 5\"/></svg></button>\n      <button class=\"ib\" id=\"bRipDel\" title=\"잔물결 삭제 (Shift+Delete)\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13\"/><path d=\"M10 12l4 4M14 12l-4 4\"/></svg></button>\n      <button class=\"ib\" id=\"bDel\" title=\"삭제 (Delete)\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13\"/></svg></button>\n      <button class=\"ib\" id=\"bMark\" title=\"마커 추가 (M)\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 3h12v13l-6 5-6-5z\"/></svg></button>\n      <button class=\"ib\" id=\"bAddText\" title=\"자막 추가 (Ctrl+T)\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 6V4h14v2M12 4v16M9 20h6\"/></svg></button>\n      <span class=\"sp\"></span>\n      <button class=\"ib\" id=\"bZoomOut\" title=\"축소 (-)\"><svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M8 11h6M16 16l4.5 4.5\"/></svg></button>\n      <input id=\"zoom\" type=\"range\" min=\"0\" max=\"1000\" step=\"1\" value=\"600\" aria-label=\"타임라인 확대\">\n      <button class=\"ib\" id=\"bZoomIn\" title=\"확대 (+)\"><svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M8 11h6M11 8v6M16 16l4.5 4.5\"/></svg></button>\n      <button class=\"ib\" id=\"fit\" title=\"전체 보기 (\\)\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/></svg></button>\n    </div>\n    <div class=\"tlwrap\">\n      <div id=\"tl\">\n        <div id=\"tlHead\"></div>\n        <div id=\"tlScroll\"><div id=\"tlInner\"></div></div>\n      </div>\n      <div id=\"meter\"><canvas id=\"meterCv\"></canvas><div id=\"meterTxt\" title=\"K-가중 없이 계산한 근사 음량입니다\"><div><span>M</span><span id=\"mM\">-∞</span></div><div><span>S</span><span id=\"mS\">-∞</span></div></div></div>\n    </div>\n  </div>\n</section>\n</div>\n\n<div id=\"menu\" role=\"menu\"></div>\n<div id=\"modal\"><div id=\"box\"></div></div>\n<div id=\"toast\" role=\"status\"></div>\n<div id=\"ghost\"></div>\n<div id=\"pool\" aria-hidden=\"true\"></div>\n\n");
"use strict";
const $=id=>document.getElementById(id);
const h=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const clone=o=>JSON.parse(JSON.stringify(o));
const rid=p=>p+Date.now().toString(36).slice(-5)+Math.random().toString(36).slice(2,8);
const cv=$('cv'),ctx=cv.getContext('2d');
let Q=1,expQ=false,qScale=1;
function wantQ(){if(expQ||exporting)return 1;const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1,need=(r.width||cv.clientWidth||W)*dpr/W;return clamp(Math.ceil(need*qScale*4)/4,.5,2.5);}
const oc=document.createElement('canvas'),octx=oc.getContext('2d');
const oc2=document.createElement('canvas'),o2ctx=oc2.getContext('2d');
const VT=['V1','V2','V3','V4','V5'],AT=['A1','A2','A3'];
const IS_APP=!!window.NL_PORT||!!window.Neutralino;
const CAN_P2P=IS_APP||!!window.CUTROOM_WEB;
const VELO_VERSION='1.13.0';
const SESSION=rid('s');
let W=1280,H=720;

/* ================= 상태 ================= */
let S={};
let P={w:1280,h:720,fps:60,clips:[],off:{}};
let cur=null;          // 열린 작품 {id,name,collab,owner,members,...}
let selIds=new Set(),selId=null,tool='V';
let t=0,playing=false,rate=1,exporting=false,total=0,pps=60,busy=0;
let topTab='src',botTab='proj',srcId=null,binGrid=false,gfxTab='edit',kfView=false;
const uid=()=>rid('c');
const byId=id=>P.clips.find(c=>c.id===id)||null;
const isGen=c=>c.kind==='text'||c.kind==='shape'||c.kind==='adj'||c.kind==='image'||c.kind==='sample';
const isGfx=c=>c&&(c.kind==='text'||c.kind==='shape');
const isVis=c=>c.kind!=='audio';
const isMedia=c=>c.kind==='video'||c.kind==='audio';
const hasAudio=c=>c.kind==='audio'||(c.kind==='video'&&!c.link);
const dur=c=>(c.out-c.in)/c.speed;
const end=c=>c.start+dur(c);
const srcMax=c=>isGen(c)?3600:(S[c.src]?S[c.src].duration:c.out);
const partners=c=>c&&c.link?P.clips.filter(o=>o!==c&&o.link===c.link):[];
const ANIM=['x','y','scale','rot','op','vol'];
const ADJ={id:'adj',name:'조정 레이어',type:'adj',duration:3600};

const baseV=()=>({x:50,y:50,scale:100,rot:0,op:100,tin:null,tout:null,fit:'contain',
  lum:{exp:0,ct:0,sat:100,temp:0,tint:0,vig:0,look:'none'},fx:{blur:0,gray:false,flip:false,cl:0,cr:0,ct:0,cb:0}});
const baseA=()=>({vol:100,mute:false,atype:'none',duck:false,duckTo:30,dn:false,afi:0,afo:0});
function mkClip(sid,tr,start,o){
  const s=S[sid],c={id:uid(),src:sid,tr,start,in:0,out:0,speed:1};
  if(s.type==='audio'){c.kind='audio';c.out=s.duration;Object.assign(c,baseA());}
  else if(s.type==='video'){c.kind='video';c.out=s.duration;Object.assign(c,baseV(),baseA());}
  else{c.kind=s.type;c.out=s.type==='image'?4:5;Object.assign(c,baseV());}
  return Object.assign(c,o||{});
}
/* 영상은 프리미어처럼 비디오(V)와 오디오(A) 두 클립으로 나뉘어 연결된 채 들어간다 */
function mkPair(sid,tr,start,o){
  const s=S[sid],v=mkClip(sid,tr,start,o);
  if(s.type!=='video')return [v];
  const L=rid('L');v.link=L;v.mute=true;
  const atr=freeTrack(AT,v.start,end(v))||'A1';
  const a=Object.assign({id:uid(),kind:'audio',src:sid,tr:atr,start:v.start,in:v.in,out:v.out,speed:v.speed,link:L},baseA());
  return [v,a];
}
const TXT_DEF={text:'자막을 입력하세요',font:'Noto Sans KR',bold:true,size:64,track:0,lead:1.25,align:'center',fill:'#ffffff',
  strokes:[{c:'#000000',w:6}],bg:false,bgc:'#000000',bgo:60,bgr:16,sh:false,shc:'#000000',sho:60,shb:8,shd:6,sha:45,
  grad:false,g1:'#ffe14a',g2:'#ff5fa2',gang:0,gstops:null,gtype:'linear',cnt:null,ain:'none',ainD:.4,aout:'none',aoutD:.3,loop:'none',loopD:1.2,loopS:100,anchor:'mc',styles:null,kara:false,karaC:'#ffe14a',k0:null,k1:null,band:false,bandC:'#9cc7f7',bandH:24,bandA:0,skew:0};
const TXT_STYLE=['gstops','gtype','anchor','font','bold','size','track','lead','align','fill','grad','g1','g2','gang','strokes','bg','bgc','bgo','bgr','sh','shc','sho','shb','shd','sha','ain','ainD','aout','aoutD','loop','loopD','loopS','kara','karaC','band','bandC','bandH','bandA','skew'];
function mkText(tr,start,o){
  return normText(Object.assign({id:uid(),kind:'text',src:null,tr,start,in:0,out:4,speed:1},baseV(),{y:85},clone(TXT_DEF),clone(o||{})));
}
function normText(c){
  if(c.text==null)c.text='';
  if(c.grad&&!c.gstops)c.gstops=[{c:c.g1||'#ffe14a',p:0},{c:c.g2||'#ff5fa2',p:100}];
  if(!c.strokes){c.strokes=c.sw>0?[{c:c.stroke||'#000000',w:c.sw}]:[];}
  if(c.ain==null){c.ain={rise:'up',none:'none'}[c.anim]||c.anim||'fade';c.aout=c.anim==='none'||c.anim==='type'?'none':'fade';}
  for(const k in TXT_DEF)if(c[k]===undefined)c[k]=clone(TXT_DEF[k]);
  return c;
}
function demoProject(){
  S={s1:{id:'s1',name:'예시 클립 A',type:'sample',duration:20,c1:'#1f4fa8',c2:'#18b3a4'},s2:{id:'s2',name:'예시 클립 B',type:'sample',duration:20,c1:'#a8324f',c2:'#f09a3e'},adj:ADJ};
  const p={w:1920,h:1080,fps:60,clips:[],off:{}};P=p;
  p.clips.push(mkClip('s1','V1',0,{out:4,tin:{type:'dip',dur:.5}}),mkClip('s2','V1',4,{out:4,tin:{type:'iris',dur:.7},tout:{type:'dip',dur:.6}}),
    mkText('V2',.4,Object.assign(clone(TPL('인트로 제목')),{text:'Velo 예시 프로젝트',out:3.2})),
    mkText('V2',4.3,Object.assign(clone(TPL('노래방 가사')),{text:'노래방 자막도 됩니다',out:3.4})));
  return p;
}

/* ================= 키프레임 ================= */
function val(c,p,u){
  const v=c[p];if(typeof v!=='object'||!v)return v;const k=v.k;if(!k.length)return 0;
  if(u<=k[0][0])return k[0][1];const n=k.length-1;if(u>=k[n][0])return k[n][1];
  for(let i=0;i<n;i++)if(u<=k[i+1][0]){const a=k[i],b=k[i+1];if(u>=b[0])return b[1];return a[1]+(b[1]-a[1])*kEase(a[2],(u-a[0])/((b[0]-a[0])||1));}
  return k[n][1];
}
/* 키프레임 보간(가속) — k[i][2]: 없음=선형, 'hold'=정지, [x1,y1,x2,y2]=베지어 */
const KEASE={in:[.42,0,1,1],out:[0,0,.58,1],io:[.42,0,.58,1],back:[.34,1.56,.64,1],snap:[.7,0,.84,0],fast:[.16,1,.3,1]};
const KEASE_NAME={lin:'선형',in:'천천히 시작 · 가속 (Ease In)',out:'천천히 끝 · 감속 (Ease Out)',io:'부드럽게 · 가속+감속 (Easy Ease)',fast:'빠르게 튀어나감',snap:'몰아서 한 번에',back:'살짝 넘쳤다 돌아옴',hold:'정지 (Hold)',custom:'베지어 (사용자 곡선)'};
function bezAt(x1,y1,x2,y2,x){
  if(x<=0)return 0;if(x>=1)return 1;
  const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=s=>((ax*s+bx)*s+cx)*s,dX=s=>(3*ax*s+2*bx)*s+cx;let s=x;
  for(let i=0;i<8;i++){const e=X(s)-x;if(Math.abs(e)<1e-5)break;const d=dX(s);if(Math.abs(d)<1e-6)break;s-=e/d;}
  if(s<0||s>1||Math.abs(X(s)-x)>1e-3){let a=0,b=1;s=x;for(let i=0;i<30;i++){const v=X(s);if(Math.abs(v-x)<1e-5)break;if(v<x)a=s;else b=s;s=(a+b)/2;}}
  return((ay*s+by)*s+cy)*s;
}
function kEase(e,x){if(!e)return x;if(e==='hold')return 0;const b=Array.isArray(e)?e:KEASE[e];return b?bezAt(b[0],b[1],b[2],b[3],x):x;}
function kEaseKind(e){if(!e)return'lin';if(e==='hold')return'hold';if(typeof e==='string')return KEASE[e]?e:'lin';
  for(const k in KEASE)if(KEASE[k].every((v,i)=>Math.abs(v-e[i])<.005))return k;return'custom';}
function kEaseBez(e){if(!e||e==='hold')return[0,0,1,1];return Array.isArray(e)?e.slice():(KEASE[e]||[0,0,1,1]).slice();}
const PNAME={x:'위치 X',y:'위치 Y',scale:'비율',rot:'회전',op:'불투명도',vol:'볼륨'};
/* 같은 시점(u)의 키프레임 모두에 보간 적용 */
function setEaseAt(c,u,e,only){
  let n=0;for(const p of ANIM){if(only&&p!==only)continue;if(!isAnim(c,p))continue;const k=c[p].k;
    for(let i=0;i<k.length;i++)if(Math.abs(k[i][0]-u)<.021){if(e==null||e==='lin')k[i].length=2;else k[i][2]=Array.isArray(e)?e.map(v=>+(+v).toFixed(3)):e;n++;}}
  return n;
}
let kfSel=null; // {id,p,i}
const isAnim=(c,p)=>typeof c[p]==='object'&&!!c[p]&&Array.isArray(c[p].k);
const uOf=c=>+clamp(t-c.start,0,dur(c)).toFixed(3);
function setVal(c,p,v){
  if(isAnim(c,p)){const u=uOf(c),k=c[p].k,i=k.findIndex(q=>Math.abs(q[0]-u)<.02);
    if(i>=0)k[i][1]=v;else{k.push([u,v]);k.sort((a,b)=>a[0]-b[0]);}}
  else c[p]=v;
}

/* ================= 실행 취소 ================= */
const hist=[],fut=[];let lastTouch='',lastTouchAt=0;
function pushHistory(){hist.push(JSON.stringify(P));if(hist.length>120)hist.shift();fut.length=0;updBtns();}
function touch(key){const n=performance.now();if(key!==lastTouch||n-lastTouchAt>1200)pushHistory();lastTouch=key;lastTouchAt=n;}
function undo(){if(!hist.length)return;fut.push(JSON.stringify(P));P=JSON.parse(hist.pop());afterRestore();}
function redo(){if(!fut.length)return;hist.push(JSON.stringify(P));P=JSON.parse(fut.pop());afterRestore();}
function afterRestore(){lastTouch='';selIds=new Set([...selIds].filter(byId));if(!byId(selId))selId=[...selIds].pop()||null;refresh(true);}
function updBtns(){
  $('undo').disabled=!hist.length;$('redo').disabled=!fut.length;$('bDel').disabled=$('bRipDel').disabled=!selIds.size;
  const cs=selected(),lk=cs.some(c=>c.link);$('bLink').classList.toggle('on',lk);$('bLink').title=lk?'연결 해제 (Ctrl+L)':'연결 (Ctrl+L)';
  $('bLink').disabled=!(lk||cs.length>=2);
}

/* ================= 클립 편집 ================= */
/* 트랙 수는 프로젝트마다 늘릴 수 있다(기본 영상 5·소리 3). 클립이 올라가 있는 트랙은 항상 포함한다. */
function syncTracks(){
  let nv=clamp(P.nv||5,1,20),na=clamp(P.na||3,1,12);
  for(const c of P.clips){const n=+String(c.tr).slice(1)||0;if(c.tr[0]==='V')nv=Math.max(nv,n);else if(c.tr[0]==='A')na=Math.max(na,n);}
  if(VT.length!==nv){VT.length=0;for(let i=1;i<=nv;i++)VT.push('V'+i);}
  if(AT.length!==na){AT.length=0;for(let i=1;i<=na;i++)AT.push('A'+i);}
}
function addTrack(fam){const n=fam==='V'?VT.length:AT.length,max=fam==='V'?20:12;if(n>=max){toast(`트랙은 ${max}개까지 만들 수 있습니다.`);return;}
  pushHistory();if(fam==='V')P.nv=n+1;else P.na=n+1;refresh(true);toast(`${fam==='V'?'비디오':'오디오'} 트랙 ${n+1}을(를) 추가했습니다.`);}
function removeTrack(fam){const L=fam==='V'?VT:AT,tr=L[L.length-1];if(L.length<=1)return;
  if(P.clips.some(c=>c.tr===tr)){toast(`${tr} 트랙에 클립이 있어 지울 수 없습니다. 클립을 먼저 옮기거나 지워 주세요.`);return;}
  pushHistory();if(fam==='V')P.nv=L.length-1;else P.na=L.length-1;if(P.tgtV===tr)P.tgtV='V1';if(P.tgtA===tr)P.tgtA='A1';refresh(true);toast(`${tr} 트랙을 지웠습니다.`);}
function relayout(){syncTracks();total=0;for(const c of P.clips)total=Math.max(total,end(c));if(t>total)t=total;}
function trimHead(c,ns){
  const d=ns-c.start;if(isGen(c))c.out-=d;else c.in+=d*c.speed;
  for(const p of ANIM)if(isAnim(c,p))c[p].k.forEach(q=>q[0]=+(q[0]-d).toFixed(3));
  if(c.kind==='text'&&c.k0!=null){c.k0=Math.max(0,c.k0-d);if(c.k1!=null)c.k1=Math.max(.1,c.k1-d);}
  c.start=ns;
}
function trimTail(c,ne){c.out=c.in+(ne-c.start)*c.speed;}
function splitClip(c,tt){
  if(tt<=c.start+.03||tt>=end(c)-.03)return null;
  const n=clone(c);n.id=uid();trimHead(n,tt);trimTail(c,tt);n.tin=null;c.tout=null;
  if(c.link)n.link=c.link+'@'+tt.toFixed(3);
  if(hasAudio(c)||c.kind==='audio'){n.afi=0;c.afo=0;}P.clips.push(n);return n;
}
function clearRegion(tr,a,b,ex){
  for(const c of [...P.clips]){
    if(c.tr!==tr||(ex&&ex.has(c.id)))continue;const s=c.start,e=end(c);
    if(e<=a+1e-3||s>=b-1e-3)continue;
    if(s>=a-1e-3&&e<=b+1e-3)P.clips.splice(P.clips.indexOf(c),1);
    else if(s<a&&e>b){const n=clone(c);n.id=uid();if(n.link)n.link+='#';trimHead(n,b);n.tin=null;trimTail(c,a);c.tout=null;P.clips.push(n);}
    else if(s<a)trimTail(c,a);
    else trimHead(c,b);
  }
}
function clipAt(tr,tt){for(const c of P.clips)if(c.tr===tr&&tt>=c.start&&tt<end(c))return c;return null;}
function freeTrack(list,a,b){return list.find(tr=>!P.clips.some(c=>c.tr===tr&&c.start<b-1e-3&&end(c)>a+1e-3));}
function placeOverwrite(c){clearRegion(c.tr,c.start,end(c),new Set([c.id]));P.clips.push(c);}
function insertAt(list){
  const d=dur(list[0]),tt=list[0].start;
  for(const o of [...P.clips])if(o.start<tt&&end(o)>tt)splitClip(o,tt);
  for(const o of P.clips)if(o.start>=tt-1e-3)o.start+=d;
  P.clips.push(...list);
}
function selectOnly(id,single){
  selIds=new Set(id?[id]:[]);selId=id||null;
  if(id&&!single)for(const p of partners(byId(id)))selIds.add(p.id);
}
function selected(){return [...selIds].map(byId).filter(Boolean);}

/* ================= 미디어 · 오디오 ================= */
let actx=null,master=null,streamDest=null;
let anL=null,anR=null;
try{const AC=window.AudioContext||window.webkitAudioContext;actx=new AC();master=actx.createGain();master.connect(actx.destination);
  try{const sp=actx.createChannelSplitter(2);master.connect(sp);anL=actx.createAnalyser();anR=actx.createAnalyser();anL.fftSize=anR.fftSize=2048;sp.connect(anL,0);sp.connect(anR,1);}catch(e){}
  streamDest=actx.createMediaStreamDestination();master.connect(streamDest);}catch(e){actx=null;}
function wake(){if(actx&&actx.state==='suspended')actx.resume().catch(()=>{});}
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
/* ===== 효과음·배경음 합성 ===== */
function synthBuf(dur,fn){const sr=actx?actx.sampleRate:44100,len=Math.floor(sr*dur),ac=actx||new(window.AudioContext||window.webkitAudioContext)(),b=ac.createBuffer(1,len,sr),d=b.getChannelData(0);fn(d,sr,len);return b;}
function env(t,a,dc,s,r,dur){if(t<a)return t/a;if(t<a+dc)return 1-(1-s)*(t-a)/dc;if(t<dur-r)return s;return s*(dur-t)/r;}
function bgmPiano(){return synthBuf(8,(d,sr,n)=>{const notes=[261.6,329.6,392,523.3,392,329.6,261.6,196];const dur=1;for(let i=0;i<n;i++){const t=i/sr;let v=0;for(let ni=0;ni<notes.length;ni++){const st=ni*dur,lt=t-st;if(lt>=0&&lt<dur){const f=notes[ni];v+=(Math.sin(2*Math.PI*f*lt)+.3*Math.sin(2*Math.PI*f*2*lt))*env(lt,.01,.1,.3,.3,dur)*.25;}}d[i]=v;}});}
function bgmBeat(){return synthBuf(8,(d,sr,n)=>{const bpm=120,beat=60/bpm;for(let i=0;i<n;i++){const t=i/sr;const bt=t%beat;const bar=Math.floor(t/beat)%4;let v=0;if(bar===0||bar===2)v+=Math.sin(2*Math.PI*(80-40*bt)*bt)*Math.exp(-bt*12)*.6;if(bar===1||bar===3)v+=(Math.random()*2-1)*Math.exp(-bt*50)*.3;v+=Math.sin(2*Math.PI*440*(1+bar)*bt)*Math.exp(-bt*20)*.15;d[i]=v*.7;}});}
function bgmTension(){return synthBuf(8,(d,sr,n)=>{for(let i=0;i<n;i++){const t=i/sr;const lfo=1+.3*Math.sin(2*Math.PI*.5*t);let v=0;v+=Math.sin(2*Math.PI*55*lfo*t)*.3;v+=Math.sin(2*Math.PI*82.5*lfo*t)*.2;v+=(Math.random()*2-1)*.05*Math.sin(Math.PI*2*t/8);const e=Math.sin(Math.PI*t/8);d[i]=v*e*.6;}});}
function bgmFanfare(){return synthBuf(4,(d,sr,n)=>{const notes=[[0,392,.5],[.5,523.3,.5],[1,659.3,.8],[1.8,784,1.5]];for(let i=0;i<n;i++){const t=i/sr;let v=0;for(const[st,f,dur]of notes){const lt=t-st;if(lt>=0&&lt<dur)v+=(Math.sin(2*Math.PI*f*lt)+.5*Math.sin(2*Math.PI*f*2*lt)+.2*Math.sin(2*Math.PI*f*3*lt))*env(lt,.02,.1,.5,.4,dur)*.2;}d[i]=v;}});}
function addSynthAudio(name,buf){
  if(!actx){toast('오디오를 쓸 수 없습니다.');return;}
  const len=buf.length,ch=buf.numberOfChannels,sr=buf.sampleRate;
  const wav=new ArrayBuffer(44+len*2);const v=new DataView(wav);
  const ws=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  ws(0,'RIFF');v.setUint32(4,36+len*2,true);ws(8,'WAVE');ws(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);ws(36,'data');v.setUint32(40,len*2,true);
  const d=buf.getChannelData(0);for(let i=0;i<len;i++){const s=Math.max(-1,Math.min(1,d[i]));v.setInt16(44+i*2,s<0?s*0x8000:s*0x7FFF,true);}
  const blob=new Blob([wav],{type:'audio/wav'}),url=URL.createObjectURL(blob);
  const sid=uid(),dur=buf.duration;S[sid]={id:sid,name:'🔊 '+name,type:'audio',url,duration:dur};
  const tr=P.clips.some(c=>c.tr==='A2')?'A2':'A1';
  const c={id:uid(),kind:'audio',src:sid,tr,start:t,in:0,out:dur,speed:1,...baseA(),atype:'sfx'};
  pushHistory();P.clips.push(c);selectOnly(c.id);refresh(true);toast(`'${name}' 효과음을 넣었습니다.`);
}
/* ---- 유튜브 편집에서 가장 흔히 쓰이는 종류의 효과음·배경음 (녹음본을 가져온 것이 아니라 전부 직접 합성: 저작권 걱정 없이 쓸 수 있다) ---- */
const nz=()=>Math.random()*2-1;
function lpNoise(d,sr,n,f){let y=0;const a=Math.min(1,2*Math.PI*f/sr);for(let i=0;i<n;i++){y+=a*(nz()-y);d[i]=y;}}
/* 배경음: 코드 진행 + 드럼을 직접 합성 */
function bgmMake(dur,bpm,prog,opt){return synthBuf(dur,(d,sr,n)=>{const beat=60/bpm,bar=beat*4,o=opt||{};
  const lp=new Float32Array(n);if(o.vinyl)lpNoise(lp,sr,n,3500);
  for(let i=0;i<n;i++){const t=i/sr,bi=Math.floor(t/bar)%prog.length,ch=prog[bi],bt=t%beat,b4=Math.floor(t/beat)%4,e8=t%(beat/2);let v=0;
    for(const f of ch){const lt=t%bar;v+=(Math.sin(2*Math.PI*f*t)+(o.bright?.5*Math.sin(2*Math.PI*f*2*t):.2*Math.sin(2*Math.PI*f*2*t)))*(o.pluck?Math.exp(-(t%(beat*(o.pluck)))*5):Math.min(1,lt/.08)*(.75+.25*Math.cos(2*Math.PI*lt/bar)))*.075;}
    const bass=ch[0]/2;v+=Math.sin(2*Math.PI*bass*t)*Math.exp(-(t%(beat*2))*1.8)*.22;
    if(o.arp){const k=Math.floor(t/(beat/2))%ch.length,f=ch[k]*2,u=e8;v+=(o.square?Math.sign(Math.sin(2*Math.PI*f*u))*.07:Math.sin(2*Math.PI*f*u)*.13)*Math.exp(-u*6);}
    if(o.drums!==false){const sw=o.swing&&b4%2?.0:0;if(b4===0||b4===2||(o.four))v+=Math.sin(2*Math.PI*(95-55*bt)*bt)*Math.exp(-bt*11)*.5;
      if(b4===1||b4===3)v+=nz()*Math.exp(-bt*(o.soft?38:26))*(o.soft?.16:.26);
      v+=nz()*Math.exp(-e8*90)*(o.soft?.04:.07);}
    if(o.vinyl)v+=lp[i]*.05;
    const fd=Math.min(1,t/.4,(dur-t)/1.2);d[i]=Math.tanh(v*1.25)*fd*.8;}});}
const N={C3:130.8,D3:146.8,E3:164.8,F3:174.6,G3:196,A3:220,B3:246.9,C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392,A4:440,B4:493.9,C5:523.3,Eb4:311.1,Bb3:233.1,Ab3:207.7};
function bgmLofi(){return bgmMake(16,78,[[N.D3,N.F4,N.A4,N.C5],[N.G3,N.F4,N.B4,N.D4],[N.C3,N.E4,N.G4,N.B4],[N.A3,N.E4,N.G4,N.C5]],{soft:1,vinyl:1});}
function bgmVlog(){return bgmMake(16,112,[[N.C4,N.E4,N.G4],[N.G3,N.B3,N.D4],[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4]],{bright:1,arp:1,four:1});}
function bgm8bit(){return bgmMake(12,140,[[N.C4,N.E4,N.G4],[N.F3,N.A3,N.C4],[N.G3,N.B3,N.D4],[N.C4,N.E4,N.G4]],{arp:1,square:1,four:1});}
function bgmCinema(){return bgmMake(16,60,[[N.A3,N.C4,N.E4],[N.F3,N.A3,N.C4],[N.C3,N.E4,N.G4],[N.G3,N.B3,N.D4]],{drums:false,bright:1});}
function bgmFunny(){return bgmMake(12,126,[[N.C4,N.E4,N.G4],[N.C4,N.E4,N.G4],[N.F3,N.A3,N.C4],[N.G3,N.B3,N.D4]],{pluck:.5,arp:1,soft:1});}
function bgmSuspense(){return bgmMake(12,90,[[N.A3,N.C4,N.E4],[N.A3,N.C4,N.Eb4],[N.Ab3,N.C4,N.Eb4],[N.G3,N.B3,N.D4]],{pluck:1,drums:false});}
const SND_LIST=()=>[
    ['배경음',[['로파이 (16초)',bgmLofi],['경쾌한 브이로그 (16초)',bgmVlog],['8비트 게임 (12초)',bgm8bit],['시네마틱 (16초)',bgmCinema],['코믹 (12초)',bgmFunny],['서스펜스 (12초)',bgmSuspense],['차분한 피아노 (8초)',bgmPiano],['신나는 비트 (8초)',bgmBeat],['긴장감 (8초)',bgmTension],['승리 팡파레 (4초)',bgmFanfare]]]];
function sndGallery(el,groups){
  for(const[title,list]of groups){const g2=h('div','gal');
    for(const[n,fn]of list){const d=h('div','preset');d.style.cssText='display:flex;align-items:center;gap:6px;padding:6px 8px;border:1px solid var(--line);border-radius:8px';
      const pb=h('button','mini','▶');pb.title='미리 듣기';pb.onclick=e=>{e.stopPropagation();sfxPreview(fn());};
      const nm=h('button','ghost',(title==='배경음'?'🎵 ':'🔊 ')+n);nm.style.cssText='flex:1;text-align:left;white-space:normal;padding:2px 4px';nm.title='타임라인에 넣기';nm.onclick=()=>addSynthAudio(n,fn());
      d.append(pb,nm);g2.append(d);}
    el.append(h('h4',null,title),g2);}
}
/* ===== 내 효과음 보관함 =====
   효과음 파일(또는 zip 묶음)을 가져오면 이 컴퓨터의 브라우저 저장소(IndexedDB)에만 보관한다. 서버나 사이트에는 올라가지 않는다. */
let sfxLib=null,sfxQ='',sfxAud=null;
async function sfxLoad(){if(sfxLib)return sfxLib;try{sfxLib=(await idbDo('readonly',st=>st.get('sfxlib:index')))||[];}catch(e){sfxLib=[];}return sfxLib;}
const sfxSaveIdx=()=>idbDo('readwrite',st=>st.put(sfxLib,'sfxlib:index')).catch(()=>{});
const SFX_EXT={mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',m4a:'audio/mp4',mp4:'audio/mp4',aac:'audio/aac',flac:'audio/flac',webm:'audio/webm',opus:'audio/ogg'};
async function unzip(file){   // 압축 풀기: 브라우저 기본 기능(DecompressionStream)만 사용. 한글 파일 이름(CP949)도 읽는다
  const buf=await file.arrayBuffer(),dv=new DataView(buf),u8=new Uint8Array(buf),out=[];let eo=-1;
  for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(dv.getUint32(i,true)===0x06054b50){eo=i;break;}
  if(eo<0)throw new Error('zip이 아닙니다');
  const n=dv.getUint16(eo+10,true);let p=dv.getUint32(eo+16,true);
  for(let k=0;k<n&&p+46<=buf.byteLength;k++){if(dv.getUint32(p,true)!==0x02014b50)break;
    const flag=dv.getUint16(p+8,true),meth=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const nb=u8.subarray(p+46,p+46+nl);let name;try{name=new TextDecoder(flag&0x800?'utf-8':'euc-kr',{fatal:!(flag&0x800)}).decode(nb);}catch(e){name=new TextDecoder('utf-8').decode(nb);}
    p+=46+nl+el+cl;if(name.endsWith('/'))continue;
    const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),raw=u8.subarray(ds,ds+cs);let blob=null;
    if(meth===0)blob=new Blob([raw]);else if(meth===8){try{blob=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();}catch(e){blob=null;}}
    if(blob)out.push({name:name.split('/').pop(),blob});}
  return out;
}
async function sfxImport(files){
  await sfxLoad();let added=0,skip=0;const items=[];
  for(const f of files){if(/\.zip$/i.test(f.name)){try{items.push(...await unzip(f));}catch(e){skip++;}}else items.push({name:f.name,blob:f});}
  for(const it of items){const m=/\.([a-z0-9]+)$/i.exec(it.name),ext=m?m[1].toLowerCase():'';if(!SFX_EXT[ext]||it.name.startsWith('.')||it.name.startsWith('__')){skip++;continue;}
    const name=it.name.replace(/\.[^.]+$/,'').normalize('NFC');
    if(sfxLib.some(x=>x.name===name&&x.size===it.blob.size)){skip++;continue;}
    const id='sfxlib:'+rid('s'),blob=new Blob([it.blob],{type:SFX_EXT[ext]});
    try{await idbDo('readwrite',st=>st.put(blob,id));sfxLib.push({id,name,ext:ext==='mp4'?'m4a':ext,size:blob.size});added++;}catch(e){skip++;}}
  sfxLib.sort((a,b)=>a.name.localeCompare(b.name,'ko',{numeric:true}));await sfxSaveIdx();renderPanels();
  toast(added?`효과음 ${added}개를 보관함에 넣었습니다.`+(skip?` (${skip}개는 건너뜀: 이미 있거나 소리 파일이 아님)`:''):'넣을 수 있는 소리 파일을 찾지 못했습니다.');
}
async function sfxBlob(it){return idbDo('readonly',st=>st.get(it.id));}
async function sfxPlay(it){try{const b=await sfxBlob(it);if(!b)return;if(sfxAud){sfxAud.pause();URL.revokeObjectURL(sfxAud.src);}sfxAud=new Audio(URL.createObjectURL(b));sfxAud.volume=.9;sfxAud.play().catch(()=>{});}catch(e){}}
async function sfxInsert(it){
  if(!cur)return;const fname=it.name+'.'+it.ext;
  let src=Object.values(S).find(x=>x.type==='audio'&&x.fname===fname&&!x.offline&&x.file&&x.file.size===it.size);
  if(!src){const b=await sfxBlob(it);if(!b){toast('이 효과음 파일을 읽지 못했습니다. 다시 가져와 주세요.');return;}
    const f=new File([b],fname,{type:b.type||SFX_EXT[it.ext]||'audio/mpeg'});src=await probe(f);
    if(!src){toast('이 형식은 이 브라우저에서 재생할 수 없습니다.');return;}
    src.type='audio';S[src.id]=src;rememberFile(src.id,f);if(cur.collab)shareMedia(src);}
  pushHistory();const tr=freeTrack([...AT].reverse(),t,t+src.duration)||AT[AT.length-1],c=mkClip(src.id,tr,t);c.atype='sfx';P.clips.push(c);selectOnly(c.id);refresh(true);
  toast(`'${it.name}' 효과음을 ${tr}에 넣었습니다.`);
}
async function sfxClear(){if(!sfxLib||!sfxLib.length)return;if(!confirm(`보관함의 효과음 ${sfxLib.length}개를 모두 지울까요? (이미 타임라인에 넣은 소리는 그대로 남습니다)`))return;
  for(const it of sfxLib){try{await idbDo('readwrite',st=>st.delete(it.id));}catch(e){}}sfxLib=[];await sfxSaveIdx();renderPanels();toast('효과음 보관함을 비웠습니다.');}
function sfxPanel(el){
  const bar=h('div','chips'),inp=h('input');inp.type='file';inp.multiple=true;inp.accept='.zip,audio/*,.mp3,.wav,.m4a,.mp4,.ogg,.flac';inp.hidden=true;
  inp.onchange=()=>{const fs=[...inp.files];inp.value='';if(fs.length)sfxImport(fs);};
  const add=h('button','primary','＋ 효과음 가져오기 (zip · 소리 파일)');add.onclick=()=>inp.click();
  const clr=h('button','danger','모두 지우기');clr.onclick=sfxClear;bar.append(add,clr,inp);
  el.append(h('p','hint','가지고 있는 효과음 파일이나 zip 묶음을 가져오면 여기에 목록으로 보관됩니다. 파일은 이 컴퓨터에만 저장되고 어디에도 올라가지 않습니다. ▶는 미리 듣기, 이름을 누르면 재생 헤드 위치에 들어갑니다.'),bar);
  const box=h('div');el.append(box);
  if(!sfxLib){sfxLoad().then(()=>renderPanels());box.append(h('p','hint','불러오는 중…'));return;}
  if(!sfxLib.length){box.append(h('p','hint','아직 보관한 효과음이 없습니다. 위 버튼으로 zip 파일을 여러 개 한꺼번에 골라도 됩니다.'));return;}
  const q=h('input');q.type='text';q.placeholder=`효과음 ${sfxLib.length}개에서 찾기`;q.value=sfxQ;q.style.cssText='width:100%;margin:6px 0 8px';q.setAttribute('aria-label','효과음 찾기');
  const g=h('div','gal');g.style.gridTemplateColumns='repeat(auto-fill,minmax(170px,1fr))';
  const fill=()=>{g.textContent='';const k=sfxQ.trim().toLowerCase();
    for(const it of sfxLib){if(k&&!it.name.toLowerCase().includes(k))continue;
      const d=h('div','preset');d.style.cssText='display:flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid var(--line);border-radius:8px';
      const pb=h('button','mini','▶');pb.title='미리 듣기';pb.onclick=()=>sfxPlay(it);
      const nm=h('button','ghost','🔊 '+it.name);nm.style.cssText='flex:1;text-align:left;white-space:normal;padding:2px 4px';nm.title='타임라인에 넣기';nm.onclick=()=>sfxInsert(it);
      const dl=h('button','mini ghost','✕');dl.title='보관함에서 지우기';dl.onclick=async()=>{try{await idbDo('readwrite',st=>st.delete(it.id));}catch(e){}sfxLib=sfxLib.filter(x=>x!==it);await sfxSaveIdx();fill();};
      d.append(pb,nm,dl);g.append(d);}
    if(!g.childNodes.length)g.append(h('p','hint','찾는 이름의 효과음이 없습니다.'));};
  q.oninput=()=>{sfxQ=q.value;fill();};fill();box.append(q,g);
}
let sfxPrevSrc=null;
function sfxPreview(buf){if(!actx)return;try{actx.resume();if(sfxPrevSrc){try{sfxPrevSrc.stop();}catch(e){}}const s=actx.createBufferSource(),g=actx.createGain();g.gain.value=.8;s.buffer=buf;s.connect(g);g.connect(actx.destination);s.start();sfxPrevSrc=s;}catch(e){}}
const els=new Map();
function mediaFor(c){
  const s=S[c.src];if(!s||s.offline||!s.url||(s.type!=='video'&&s.type!=='audio'))return null;
  let m=els.get(c.id);
  const isV=c.kind==='video';
  if(m&&(m.url!==s.url||m.isV!==isV)){m.dead=true;m.el.pause();m.el.removeAttribute('src');m.el.remove();els.delete(c.id);m=null;}
  if(!m){
    const el=document.createElement(isV?'video':'audio');   // 소리 클립은 <audio>: 같은 영상을 두 번 디코딩하지 않는다
    el.preload='metadata';el.playsInline=true;el.src=s.url;$('pool').append(el);
    let gain=null,hp=null,fx=null;
    if(actx){try{const n=actx.createMediaElementSource(el);hp=actx.createBiquadFilter();hp.type='highpass';hp.frequency.value=10;
      gain=actx.createGain();gain.gain.value=0;n.connect(hp);
      const dry=actx.createGain(),conv=actx.createConvolver(),wet=actx.createGain(),dl=actx.createDelay(3),fb=actx.createGain(),ew=actx.createGain();
      wet.gain.value=0;ew.gain.value=0;fb.gain.value=0;dl.delayTime.value=.3;
      hp.connect(dry);dry.connect(gain);hp.connect(conv);conv.connect(wet);wet.connect(gain);hp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(ew);ew.connect(gain);
      gain.connect(master);fx={dry,conv,wet,dl,fb,ew,size:null};}catch(e){gain=null;hp=null;fx=null;}}
    m={el,gain,hp,fx,url:s.url,isV};els.set(c.id,m);
    if(isV&&el.requestVideoFrameCallback){m.rv=true;const mm=m,cb=(now,meta)=>{if(mm.dead)return;mm.fAt=performance.now();
      // 지금 있어야 할 장면(want)에서 멀리 떨어진 프레임(디코더가 잘못 내보낸 옛 장면)은 화면에 올리지 않는다
      const mt=meta&&meta.mediaTime!=null?meta.mediaTime:el.currentTime;
      if(mm.ft==null||mm.want==null||Math.abs(mt-mm.want)<=.5||(mm.rej&&now-mm.rej>1500)){mm.rej=0;cacheFrame(mm,mt,!el.paused&&!el.seeking&&mm.ft!=null);}else if(!mm.rej)mm.rej=now;
      el.requestVideoFrameCallback(cb);};el.requestVideoFrameCallback(cb);}
  }
  return m;
}
function evictMedia(){
  if(els.size<=6)return;
  const byId2=new Map(P.clips.map(c=>[c.id,c]));
  const far=[];
  for(const[id,m]of els){const c=byId2.get(id);if(!c){far.push([1e9,id,m]);continue;}
    const d=t<c.start?c.start-t:t>end(c)?t-end(c):0;if(!m.keep&&d>(playing?1.5:8))far.push([d,id,m]);}
  far.sort((a,b)=>b[0]-a[0]);
  for(const[,id,m]of far){if(els.size<=6)break;
    try{m.dead=true;m.fc=null;m.q=null;m.pool=null;m.el.pause();m.el.removeAttribute('src');m.el.load();m.el.remove();if(m.gain)m.gain.disconnect();if(m.hp)m.hp.disconnect();}catch(e){}els.delete(id);}
}
function dropMedia(){for(const[,m]of els){m.dead=true;m.el.pause();m.el.removeAttribute('src');m.el.remove();}els.clear();}
const ROOMS={room:['작은 방',.7,3.2],hall:['콘서트홀',2.6,2.4],church:['성당',4.5,1.8],cave:['동굴',3.5,1.4],plate:['밝은 울림',1.4,4]};
const irCache={};
function impulse(size){
  if(irCache[size])return irCache[size];const[,sec,dec]=ROOMS[size]||ROOMS.hall,sr=actx.sampleRate,len=Math.floor(sr*sec),b=actx.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,dec)*(i<sr*.004?i/(sr*.004):1);}
  return irCache[size]=b;
}
function applyEcho(f,c){
  const rv=(c.rev||0)/100,ec=(c.echo||0)/100;
  if(rv>0){const sz=c.revSize||'hall';if(f.size!==sz){f.conv.buffer=impulse(sz);f.size=sz;}}
  f.wet.gain.value=rv*1.4;f.dry.gain.value=1-rv*.35;
  f.ew.gain.value=ec*.8;f.fb.gain.value=ec>0?clamp((c.echoFb==null?40:c.echoFb)/100,0,.85):0;f.dl.delayTime.value=clamp(c.echoT||.3,.05,2);
}
function setVol(m,v){v=Math.max(0,v);if(m.gain)m.gain.gain.value=v;else{m.el.volume=Math.min(1,v);m.el.muted=v<=0;}}
function fadeK(u,d,fi,fo){let k=1;if(fi>0)k=Math.min(k,u/fi);if(fo>0)k=Math.min(k,(d-u)/fo);k=clamp(k,0,1);return k*k*(3-2*k);}   // 직선이 아니라 S자 곡선: 귀에 자연스럽게 커지고 줄어든다
function duckK(c,tt){
  const T=tt==null?t:tt;let dist=1e9;
  for(const o of P.clips){if(o===c||!hasAudio(o)||o.atype!=='dialog'||o.mute||P.off[o.tr])continue;
    const s=o.start,e=end(o);dist=Math.min(dist,T<s?s-T:T>e?T-e:0);}
  const lo=c.duckTo/100;return lo+(1-lo)*clamp(dist/.5,0,1);
}
const HOLD_OK=new Set(['dissolve','push','slideup','wipe','iris','zoom','blur','spin']);
function holdsForNext(c){
  const e=end(c);
  return P.clips.some(n=>n.tr===c.tr&&n!==c&&n.tin&&HOLD_OK.has(n.tin.type)&&Math.abs(n.start-e)<2e-3&&t>=n.start&&t<n.start+n.tin.dur);
}
/* 컷 넘겨받기: 이어지는 컷(같은 파일의 바로 다음 장면)은 재생 중이던 미디어를 그대로 물려받아 탐색·멈칫 없이 넘어간다 */
function handoff(){
  for(const c of P.clips){
    if(!isMedia(c)||P.off[c.tr])continue;const u=t-c.start;if(u<0||u>=dur(c))continue;
    const s=S[c.src];if(!s||!s.url)continue;const own=els.get(c.id),want=c.in+u*c.speed,isV=c.kind==='video';
    if(own&&!own.el.seeking&&own.el.readyState>=3&&!own.el.paused&&Math.abs(own.el.currentTime-want)<.3)continue;
    let best=null,bd=.3;
    for(const[id,m]of els){if(id===c.id||m.url!==s.url||m.isV!==isV||m.dead)continue;
      const p=byId(id);if(p){const pu=t-p.start;if(pu>=0&&pu<dur(p))continue;if(p.speed!==c.speed)continue;}
      if(m.el.seeking||m.el.readyState<3||m.el.paused)continue;const dd=Math.abs(m.el.currentTime-want);if(dd<bd){bd=dd;best=[id,m];}}
    if(!best)continue;
    els.set(c.id,best[1]);best[1].seekGen=seekGen;
    if(own){els.set(best[0],own);own.seekGen=-1;}else els.delete(best[0]);
  }
}
function sync(){
  const fwd=playing&&rate>0,live=new Set();
  if(fwd)handoff();
  const anySolo=P.solo&&AT.some(a=>P.solo[a]);
  // 미디어(디코더)는 꼭 필요한 클립에만 만든다: 지금 나오는 클립 + 트랙마다 바로 다음 클립 하나.
  // (모든 클립에 만들면 컷이 많은 큰 영상에서 디코더 수십 개가 떠서 메모리가 터지고 화면이 깨진다)
  const up={},prv={},pre=new Set();
  for(const c of P.clips){if(!isMedia(c))continue;if(c.start>t){if(c.start-t<6)(up[c.tr]=up[c.tr]||[]).push(c);}else{const p=prv[c.tr];if(!p||c.start>p.start)prv[c.tr]=c;}}
  const contig=(p,c)=>p&&p.src===c.src&&p.speed===c.speed&&Math.abs(end(p)-c.start)<.01&&Math.abs(p.out-c.in)<.05;
  for(const tr in up){const a=up[tr].sort((x,y)=>x.start-y.start);let p=prv[tr],n=0;   // 트랙마다 다음 두 컷까지 미리 준비(이어지는 컷은 넘겨받으므로 제외)
    for(const c of a){if(!(contig(p,c)&&(p===prv[tr]?t<end(p):true))){pre.add(c.id);if(++n>=2)break;}p=c;}}
  for(const c of P.clips){
    if(!isMedia(c))continue;
    const u=t-c.start,d=dur(c),need=(u>=0&&u<d)||pre.has(c.id);
    const m=need?mediaFor(c):els.get(c.id);if(!m)continue;live.add(c.id);m.keep=need;
    const el=m.el,on=u>=0&&u<d&&!P.off[c.tr]&&!(anySolo&&c.kind==='audio'&&!P.solo[c.tr]);
    let vol=0;
    if(on&&!c.mute&&fwd){vol=val(c,'vol',u)/100*fadeK(u,d,c.afi||0,c.afo||0);if(c.duck)vol*=duckK(c);}
    if(on||Math.abs(c.start-t)<5||Math.abs(end(c)-t)<2){if(el.preload!=='auto')el.preload='auto';}
    if(m.hp)m.hp.frequency.value=c.dn?170:10;
    if(m.fx)applyEcho(m.fx,c);
    if(on){
      const want=c.in+u*c.speed;m.want=want;
      if(fwd){
        const lim=isFinite(el.duration)?el.duration-.06:1e9,dv=want-el.currentTime;
        if(c.id!==masterId&&stalled){if(!el.paused)el.pause();setVol(m,0);continue;}   // 화면 영상이 준비될 때까지 소리·다른 영상도 같이 기다린다
        if(c.id!==masterId){const r=clamp(c.speed*rate*(1+Math.sign(dv)*(Math.abs(dv)>.25?.08:Math.abs(dv)>.06?.03:0)),.07,16);if(Math.abs(el.playbackRate-r)>.005)el.playbackRate=r;}
        if(c.id===masterId){
          if(m.seekGen!==seekGen){m.seekGen=seekGen;if(Math.abs(dv)>.25&&want<lim)el.currentTime=want;}
          if(Math.abs(el.playbackRate-c.speed*rate)>.005)el.playbackRate=c.speed*rate;
        }else if(Math.abs(dv)>(el.readyState<3?1.5:.8)&&!el.seeking&&want<lim)el.currentTime=want;
        if(el.paused&&!el.ended&&want<lim){m.playAt=performance.now();el.play().catch(()=>{});}
      }else{
        if(!el.paused)el.pause();
        if(c.kind==='video'&&Math.abs(el.currentTime-want)>.02&&!el.seeking)el.currentTime=want;
      }
      setVol(m,vol);
    }else{
      setVol(m,0);m.want=null;
      const si=c.start-t,LEAD=1.2;
      if(c.kind==='video'&&holdsForNext(c)){if(!el.paused)el.pause();const w=Math.max(c.in,c.out-.04);if(Math.abs(el.currentTime-w)>.05&&!el.seeking)el.currentTime=w;}
      else if(fwd&&si>0&&pre.has(c.id)){
        /* 미리 굴리기: 멈춰 있던 영상은 재생을 시작하는 데 0.2~0.4초가 걸려 컷마다 화면이 멈칫한다.
           그래서 다음 컷은 시작 1.2초 전부터 소리를 끈 채 미리 재생해 두고, 컷 시각에 정확히 그 장면에 와 있도록 속도를 맞춘다. */
        const w=c.in-si*c.speed,lim=isFinite(el.duration)?el.duration-.06:1e9;
        if(si>LEAD){if(!el.paused)el.pause();const p0=Math.max(0,c.in-LEAD*c.speed);if(Math.abs(el.currentTime-p0)>.05&&!el.seeking)el.currentTime=p0;}
        else{const dv=w-el.currentTime,nom=c.speed*rate;
          if(w>=0&&Math.abs(dv)>.7&&!el.seeking&&w<lim)el.currentTime=w;
          // 컷 시각에 딱 c.in에 닿도록 속도를 정한다(늦게 출발했으면 빠르게, 원본 맨 앞이라 여유가 없으면 느리게)
          const r=clamp(si>.08?clamp((c.in-el.currentTime)/si*rate,nom*.1,nom*1.6):nom,.07,16);if(Math.abs(el.playbackRate-r)>.005)el.playbackRate=r;
          if(el.paused&&!el.ended&&w<lim){m.playAt=performance.now();el.play().catch(()=>{});}
          m.seekGen=seekGen;m.want=w;}
      }else if(!el.paused)el.pause();
    }
  }
  for(const[id,m]of els)if(!live.has(id)&&!m.el.paused)m.el.pause();
  evictMedia();
}

/* ================= 그리기: 영상 ================= */
const LOOKS={none:['없음',''],bw:['흑백','grayscale(100%) contrast(110%)'],sepia:['세피아','sepia(75%)'],
  vintage:['빈티지','sepia(40%) contrast(88%) brightness(108%) saturate(80%)'],cine:['시네마','contrast(116%) saturate(84%) brightness(96%)'],
  vivid:['선명','contrast(112%) saturate(135%)'],cool:['차가운 톤','hue-rotate(-10deg) saturate(92%) brightness(103%)']};
function filterStr(c,extraBlur){
  const L=c.lum,X=c.fx,p=[];
  if(L.exp)p.push(`brightness(${100+L.exp}%)`);if(L.ct)p.push(`contrast(${100+L.ct}%)`);
  if(L.sat!==100)p.push(`saturate(${L.sat}%)`);if(X.gray)p.push('grayscale(100%)');
  if(LOOKS[L.look]&&LOOKS[L.look][1])p.push(LOOKS[L.look][1]);
  if(X.tintA>0)p.push(`url(#${tintFilter(X.tint||'#ff9a3c',X.tintA)})`);
  if(X.sharp>0)p.push(`url(#${sharpFilter(X.sharp)})`);
  const b=(X.blur||0)*H/720+(extraBlur||0);if(b>0)p.push(`blur(${b.toFixed(1)}px)`);
  return p.length?p.join(' '):'none';
}
function overlays(g,L,k){
  if(L.temp){g.globalAlpha=k*Math.abs(L.temp)/100*.3;g.fillStyle=L.temp>0?'#ff8a00':'#0078ff';g.fillRect(0,0,W,H);}
  if(L.tint){g.globalAlpha=k*Math.abs(L.tint)/100*.25;g.fillStyle=L.tint>0?'#ff00c8':'#00d060';g.fillRect(0,0,W,H);}
  if(L.vig){g.globalAlpha=k;const r=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.hypot(W,H)/2);
    r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,`rgba(0,0,0,${L.vig/100*.85})`);g.fillStyle=r;g.fillRect(0,0,W,H);}
  g.globalAlpha=1;
}
function drawSample(g,s,st){
  const a=g.globalAlpha,gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,s.c1);gr.addColorStop(1,s.c2);
  g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#fff';
  for(let i=0;i<6;i++){g.globalAlpha=a*.13;g.beginPath();
    g.arc(W*(.1+.16*i)+Math.sin(st*.9+i)*W*.06,H*(.5+.28*Math.sin(st*.7+i*1.3)),Math.min(W,H)*(.1+.025*i),0,7);g.fill();}
  g.globalAlpha=a*.85;g.font=`500 ${Math.round(H*.035)}px "IBM Plex Sans KR",sans-serif`;g.textAlign='left';g.textBaseline='top';
  g.fillText(`${s.name} · ${st.toFixed(1)}초`,W*.03,H*.04);g.globalAlpha=a;
}
const ease=x=>1-Math.pow(1-x,3);
const back=x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
function rgba(hex,a){const n=parseInt(String(hex).slice(1),16)||0;return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}

/* ================= 그리기: 자막 ================= */
const IN_ANIMS=[['none','없음'],['fade','서서히'],['up','아래에서 위로'],['down','위에서 아래로'],['left','왼쪽에서'],['right','오른쪽에서'],
  ['pop','통통 튀기'],['zoomin','작게→크게'],['zoomout','크게→작게'],['bounce','바운스'],['shake','흔들기'],['spin','회전하며'],
  ['blur','흐림 풀기'],['wipe','닦아내기(자막바)'],['type','타자기'],['char','글자별 튀기'],
  ['wave','출렁(웨이브)'],['glitch','글리치'],['pulse','두근두근'],['rubber','고무줄'],['flip','뒤집기'],['drop','뚝 떨어짐']];
const OUT_ANIMS=[['none','없음'],['fade','서서히'],['up','위로 사라짐'],['down','아래로 사라짐'],['left','왼쪽으로'],['right','오른쪽으로'],
  ['zoomin','작아지며'],['zoomout','커지며'],['blur','흐려지며'],['wipe','닦아내기'],['spin','회전하며'],
  ['wave','출렁(웨이브)'],['glitch','글리치'],['pulse','두근두근'],['drop','떨어짐']];
function animMod(type,p,k,st,W0){
  if(p>=1||!type||type==='none')return;const e=ease(p);
  switch(type){
    case 'fade':st.a*=p;break;
    case 'up':st.dy+=(1-e)*70*k;st.a*=Math.min(1,p*2);break;
    case 'down':st.dy-=(1-e)*70*k;st.a*=Math.min(1,p*2);break;
    case 'left':st.dx-=(1-e)*W0*.22;st.a*=Math.min(1,p*2);break;
    case 'right':st.dx+=(1-e)*W0*.22;st.a*=Math.min(1,p*2);break;
    case 'pop':st.sc*=.6+.4*back(p);st.a*=Math.min(1,p*4);break;
    case 'zoomin':st.sc*=.3+.7*e;st.a*=p;break;
    case 'zoomout':st.sc*=1.8-.8*e;st.a*=p;break;
    case 'bounce':st.dy-=Math.abs(Math.cos(p*Math.PI*2.5))*(1-p)*110*k;st.a*=Math.min(1,p*4);break;
    case 'shake':st.dx+=Math.sin(p*45)*(1-p)*26*k;st.a*=Math.min(1,p*3);break;
    case 'spin':st.rot+=(1-e)*-Math.PI*.7;st.sc*=.5+.5*e;st.a*=p;break;
    case 'blur':st.blur+=(1-p)*16*k;st.a*=p;break;
    case 'wipe':st.clip=Math.min(st.clip,e);break;
    case 'type':st.chars=Math.min(st.chars,p);break;
    case 'char':st.per=Math.min(st.per,p);break;
    case 'wave':{const w2=1-p;st.dy+=Math.sin(p*18)*w2*30*k;st.dx+=Math.cos(p*14)*w2*15*k;st.rot+=Math.sin(p*12)*w2*.08;st.a*=Math.min(1,p*3);break;}
    case 'glitch':{const g=1-p;st.dx+=((Math.sin(p*120)>.3?1:0)-.5)*g*50*k;st.dy+=((Math.cos(p*95)>.4?1:0)-.5)*g*20*k;st.sc*=1+g*.15*Math.sin(p*80);st.a*=Math.min(1,p*2);break;}
    case 'pulse':{const pp=Math.sin(p*Math.PI*3)*(1-p);st.sc*=1+pp*.25;st.a*=Math.min(1,p*3);break;}
    case 'rubber':{const r=Math.sin(p*Math.PI*4)*(1-p)*.3;st.sc*=1+r;st.rot+=Math.sin(p*Math.PI*3)*(1-p)*.12;st.a*=Math.min(1,p*4);break;}
    case 'flip':st.sc*=Math.abs(Math.cos((1-e)*Math.PI*.5));st.a*=p;break;
    case 'drop':{const dp=Math.min(1,p*2);const bn=dp<1?-Math.abs(Math.cos(dp*Math.PI*2.5))*(1-dp)*120*k:0;st.dy-=bn;st.a*=Math.min(1,p*4);break;}
  }
}
const LOOP_ANIMS=[['none','없음'],['float','둥실둥실'],['pulse','두근두근'],['bounce','통통 튀기'],['shake','부르르 떨기'],['wobble','갸웃갸웃'],['swing','시계추'],
  ['blink','깜빡깜빡'],['spin','빙글빙글'],['wave','출렁출렁'],['zoom','커졌다 작아졌다'],['jitter','덜덜(글리치)'],['bend','물결 (글자가 구부러짐)']];
// 클립이 보이는 내내 되풀이되는 움직임. 주기(loopD)초마다 한 바퀴, 세기(loopS)% 로 크기를 바꾼다.
function loopMod(c,u,k,st){
  const ty=c.loop;if(!ty||ty==='none')return;
  const per=Math.max(.15,+c.loopD||1.2),S=(c.loopS==null?100:+c.loopS)/100,ph=((u/per)%1+1)%1,TAU=Math.PI*2,sn=Math.sin(ph*TAU);
  switch(ty){
    case 'float':st.dy+=sn*14*k*S;st.dx+=Math.cos(ph*TAU)*4*k*S;break;
    case 'pulse':{const q=Math.pow(Math.max(0,Math.sin(ph*TAU*2)),2);st.sc*=1+q*.14*S;break;}
    case 'bounce':st.dy-=Math.abs(Math.sin(ph*Math.PI))*34*k*S;st.sc*=1+(1-Math.abs(Math.sin(ph*Math.PI)))*.06*S;break;
    case 'shake':st.dx+=Math.sin(ph*TAU*6)*9*k*S;break;
    case 'wobble':st.rot+=sn*.09*S;break;
    case 'swing':st.rot+=sn*.28*S;break;
    case 'blink':st.a*=Math.max(0,1-Math.min(1,.7*S)*(.5-.5*Math.cos(ph*TAU)));break;
    case 'spin':st.rot+=ph*TAU;break;
    case 'wave':st.dy+=sn*16*k*S;st.dx+=Math.cos(ph*TAU*2)*7*k*S;st.rot+=Math.sin(ph*TAU)*.04*S;break;
    case 'zoom':st.sc*=1+sn*.12*S;break;
    case 'bend':if(c.kind!=='text')st.dy+=sn*14*k*S;break;   // 글자는 drawTextLocal에서 글자마다 물결 모양으로 휘게 그린다
    case 'jitter':{const q=Math.floor(ph*14);const r1=Math.sin(q*91.7)*.5,r2=Math.cos(q*57.3)*.5;st.dx+=r1*10*k*S;st.dy+=r2*6*k*S;break;}
  }
}
/* 영상·사진용 애니메이션 템플릿: [이름, 등장·퇴장·반복 설정, 키프레임을 만드는 함수] */
const kfBase=(q,p)=>q.vab&&q.vab[p]!=null?q.vab[p]:isAnim(q,p)?val(q,p,0):q[p];
const VANIM=[
  ['없음 (지우기)',null,null],
  ['서서히 나타나고 사라지기',{ain:'fade',ainD:.6,aout:'fade',aoutD:.6},null],
  ['팝! 튀어나오기',{ain:'pop',ainD:.45,aout:'fade',aoutD:.25},null],
  ['작게→크게 등장',{ain:'zoomin',ainD:.5,aout:'zoomin',aoutD:.35},null],
  ['아래에서 올라오기',{ain:'up',ainD:.5,aout:'down',aoutD:.4},null],
  ['옆에서 밀려오기',{ain:'left',ainD:.5,aout:'right',aoutD:.4},null],
  ['회전하며 등장',{ain:'spin',ainD:.6,aout:'fade',aoutD:.3},null],
  ['흐림에서 선명하게',{ain:'blur',ainD:.7,aout:'blur',aoutD:.5},null],
  ['뚝 떨어지기',{ain:'drop',ainD:.7,aout:'none'},null],
  ['글리치 등장',{ain:'glitch',ainD:.5,aout:'glitch',aoutD:.35},null],
  ['둥실둥실 떠 있기',{loop:'float',loopD:2.4,loopS:100},null],
  ['두근두근',{loop:'pulse',loopD:1.2,loopS:60},null],
  ['부르르 흔들림',{loop:'shake',loopD:1,loopS:120},null],
  ['천천히 확대 (켄 번즈)',null,(q,d)=>{const b=kfBase(q,'scale');q.scale={k:[[0,b],[+d.toFixed(3),+(b*1.18).toFixed(1)]]};}],
  ['천천히 축소',null,(q,d)=>{const b=kfBase(q,'scale');q.scale={k:[[0,+(b*1.18).toFixed(1)],[+d.toFixed(3),b]]};}],
  ['줌 펀치 (순간 확대)',null,(q,d)=>{const b=kfBase(q,'scale'),e=Math.min(d,.5);q.scale={k:[[0,b,'fast'],[+(e*.3).toFixed(3),+(b*1.25).toFixed(1),'io'],[+e.toFixed(3),b]]};}],
  ['왼쪽→오른쪽 천천히 이동',null,(q,d)=>{const b=kfBase(q,'scale'),x=kfBase(q,'x');q.scale=Math.max(b,112);q.x={k:[[0,x-5],[+d.toFixed(3),x+5]]};}],
  ['화면 흔들기 (충격)',null,(q,d)=>{const x=kfBase(q,'x'),y=kfBase(q,'y'),k1=[],k2=[],n=8,e=Math.min(d,.5);for(let i=0;i<=n;i++){const a=(1-i/n)*1.6;k1.push([+(e*i/n).toFixed(3),+(x+(i===n?0:(i%2?a:-a))).toFixed(2)]);k2.push([+(e*i/n).toFixed(3),+(y+(i===n?0:(i%3===1?-a*.7:a*.5))).toFixed(2)]);}q.x={k:k1};q.y={k:k2};}]];
const OUT_MAP={up:'down',down:'up',left:'right',right:'left',zoomin:'zoomout',zoomout:'zoomin',drop:'up'};
function gradStops(c){const st=Array.isArray(c.gstops)&&c.gstops.length>=2?c.gstops:[{c:c.g1||'#ffe14a',p:0},{c:c.g2||'#ff5fa2',p:100}];return [...st].sort((a,b)=>a.p-b.p);}
function mixHex(a,b,f){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));try{const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,'0')).join('');}catch(e){return a;}}
function makeGrad(g,c,w,h){
  let gr;if(c.gtype==='radial')gr=g.createRadialGradient(0,0,0,0,0,Math.max(1,Math.hypot(w,h)/2));
  else{const a=(c.gang||0)*Math.PI/180,gx=Math.cos(a)*w/2,gy=Math.sin(a)*h/2;gr=g.createLinearGradient(-gx,-gy,gx,gy);}
  for(const s0 of gradStops(c))gr.addColorStop(clamp(s0.p/100,0,1),s0.c);return gr;
}
const fontCache=new Set();
function needFont(f,b,i,txt){const k=f+'|'+b+'|'+i+'|'+txt;if(fontCache.has(k))return;if(fontCache.size>4000)fontCache.clear();fontCache.add(k);
  try{document.fonts.load(`${i?'italic ':''}${b?800:500} 40px "${f}"`,txt||'가A').then(()=>layoutCache.clear(),()=>{});}catch(e){}}
const ANCH={tl:[1,1],tc:[0,1],tr:[-1,1],ml:[1,0],mc:[0,0],mr:[-1,0],bl:[1,-1],bc:[0,-1],br:[-1,-1]};
const layoutCache=new Map();
try{document.fonts.addEventListener('loadingdone',()=>layoutCache.clear());}catch(e){}
function textLayout(g,c,px,txt,sty,fontOf,maxW){
  maxW=maxW>0?Math.round(maxW):0;
  const key=[c.font,c.bold,px.toFixed(2),c.track,txt,sty?JSON.stringify(sty):'',document.fonts?document.fonts.status:'',maxW].join('\u0001');
  let L=layoutCache.get(key);if(L)return L;
  const lines=[];let cur={g:[],w:0},i=0;const base=fontOf(null);
  for(const ch of [...txt]){
    if(ch==='\n'){lines.push(cur);cur={g:[],w:0};i++;continue;}
    const st=sty?sty[i]:null;g.font=st?fontOf(st):base;const w=g.measureText(ch).width;
    cur.g.push({ch,s:st,x:cur.w,w});cur.w+=w;i++;
  }
  lines.push(cur);
  if(!sty){g.font=base;for(const l of lines){if(!l.g.length)continue;const full=g.measureText(l.g.map(G=>G.ch).join('')).width;const k2=full/(l.w||1);let x=0;for(const G of l.g){G.x=x;G.w*=k2;x+=G.w;}l.w=full;}}
  // 자동 줄바꿈: 화면 폭을 넘는 줄은 띄어쓰기에서(없으면 글자 사이에서) 나눕니다
  if(maxW>0&&lines.some(l=>l.w>maxW)){
    const out=[];
    for(const l of lines){
      if(l.w<=maxW||l.g.length<2){out.push(l);continue;}
      let rest=l.g;
      while(rest.length){
        const x0=rest[0].x;let end=rest.length;
        for(let j=0;j<rest.length;j++){if(rest[j].x+rest[j].w-x0>maxW&&j>0){end=j;break;}}
        if(end<rest.length){let sp=-1;for(let j=end;j>0;j--)if(rest[j].ch===' '){sp=j;break;}if(sp>0&&sp>end*.3)end=sp+1;}
        const part=rest.slice(0,end);rest=rest.slice(end);
        const px0=part[0].x,gl=part.map(G=>Object.assign({},G,{x:G.x-px0}));
        let w=0;for(let j=gl.length-1;j>=0;j--)if(gl[j].ch!==' '){w=gl[j].x+gl[j].w;break;}
        out.push({g:gl,w});
      }
    }
    lines.length=0;lines.push(...out);
  }
  let mx=1;if(sty)for(const st of sty)if(st&&st.s)mx=Math.max(mx,st.s);
  L={lines,mx};if(layoutCache.size>400)layoutCache.clear();layoutCache.set(key,L);return L;
}
function drawTextLocal(g,c,u,k,W0){
  const d=dur(c),st={a:1,dx:0,dy:0,sc:1,rot:0,blur:0,clip:1,chars:1,per:1};
  animMod(c.ain,c.ainD>0?clamp(u/c.ainD,0,1):1,k,st,W0);
  if(c.aout&&c.aout!=='none')animMod(OUT_MAP[c.aout]||c.aout,c.aoutD>0?clamp((d-u)/c.aoutD,0,1):1,k,st,W0);
  loopMod(c,u,k,st);
  const txt=c.text==null?'':String(c.text),chars=[...txt];
  const sty=Array.isArray(c.styles)&&c.styles.length===chars.length?c.styles:null;
  const px=c.size*k;
  const fontOf=s=>`${s&&s.i?'italic ':''}${(s&&s.b!=null?s.b:c.bold)?800:500} ${px*(s&&s.s||1)}px "${c.font}","Noto Sans KR",sans-serif`;
  needFont(c.font,c.bold,false,txt);
  if(sty)for(const s of sty)if(s&&(s.i||s.b!=null))needFont(c.font,s.b!=null?s.b:c.bold,!!s.i,txt);
  try{g.letterSpacing=(c.track*k).toFixed(1)+'px';}catch(e){}
  g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.miterLimit=2;
  const scNow=Math.max(.05,(+val(c,'scale',u)||100)/100);
  const LY=textLayout(g,c,px,txt,sty,fontOf,c.wrap===false||!(W0>0)?0:W0*(c.wrapW||90)/100/scNow),base=fontOf(null);
  const lh=px*c.lead*LY.mx,nL=LY.lines.length,bw=Math.max(1,...LY.lines.map(l=>l.w)),bh=lh*nL,pad=px*.38;
  const lines=LY.lines.map((l,i)=>({g:l.g,w:l.w,x:c.align==='left'?-bw/2:c.align==='right'?bw/2-l.w:-l.w/2,y:(i-(nL-1)/2)*lh}));
  const strokes=(c.strokes||[]).filter(s=>s.w>0),R=strokes.reduce((s,x)=>s+x.w,0)*k;
  const bx=-bw/2-pad,by=-bh/2-pad*.6,bW=bw+pad*2,bH=bh+pad*1.2;
  const an=ANCH[c.anchor]||ANCH.mc,ax=an[0]*bW/2,ay=an[1]*bH/2;
  g.globalAlpha*=st.a;g.translate(ax,ay);g.translate(st.dx,st.dy);g.rotate(st.rot);g.scale(st.sc,st.sc);
  if(c.skew)g.transform(1,0,-Math.tan(c.skew*Math.PI/180),1,0,0);
  if(st.blur>0.05){const f=g.filter&&g.filter!=='none'?g.filter+' ':'';g.filter=f+`blur(${st.blur.toFixed(1)}px)`;}
  if(st.clip<1){const x0=bx-R-40*k,ww=bW+2*R+80*k;g.beginPath();g.rect(x0,by-R-300*k,ww*st.clip,bH+2*R+600*k);g.clip();}
  const N=Math.max(1,chars.filter(ch=>ch!=='\n').length);
  const showN=st.chars<1?Math.ceil(st.chars*N):N;
  /* 물결: 글자 하나하나를 사인 곡선 위에 올리고 곡선 기울기만큼 돌려서, 글 전체가 물결처럼 휘어 흐르게 한다 */
  const bendOn=c.loop==='bend',bS=(c.loopS==null?100:+c.loopS)/100,bPh=bendOn?(u/Math.max(.15,+c.loopD||1.2))*Math.PI*2:0,bWl=px*4.5,bAmp=px*.22*bS;
  const bendAt=(cx,cy,fn)=>{const a=cx/bWl*Math.PI*2-bPh;g.save();g.translate(cx,cy+Math.sin(a)*bAmp);g.rotate(Math.atan(Math.cos(a)*bAmp*Math.PI*2/bWl));g.translate(-cx,-cy);fn();g.restore();};
  const whole=!bendOn&&!sty&&st.per>=1&&showN>=N;
  const paint=(g,shK)=>{
  if(c.bg){const ga=g.globalAlpha;g.globalAlpha=ga*c.bgo/100;g.fillStyle=c.bgc;g.beginPath();
    if(g.roundRect)g.roundRect(bx,by,bW,bH,Math.min(bH/2,(c.bgr||0)*k));else g.rect(bx,by,bW,bH);g.fill();g.globalAlpha=ga;}
  const each=whole?(fn=>{g.font=base;for(const l of lines){const t2=l.g.map(G=>G.ch).join('');if(t2)fn({ch:t2,s:null,w:l.w},l.x,l.y);}}):fn=>{let idx=0;for(const l of lines)for(const G of l.g){
    if(idx>=showN){idx++;continue;}let a=1,oy=0;
    if(st.per<1){const pi=clamp((st.per-(idx/N)*.6)/.4,0,1);if(pi<=0){idx++;continue;}a=pi;oy=(1-back(pi))*-40*k;}
    g.font=G.s?fontOf(G.s):base;
    const go=()=>{if(a<1){g.save();g.globalAlpha*=a;fn(G,l.x+G.x,l.y+oy);g.restore();}else fn(G,l.x+G.x,l.y+oy);};
    if(bendOn)bendAt(l.x+G.x+G.w/2,l.y,go);else go();idx++;}};
  let first=true;
  const shadowOn=()=>{if(c.sh&&first){g.shadowColor=rgba(c.shc,c.sho/100);g.shadowBlur=c.shb*k*shK;const a2=c.sha*Math.PI/180;
    g.shadowOffsetX=Math.cos(a2)*c.shd*k*shK;g.shadowOffsetY=Math.sin(a2)*c.shd*k*shK;}};
  const shadowOff=()=>{if(first){g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;first=false;}};
  if(c.ext&&c.extD>0){
    const ea=(c.extA==null?45:c.extA)*Math.PI/180,dep=c.extD*k,n=Math.min(120,Math.max(2,Math.ceil(dep/Math.max(.6,k*.9))));
    let r=0;for(const s0 of strokes)r+=s0.w;const ec=c.extC||'#1a1208',ec2=c.extC2||ec;
    for(let i=n;i>=1;i--){const f=i/n,ox=Math.cos(ea)*dep*f,oy=Math.sin(ea)*dep*f;
      const col=ec2===ec?ec:mixHex(ec,ec2,f);g.fillStyle=col;g.strokeStyle=col;g.lineWidth=2*r*k+1;
      if(i===n)shadowOn();
      each((G,x,y)=>{if(r>0)g.strokeText(G.ch,x+ox,y+oy);g.fillText(G.ch,x+ox,y+oy);});
      if(i===n)shadowOff();}
  }
  for(let i=strokes.length-1;i>=0;i--){
    let r=0;for(let j=0;j<=i;j++)r+=strokes[j].w;
    shadowOn();g.strokeStyle=strokes[i].c;g.lineWidth=2*r*k;each((G,x,y)=>g.strokeText(G.ch,x,y));shadowOff();
  }
  let baseFill=c.fill;
  if(c.grad)baseFill=makeGrad(g,c,bw,bh);
  shadowOn();
  each((G,x,y)=>{g.fillStyle=G.s&&G.s.c?G.s.c:baseFill;g.fillText(G.ch,x,y);
    if(G.s&&G.s.u){const fs=px*(G.s.s||1);g.fillRect(x,y+fs*.48,G.w,Math.max(1,fs*.07));}});
  if(c.band&&c.bandH>0){const bh2=px*.84,bt0=px*.42;
    each((G,x,y)=>{const top=y+bt0-bh2*clamp(c.bandH,0,100)/100;const ta=Math.tan((c.bandA||0)*Math.PI/180),xa=x-px,xb=x+G.w+px;g.save();g.beginPath();g.moveTo(xa,top+ta*xa);g.lineTo(xb,top+ta*xb);g.lineTo(xb,top+px*4);g.lineTo(xa,top+px*4);g.closePath();g.clip();
      g.fillStyle=c.bandC||'#9cc7f7';g.fillText(G.ch,x,y);g.restore();});}
  shadowOff();
  if(c.kara){
    const k0=c.k0!=null?c.k0:Math.min(.3,d*.1),k1=c.k1!=null?c.k1:Math.max(k0+.1,d-.3);
    const done=clamp((u-k0)/Math.max(.05,k1-k0),0,1)*Math.min(N,showN);let idx=0;
    for(const l of lines){
      const n=l.g.length,f=clamp(done-idx,0,n);idx+=n;if(f<=0)continue;
      if(whole){const whole2=Math.floor(f),fr=f-whole2,xw=f>=n?l.w+R*2+4:l.g[whole2].x+fr*l.g[whole2].w;
        g.save();g.beginPath();g.rect(l.x-R-2,l.y-lh,xw+R+2,lh*2);g.clip();g.fillStyle=c.karaC;g.font=base;g.fillText(l.g.map(G=>G.ch).join(''),l.x,l.y);g.restore();continue;}
      const wi=Math.floor(f),fr=f-wi,xw=f>=n?l.w+R*2+4:l.g[wi].x+fr*l.g[wi].w;
      g.save();g.beginPath();g.rect(l.x-R-2,l.y-lh,xw+R+2,lh*2);g.clip();g.fillStyle=c.karaC;
      for(const G of l.g){g.font=G.s?fontOf(G.s):base;g.fillText(G.ch,l.x+G.x,l.y);}g.restore();
    }
  }
  };
  paint(g,1);
  return [bW,bH,st.sc,ax,ay];
}

/* ================= 요소(바 · 도형 · 아이콘) ================= */
const ICONS2={
  heart:['하트','M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.8 4.2 7.3C19.5 16.4 12 21 12 21z'],
  star:['별','M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z'],
  like:['좋아요','M2 10h4v11H2zM8 21h9.2a2 2 0 0 0 2-1.6l1.6-7.5A2 2 0 0 0 18.8 9.5H14l.8-4.2a1.8 1.8 0 0 0-3.3-1.2L8 10z'],
  bell:['알림 종','M12 3a6 6 0 0 0-6 6v4.5L4 17h16l-2-3.5V9a6 6 0 0 0-6-6zM9.5 19a2.5 2.5 0 0 0 5 0z'],
  play:['재생 버튼','M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zm7 1.5v7l6-3.5z'],
  fire:['불꽃','M12 2c1 4-3 5.5-3 9.5A4.5 4.5 0 0 0 12 16a3 3 0 0 0 3-3c0-1.5-1-2.5-1-4 2.5 1.5 5 4.3 5 7.5A7 7 0 0 1 5 16.5C5 10 12 8 12 2z'],
  bolt:['번개','M13 2L4 14h7l-1 8 9-12h-7z'],
  crown:['왕관','M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z'],
  sparkle:['반짝','M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z'],
  smile:['웃는 얼굴','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.5 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM7 13.5h10a5 5 0 0 1-10 0z'],
  pin:['위치','M12 22s-7-7.6-7-13a7 7 0 0 1 14 0c0 5.4-7 13-7 13zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  chat:['말풍선','M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
  clock:['시계','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 4h2v6.2l4 2.4-1 1.7-5-3z'],
  camera:['카메라','M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
  music:['음표','M9 17.5A2.5 2.5 0 1 1 6.5 15c.9 0 1.7.3 2.5.8V5l11-2v12.5a2.5 2.5 0 1 1-2.5-2.5c.9 0 1.7.3 2.5.8V6.3L11 7.9v9.6z'],
  gift:['선물','M3 8h18v4H3zM5 13h14v8H5zM11 8h2v13h-2zM12 8S9.5 3.5 7.5 4.5 9.5 8 12 8zm0 0s2.5-4.5 4.5-3.5S14.5 8 12 8z'],
  check:['체크','M4 12.5l5 5L20 6.5',1],
  close:['엑스','M5 5l14 14M19 5L5 19',1],
  arrow:['화살표','M3 12h15M13 6l6 6-6 6',1],
  up:['위 화살표','M12 21V5M6 10l6-6 6 6',1],
  plus:['더하기','M12 4v16M4 12h16',1],
  search:['돋보기','M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21',1]};
const path2d={};const P2=k=>path2d[k]||(path2d[k]=new Path2D(ICONS2[k][1]));
const SHAPE_DEF={shape:'rect',w:600,h:120,fill:'#2fd5c5',grad:false,gstops:null,gang:0,gtype:'linear',rad:16,bw:0,bc:'#ffffff',
  bgc:'#ffffff',bgo:22,p0:0,p1:100,pdur:0,pease:true,icon:'heart',sh:false,shc:'#000000',sho:55,shb:14,shd:6,sha:90,ain:'none',ainD:.4,aout:'none',aoutD:.3,loop:'none',loopD:1.2,loopS:100,anchor:'mc'};
const SHAPE_STYLE=Object.keys(SHAPE_DEF);
function mkShape(tr,start,o){return Object.assign({id:uid(),kind:'shape',src:null,tr,start,in:0,out:4,speed:1},baseV(),clone(SHAPE_DEF),clone(o||{}));}
const ELEMS=[
  ['진행 바',{shape:'bar',w:1100,h:34,rad:99,grad:true,gstops:[{c:'#25f0d8',p:0},{c:'#4f7dff',p:100}],p0:0,p1:100,bgc:'#ffffff',bgo:22,y:88}],
  ['로딩 바 (반 차기)',{shape:'bar',w:800,h:22,rad:99,fill:'#ff3d6e',p0:0,p1:50,bgc:'#ffffff',bgo:25,y:85}],
  ['자막 배경 바',{shape:'rect',w:1920,h:150,rad:0,fill:'#000000',op:60,y:86,ain:'wipe',ainD:.35}],
  ['강조 밑줄',{shape:'rect',w:520,h:16,rad:99,fill:'#ffe14a',ain:'wipe',ainD:.4,y:60}],
  ['둥근 네모',{shape:'rect',w:560,h:300,rad:36,grad:true,gstops:[{c:'#ff5fa2',p:0},{c:'#ffb02e',p:100}],gang:45}],
  ['테두리 네모',{shape:'rect',w:560,h:300,rad:20,fill:'#000000',op:0,bw:10,bc:'#ffffff'}],
  ['원',{shape:'circle',w:300,h:300,grad:true,gtype:'radial',gstops:[{c:'#ffffff',p:0},{c:'#2fd5c5',p:60},{c:'#4f7dff',p:100}]}],
  ['선',{shape:'rect',w:900,h:8,rad:4,fill:'#ffffff'}],
  ...Object.entries(ICONS2).map(([k,v])=>[v[0],{shape:'icon',icon:k,w:180,h:180,fill:k==='heart'?'#ff3d6e':k==='play'?'#ff0033':k==='star'||k==='crown'?'#ffcc33':'#ffffff',ain:'pop',ainD:.35}])];
function drawShapeLocal(g,c,u,k,W0){
  const d=dur(c),st={a:1,dx:0,dy:0,sc:1,rot:0,blur:0,clip:1,chars:1,per:1};
  animMod(c.ain==='type'||c.ain==='char'?'fade':c.ain,c.ainD>0?clamp(u/c.ainD,0,1):1,k,st,W0);
  if(c.aout&&c.aout!=='none')animMod(OUT_MAP[c.aout]||c.aout,c.aoutD>0?clamp((d-u)/c.aoutD,0,1):1,k,st,W0);
  loopMod(c,u,k,st);
  const w=Math.max(1,c.w*k),h=Math.max(1,c.h*k),an=ANCH[c.anchor]||ANCH.mc,ax=an[0]*w/2,ay=an[1]*h/2;
  g.globalAlpha*=st.a;g.translate(ax,ay);g.translate(st.dx,st.dy);g.rotate(st.rot);g.scale(st.sc,st.sc);
  if(st.blur>0.05){const f=g.filter&&g.filter!=='none'?g.filter+' ':'';g.filter=f+`blur(${st.blur.toFixed(1)}px)`;}
  if(st.clip<1){g.beginPath();g.rect(-w/2-20,-h/2-20,(w+40)*st.clip,h+40);g.clip();}
  const fill=c.grad?makeGrad(g,c,w,h):c.fill;
  const sh=()=>{if(c.sh){g.shadowColor=rgba(c.shc,c.sho/100);g.shadowBlur=c.shb*k;const a2=c.sha*Math.PI/180;g.shadowOffsetX=Math.cos(a2)*c.shd*k;g.shadowOffsetY=Math.sin(a2)*c.shd*k;}};
  const noSh=()=>{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0;};
  const rr=(x,y,ww,hh,r)=>{g.beginPath();r=Math.min(r,hh/2,ww/2);if(g.roundRect)g.roundRect(x,y,ww,hh,Math.max(0,r));else g.rect(x,y,ww,hh);};
  const r=(c.rad||0)*k;
  if(c.shape==='bar'){
    rr(-w/2,-h/2,w,h,r);sh();g.fillStyle=rgba(c.bgc,c.bgo/100);g.fill();noSh();
    const span=c.pdur>0?c.pdur:Math.max(.1,d-.2);let pr=clamp(u/span,0,1);if(c.pease)pr=ease(pr);
    const v=clamp((c.p0+(c.p1-c.p0)*pr)/100,0,1);
    if(v>0){g.save();rr(-w/2,-h/2,w,h,r);g.clip();rr(-w/2,-h/2,w*v,h,r);g.fillStyle=fill;g.fill();g.restore();}
    if(c.bw>0){rr(-w/2,-h/2,w,h,r);g.lineWidth=c.bw*k;g.strokeStyle=c.bc;g.stroke();}
  }else if(c.shape==='icon'&&ICONS2[c.icon]){
    const sc=Math.min(w,h)/24;g.save();g.scale(sc*w/Math.min(w,h),sc*h/Math.min(w,h));g.translate(-12,-12);sh();
    if(ICONS2[c.icon][2]){g.lineCap='round';g.lineJoin='round';g.lineWidth=2.4;g.strokeStyle=fill;g.stroke(P2(c.icon));}
    else{g.fillStyle=fill;g.fill(P2(c.icon),'evenodd');}
    noSh();if(c.bw>0&&!ICONS2[c.icon][2]){g.lineWidth=c.bw*k/sc;g.strokeStyle=c.bc;g.lineJoin='round';g.stroke(P2(c.icon));}g.restore();
  }else{
    if(c.shape==='circle'){g.beginPath();g.ellipse(0,0,w/2,h/2,0,0,7);}else rr(-w/2,-h/2,w,h,r);
    sh();g.fillStyle=fill;g.fill();noSh();
    if(c.bw>0){g.lineWidth=c.bw*k;g.strokeStyle=c.bc;g.stroke();}
  }
  return [w,h,st.sc,ax,ay];
}
/* 숫자 세기: 정해진 시간 동안 1씩 올라간다 */
function cntText(c,v){const n=c.cnt;let x=Math.round(v);let s2=n.comma?x.toLocaleString('en-US'):String(x);if(n.pad>0)s2=s2.padStart(n.pad,'0');return (n.pre||'')+s2+(n.suf||'');}
function cntValue(c,u){const n=c.cnt,d=dur(c),t0=+n.delay||0,len=n.sec>0?+n.sec:Math.max(.1,d-t0-.3);let p=clamp((u-t0)/len,0,1);if(n.ease)p=ease(p);
  const from=+n.from||0,to=+n.to||0;return {vf:from+(to-from)*p,from,to,p};}
function drawCounter(g,c,u,k,W0){
  const {vf,from,to,p}=cntValue(c,u),dir=to>=from?1:-1,curv=dir>0?Math.floor(vf+1e-9):Math.ceil(vf-1e-9);
  const A=Object.assign({},c,{text:cntText(c,curv),styles:null,cnt:null});
  const frac=Math.abs(vf-curv),e=clamp((frac-.5)/.5,0,1);
  if(!c.cnt.roll||p>=1||e<=0)return drawTextLocal(g,A,u,k,W0);
  const px=c.size*k,lh=px*c.lead,an=ANCH[c.anchor]||ANCH.mc,ay=an[1]*(lh+px*.46)/2,R=(c.strokes||[]).reduce((s2,x)=>s2+x.w,0)*k,ee=ease(e);
  g.save();g.beginPath();g.rect(-W0*3,ay-lh*.5-R-4*k,W0*6,lh+2*R+8*k);g.clip();
  g.save();g.translate(0,-ee*lh);const r=drawTextLocal(g,A,u,k,W0);g.restore();
  g.save();g.translate(0,(1-ee)*lh);drawTextLocal(g,Object.assign({},A,{text:cntText(c,curv+dir)}),u,k,W0);g.restore();
  g.restore();return r;
}
function drawElem(g,c,u,k,W0){if(c.kind==='shape')return drawShapeLocal(g,c,u,k,W0);if(c.cnt&&c.cnt.on)return drawCounter(g,c,u,k,W0);return drawTextLocal(g,c,u,k,W0);}
/* ================= 그리기: 합성 ================= */
// 마지막으로 화면에 나온 영상 프레임을 보관한다. 영상이 잠깐 준비 안 된 순간에도 '방금 전 화면'이 나오므로 옛 장면이 번쩍이지 않는다.
/* ---- 튀는 프레임 거르기 ----
   OBS 등으로 녹화한 HEVC(B프레임) 영상은 Windows 브라우저 디코더가 가끔 순서를 어겨 "조금 뒤 장면"을 한두 장 먼저 내보냈다가 되돌아온다.
   재생 중에는 프레임을 두 장 늦게 보여 주면서, 바로 뒤 프레임이 직전 화면으로 되돌아가면 그 사이 프레임은 버린다. */
const DG={frames:0,drop:0,back:0,cost:0,off:false,copy:0,n:0};
let sgc=null,sgx=null;const SGW=32,SGH=18,SGN=SGW*SGH;
function frameSig(src){
  if(!sgc){sgc=document.createElement('canvas');sgc.width=SGW;sgc.height=SGH;sgx=sgc.getContext('2d',{willReadFrequently:true});}
  sgx.drawImage(src,0,0,SGW,SGH);const d=sgx.getImageData(0,0,SGW,SGH).data,o=new Uint8Array(SGN);
  for(let i=0;i<SGN;i++)o[i]=(d[i*4]*3+d[i*4+1]*6+d[i*4+2])/10;return o;}
function sigD(a,b){let x=0;for(let i=0;i<SGN;i++)x+=Math.abs(a[i]-b[i]);return x/SGN;}
function fcNew(m,cw,ch){const c=(m.pool&&m.pool.pop())||document.createElement('canvas');if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}return c;}
function fcShow(m,p){if(m.fc&&m.fc!==p.cv){(m.pool=m.pool||[]).push(m.fc);if(m.pool.length>4)m.pool.shift();}
  m.fc=p.cv;m.fg=null;m.ft=p.mt;m.fw=p.vw;m.fh=p.vh;m.fq=p.q;m.lsig=p.sig;}
function pumpQ(m,flush){
  const q=m.q;if(!q||!q.length)return;
  if(flush){const p=q[q.length-1];for(let i=0;i<q.length-1;i++)(m.pool=m.pool||[]).push(q[i].cv);q.length=0;fcShow(m,p);return;}
  while(q.length>=3){const p=q.shift();
    if(m.lsig&&p.sig){const d0=sigD(m.lsig,p.sig);
      if(d0>1.5&&Math.min(sigD(m.lsig,q[0].sig),sigD(m.lsig,q[1].sig))<d0*.45){DG.drop++;(m.pool=m.pool||[]).push(p.cv);continue;}}
    fcShow(m,p);}
}
function cacheFrame(m,mt,queued){
  const el=m.el,vw=el.videoWidth,vh=el.videoHeight;if(!vw||el.readyState<2)return;const q=Math.min(1,1280/vw);
  const cw=Math.round(vw*q),ch=Math.round(vh*q),cvn=fcNew(m,cw,ch);
  /* 영상 프레임은 반드시 그 자리에서 메모리로 복사한다(willReadFrequently = CPU 캔버스).
     GPU 캔버스에 그리면 실제 복사가 나중으로 미뤄지는데, Windows 하드웨어 디코더는 그 사이 같은 버퍼에 다음 장면을 풀어 버려
     "조금 뒤 장면"이 한 장씩 끼어든다. 즉시 복사하면 그 틈이 없다. */
  if(queued&&DG.copy>12&&(m.sk=!m.sk)){(m.pool=m.pool||[]).push(cvn);return;}   // 복사가 너무 느린 컴퓨터(4K 등)는 한 장씩 건너뛴다
  const c0=performance.now();
  try{cvn.getContext('2d',{willReadFrequently:true}).drawImage(el,0,0,cw,ch);}catch(e){(m.pool=m.pool||[]).push(cvn);return;}
  DG.copy=DG.copy*.97+(performance.now()-c0)*.03;DG.n++;
  const p={cv:cvn,mt:mt==null?el.currentTime:mt,vw,vh,q,sig:null};
  if(queued&&!DG.off){
    const a=performance.now();try{p.sig=frameSig(cvn);}catch(e){DG.off=true;}
    DG.cost=DG.cost*.97+(performance.now()-a)*.03;DG.frames++;if(DG.frames>240&&DG.cost>6)DG.off=true;   // 너무 느린 컴퓨터에서는 끈다
    if(m.lmt!=null&&p.mt<m.lmt-1e-4&&m.lmt-p.mt<.5)DG.back++;m.lmt=p.mt;
    if(p.sig){(m.q=m.q||[]).push(p);m.qAt=a;pumpQ(m,false);return;}
  }
  if(m.q&&m.q.length){for(const x of m.q)(m.pool=m.pool||[]).push(x.cv);m.q.length=0;}
  m.lmt=null;fcShow(m,p);m.lsig=null;
}
function frameOf(c){
  const s=S[c.src];if(!s||s.offline)return null;
  if(fastExp&&c.kind==='video'){const f=expF.get(c.id);return f?[f.src,f.w,f.h,1]:null;}
  if(c.kind==='video'){const m=mediaFor(c);if(!m)return null;const el=m.el,ok=el.readyState>=2&&el.videoWidth&&!el.seeking;
    // 보관해 둔 프레임이 지금 나와야 할 장면에서 멀면(다른 장면) 절대 쓰지 않는다
    const near=x=>m.want==null||Math.abs(x-m.want)<=.75;
    if(exporting&&!m.rv){if(ok)return [el,el.videoWidth,el.videoHeight,1];}
    else if(m.rv){
      if(m.q&&m.q.length&&(el.paused||performance.now()-m.qAt>90))pumpQ(m,true);   // 멈췄거나 새 프레임이 안 오면 기다리지 않고 바로 보여 준다
      // 멈춘 상태에서 위치를 옮기면 브라우저가 새 프레임을 알려 주지 않을 때가 있다 → 영상에서 직접 받아 온다(옛 장면이 남지 않게)
      if(ok&&el.paused&&m.want!=null&&Math.abs(el.currentTime-m.want)<=.05&&(m.ft==null||Math.abs(m.ft-el.currentTime)>.02))cacheFrame(m,el.currentTime);
      if(m.ft!=null&&near(m.ft)){trackLast.set(c.tr,{m,ft:m.ft});m.shown=m.ft;return [m.fc,m.fw,m.fh,m.fq];}
      if(ok&&near(el.currentTime)&&m.ft==null){cacheFrame(m);if(m.ft!=null){trackLast.set(c.tr,{m,ft:m.ft});return [m.fc,m.fw,m.fh,m.fq];}}}
    else if(ok&&near(el.currentTime)){cacheFrame(m);return [el,el.videoWidth,el.videoHeight,1];}
    waitingVid=true;m.shown=null;
    // 아직 준비가 안 됐으면 이 트랙에 방금까지 나오던 화면을 그대로 둔다(옛 장면이 번쩍이지 않게)
    const tl=trackLast.get(c.tr);
    if(tl&&tl.m.fc&&tl.m.ft!=null&&(tl.m===m?true:Math.abs(tl.m.ft-tl.ft)<1))return [tl.m.fc,tl.m.fw,tl.m.fh,tl.m.fq];
    if(m.ft==null&&ok&&m.want==null)return [el,el.videoWidth,el.videoHeight,1];
    if(s.thumb&&s.w){if(!s.thImg){s.thImg=new Image();s.thImg.src=shortUrl(s.thumb);}
      const ti=s.thImg;if(ti.complete&&ti.naturalWidth)return [ti,s.w,s.h,ti.naturalWidth/s.w];}
    return null;}
  if(c.kind==='image'&&s.img)return [s.img,s.w,s.h];return null;
}
const boxes=new Map(),lastFrames=new Map(),trackLast=new Map();let waitingVid=false,waitSince=0;
function outer(g,o){
  if(o.clipW!=null){g.beginPath();g.rect(0,0,o.clipW,H);g.clip();}
  if(o.clipR!=null){g.beginPath();g.arc(W/2,H/2,Math.max(0,o.clipR),0,7);g.clip();}
  g.translate(o.dx||0,o.dy||0);
}
/* ---- 마스크: 영상·사진을 원·사각형·글자 모양으로 오려 보이기 ---- */
const MASK_DEF={type:'none',mx:0,my:0,mw:60,mh:60,round:30,feather:0,inv:false,text:'TEXT',size:60,font:'Black Han Sans',bold:true};
let mcv=null,mctx=null;
function applyMask(g,c,bw,bh){
  const m=Object.assign({},MASK_DEF,c.mask);if(!(bw>0&&bh>0))return;
  if(!mcv){mcv=document.createElement('canvas');mctx=mcv.getContext('2d');}
  if(mcv.width!==oc.width||mcv.height!==oc.height){mcv.width=oc.width;mcv.height=oc.height;}
  const T=g.getTransform();mctx.setTransform(1,0,0,1,0,0);mctx.clearRect(0,0,mcv.width,mcv.height);mctx.setTransform(T);
  mctx.filter=m.feather>0?`blur(${(m.feather*.6*Q).toFixed(1)}px)`:'none';mctx.fillStyle='#000';
  const cx=m.mx/100*bw,cy=m.my/100*bh;mctx.beginPath();
  if(m.type==='circle'){const r=Math.min(bw,bh)*m.mw/200;mctx.arc(cx,cy,Math.max(0,r),0,7);mctx.fill();}
  else if(m.type==='ellipse'){mctx.ellipse(cx,cy,Math.max(.1,bw*m.mw/200),Math.max(.1,bh*m.mh/200),0,0,7);mctx.fill();}
  else if(m.type==='rect'||m.type==='round'){const w=bw*m.mw/100,hh=bh*m.mh/100,r=m.type==='round'?Math.min(w,hh)/2*m.round/100:0;
    if(mctx.roundRect)mctx.roundRect(cx-w/2,cy-hh/2,w,hh,r);else mctx.rect(cx-w/2,cy-hh/2,w,hh);mctx.fill();}
  else if(m.type==='text'){const px=bh*m.size/100;needFont(m.font,m.bold,false,m.text);mctx.font=`${m.bold?800:500} ${px}px "${m.font}","Noto Sans KR",sans-serif`;
    mctx.textAlign='center';mctx.textBaseline='middle';const ls=String(m.text||'').split('\n');
    ls.forEach((l,i)=>mctx.fillText(l,cx,cy+(i-(ls.length-1)/2)*px*1.15));}
  g.save();g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.globalCompositeOperation=m.inv?'destination-out':'destination-in';g.drawImage(mcv,0,0);g.restore();
}
let bgc=null,bgx=null,noOv=false;
function drawBody(c,u,alpha,o){
  o=o||{};const L=c.lum,ov=!isGfx(c)&&(L.temp||L.tint||L.vig),mk=!isGfx(c)&&c.mask&&c.mask.type&&c.mask.type!=='none',off=ov||mk,g=off?octx:ctx;
  if(off){octx.setTransform(Q,0,0,Q,0,0);octx.globalCompositeOperation='source-over';octx.globalAlpha=1;octx.filter='none';octx.clearRect(0,0,W,H);}
  g.save();
  if(!off){outer(g,o);g.globalAlpha=alpha;}
  if(c.bgb>0&&(c.kind==='video'||c.kind==='image')){const f0=frameOf(c);if(f0){
    const[s0,sw0,sh0,q00]=f0,q1=q00||1;if(!bgc){bgc=document.createElement('canvas');bgx=bgc.getContext('2d');}
    const bw0=192,bh0=Math.max(2,Math.round(192*H/W));if(bgc.width!==bw0||bgc.height!==bh0){bgc.width=bw0;bgc.height=bh0;}
    const kk=Math.max(bw0/sw0,bh0/sh0);bgx.save();bgx.filter=`blur(${(c.bgb/100*5).toFixed(1)}px)`;
    try{bgx.drawImage(s0,0,0,sw0*q1,sh0*q1,(bw0-sw0*kk)/2,(bh0-sh0*kk)/2,sw0*kk,sh0*kk);}catch(e){}bgx.restore();
    g.save();g.filter='none';g.imageSmoothingEnabled=true;g.drawImage(bgc,-W*.02,-H*.02,W*1.04,H*1.04);g.fillStyle='#0000004d';g.fillRect(0,0,W,H);g.restore();}}
  try{g.filter=isGfx(c)?((o.blur||c.fx.blur)?`blur(${((o.blur||0)+(c.fx.blur||0)*H/720).toFixed(1)}px)`:'none'):filterStr(c,o.blur);}catch(e){}
  const sc=val(c,'scale',u)/100*(o.zm||1),cx=W*val(c,'x',u)/100,cy=H*val(c,'y',u)/100;
  g.translate(cx,cy);g.rotate(val(c,'rot',u)*Math.PI/180+(o.rot||0));g.scale(sc*(c.fx.flip?-1:1),sc);
  let bw=W,bh=H,ts=1,ax=0,ay=0;
  const anc=ANCH[c.anchor]||ANCH.mc;
  if(isGfx(c)){[bw,bh,ts,ax,ay]=drawElem(g,c,u,H/1080,W);}
  else if(c.kind==='sample'&&S[c.src]){ax=anc[0]*W/2;ay=anc[1]*H/2;g.translate(ax-W/2,ay-H/2);drawSample(g,S[c.src],c.in+u*c.speed);}
  else{
    const f=frameOf(c);
    if(f){const[src,sw,sh,q0]=f,q=q0||1,k=c.fit==='cover'?Math.max(W/sw,H/sh):c.fit==='none'?1:Math.min(W/sw,H/sh),X=c.fx;
      ax=anc[0]*sw*k/2;ay=anc[1]*sh*k/2;g.translate(ax,ay);
      const sx=sw*X.cl/100,sy=sh*X.ct/100,sw2=sw*(1-(X.cl+X.cr)/100),sh2=sh*(1-(X.ct+X.cb)/100);
      if(sw2>1&&sh2>1){try{g.drawImage(src,sx*q,sy*q,sw2*q,sh2*q,(-sw/2+sx)*k,(-sh/2+sy)*k,sw2*k,sh2*k);}catch(e){}}
      bw=sw*k;bh=sh*k;}
    else if(S[c.src]&&S[c.src].offline){g.filter='none';g.fillStyle='#3a1418';g.fillRect(-W/2,-H/2,W,H);g.fillStyle='#ff9c9c';
      g.font=`600 ${Math.round(H*.045)}px "IBM Plex Sans KR",sans-serif`;g.textAlign='center';g.textBaseline='middle';
      g.fillText('미디어 오프라인 · '+S[c.src].name,0,0);}
  }
  if(mk)applyMask(g,c,bw,bh);
  g.restore();
  if(off){if(ov){octx.globalCompositeOperation='source-atop';overlays(octx,L,1);}octx.globalCompositeOperation='source-over';
    ctx.save();outer(ctx,o);ctx.globalAlpha=alpha;ctx.drawImage(oc,0,0,W,H);ctx.restore();}
  if(!o.noBox){const s2=sc*ts;boxes.set(c.id,{x:cx+(ax-bw/2)*s2,y:cy+(ay-bh/2)*s2,w:bw*s2,h:bh*s2});}
}
/* ================= 트랙 효과 (매드무비용): 타임라인에 클립처럼 놓으면 그 구간 동안 아래 트랙의 화면 전체에 걸린다 =================
   효과 함수는 (g, 아래 화면 그림, 너비, 높이, 진행 0~1, 지난 시간, 길이, 세기, 색, 주기)를 받는다. 미리보기 카드와 실제 화면이 같은 함수를 쓴다. */
const tfxR=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const tfxTmp=document.createElement('canvas'),tfxTc=tfxTmp.getContext('2d');let tfxNoise=null;
function tfxGrain(){if(tfxNoise)return tfxNoise;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),im=g.createImageData(256,256);
  for(let i=0;i<im.data.length;i+=4){const v=Math.floor(tfxR(i*.37)*255);im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}g.putImageData(im,0,0);return tfxNoise=c;}
const tfxFill=(g,w,hh,col,a)=>{if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.fillStyle=col;g.fillRect(0,0,w,hh);g.restore();};
const tfxRedraw=(g,sn,w,hh,dx,dy,sc,rot,flt)=>{g.save();g.fillStyle='#000';g.fillRect(0,0,w,hh);g.translate(w/2+dx,hh/2+dy);if(rot)g.rotate(rot);g.scale(sc,sc);if(flt){try{g.filter=flt;}catch(e){}}g.drawImage(sn,-w/2,-hh/2,w,hh);g.restore();};
const TFX=[
 ['flashW','화이트 플래시 (번쩍 → 사라짐)',.6,(g,sn,w,hh,p,u,d,S)=>{const k=(1-p)*(1-p);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,k*.6*S);try{g.filter=`blur(${(hh*.02).toFixed(1)}px)`;}catch(e){}g.drawImage(sn,0,0,w,hh);g.restore();tfxFill(g,w,hh,'#fff',k*S);}],
 ['flashIO','화이트 인·아웃 (밝아졌다 돌아옴)',.8,(g,sn,w,hh,p,u,d,S)=>tfxFill(g,w,hh,'#fff',Math.pow(Math.sin(Math.PI*p),1.5)*S)],
 ['flashB','블랙 플래시 (암전 → 돌아옴)',.5,(g,sn,w,hh,p,u,d,S)=>tfxFill(g,w,hh,'#000',(1-p)*(1-p)*S)],
 ['dark','암전 인·아웃',1,(g,sn,w,hh,p,u,d,S)=>tfxFill(g,w,hh,'#000',Math.pow(Math.sin(Math.PI*p),1.2)*S)],
 ['flashC','컬러 플래시',.6,(g,sn,w,hh,p,u,d,S,col)=>{g.save();g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,(1-p)*(1-p)*S);g.fillStyle=col;g.fillRect(0,0,w,hh);g.restore();}],
 ['strobe','스트로브 (번쩍번쩍)',1,(g,sn,w,hh,p,u,d,S,col,per)=>{const f=Math.floor(u/Math.max(.03,per/2));if(f%2===0)tfxFill(g,w,hh,'#fff',(1-p*.7)*.85*S);}],
 ['glow','글로우 (빛 번짐)',1.2,(g,sn,w,hh,p,u,d,S)=>{const k=Math.sin(Math.PI*Math.min(1,p*1.4))*(1-p*.3);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,k*.75*S);try{g.filter=`blur(${(hh*.035).toFixed(1)}px) brightness(1.2)`;}catch(e){}g.drawImage(sn,0,0,w,hh);g.restore();}],
 ['impact','임팩트 프레임 (반전 번쩍)',.45,(g,sn,w,hh,p,u,d,S)=>{if(u<.1){tfxRedraw(g,sn,w,hh,0,0,1.04,0,'invert(1) contrast(1.6) grayscale(1)');}else{const q=(p-.22)/.78;tfxRedraw(g,sn,w,hh,0,0,1+.04*(1-q),0,null);tfxFill(g,w,hh,'#fff',(1-q)*(1-q)*S);}}],
 ['shake','화면 흔들림 (충격)',.6,(g,sn,w,hh,p,u,d,S)=>{const k=(1-p)*(1-p)*S,f=Math.floor(u*60);tfxRedraw(g,sn,w,hh,(tfxR(f)-.5)*w*.05*k,(tfxR(f+91)-.5)*hh*.06*k,1+.06*Math.min(1,k),(tfxR(f+37)-.5)*.03*k,null);}],
 ['shakeLong','지진 (계속 흔들림)',2,(g,sn,w,hh,p,u,d,S)=>{const k=Math.min(1,p*6,(1-p)*6)*S,f=Math.floor(u*60);tfxRedraw(g,sn,w,hh,(tfxR(f)-.5)*w*.025*k,(tfxR(f+91)-.5)*hh*.03*k,1+.04*Math.min(1,k),0,null);}],
 ['zoomP','줌 펀치 (확 당겼다 돌아옴)',.5,(g,sn,w,hh,p,u,d,S)=>{const k=1-ease(p);tfxRedraw(g,sn,w,hh,0,0,1+.28*k*S,0,k>.05?`blur(${(k*hh*.006).toFixed(1)}px)`:null);}],
 ['zoomIn','서서히 줌 인',3,(g,sn,w,hh,p,u,d,S)=>tfxRedraw(g,sn,w,hh,0,0,1+.16*p*S,0,null)],
 ['zoomOut','서서히 줌 아웃',3,(g,sn,w,hh,p,u,d,S)=>tfxRedraw(g,sn,w,hh,0,0,1+.16*(1-p)*S,0,null)],
 ['pulse','비트 펄스 (쿵 · 쿵)',2,(g,sn,w,hh,p,u,d,S,col,per)=>{const b=(u%per)/per,k=Math.exp(-b*6);tfxRedraw(g,sn,w,hh,0,0,1+.07*k*S,0,null);tfxFill(g,w,hh,'#fff',k*.18*S);}],
 ['spinIn','회전 줌 (빙글 → 정지)',.6,(g,sn,w,hh,p,u,d,S)=>{const k=1-ease(p);tfxRedraw(g,sn,w,hh,0,0,1+.5*k*S,-k*.5*S,k>.05?`blur(${(k*hh*.008).toFixed(1)}px)`:null);}],
 ['rgb','RGB 분리 (색수차)',.7,(g,sn,w,hh,p,u,d,S)=>{const k=(1-p)*S,o=w*.018*k+w*.004*Math.sin(u*40)*k;
    if(tfxTmp.width!==sn.width||tfxTmp.height!==sn.height){tfxTmp.width=sn.width;tfxTmp.height=sn.height;}
    g.save();g.fillStyle='#000';g.fillRect(0,0,w,hh);g.globalCompositeOperation='lighter';
    for(const[c2,dx]of [['#ff0000',-o],['#00ff00',0],['#0000ff',o]]){tfxTc.globalCompositeOperation='source-over';tfxTc.drawImage(sn,0,0,tfxTmp.width,tfxTmp.height);tfxTc.globalCompositeOperation='multiply';tfxTc.fillStyle=c2;tfxTc.fillRect(0,0,tfxTmp.width,tfxTmp.height);g.drawImage(tfxTmp,dx,0,w,hh);}
    g.restore();}],
 ['glitch','글리치 (화면 깨짐)',.6,(g,sn,w,hh,p,u,d,S)=>{const f=Math.floor(u*18),k=Math.min(1,(1-p)*1.6)*S,n=9;
    for(let i=0;i<n;i++){if(tfxR(f*13+i)>.55*k+.1&&k<1.4)continue;const y=tfxR(f*7+i*3)*hh,bh=hh*(.03+tfxR(f+i*17)*.1),dx=(tfxR(f*5+i)-.5)*w*.14*k,sy=y/hh*sn.height,sh=bh/hh*sn.height;
      g.drawImage(sn,0,sy,sn.width,sh,dx,y,w,bh);}
    g.save();g.globalCompositeOperation='screen';g.globalAlpha=.35*Math.min(1,k);g.fillStyle=tfxR(f)>.5?'#00e5ff':'#ff2bd6';g.fillRect(0,tfxR(f*3)*hh,w,hh*.06);g.restore();}],
 ['blurP','블러 펀치 (흐렸다 선명)',.6,(g,sn,w,hh,p,u,d,S)=>{const k=(1-ease(p))*S;if(k>.02)tfxRedraw(g,sn,w,hh,0,0,1+.03*k,0,`blur(${(k*hh*.035).toFixed(1)}px)`);}],
 ['bw','흑백 (구간 동안)',2,(g,sn,w,hh,p,u,d,S)=>{const k=Math.min(1,p*8,(1-p)*8)*Math.min(1,S);tfxRedraw(g,sn,w,hh,0,0,1,0,`grayscale(${k.toFixed(2)}) contrast(${(1+.15*k).toFixed(2)})`);}],
 ['invert','반전 (구간 동안)',.4,(g,sn,w,hh,p,u,d,S)=>tfxRedraw(g,sn,w,hh,0,0,1,0,'invert(1)')],
 ['vign','비네트 (가장자리 어둡게)',3,(g,sn,w,hh,p,u,d,S)=>{const k=Math.min(1,p*5,(1-p)*5)*S,gr=g.createRadialGradient(w/2,hh/2,Math.min(w,hh)*.25,w/2,hh/2,Math.hypot(w,hh)*.6);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${Math.min(1,.85*k).toFixed(2)})`);g.save();g.fillStyle=gr;g.fillRect(0,0,w,hh);g.restore();}],
 ['letter','시네마 레터박스 (위아래 검은 띠)',4,(g,sn,w,hh,p,u,d,S)=>{const k=ease(Math.min(1,u/.4,(d-u)/.4)),bh=hh*.12*k*Math.min(1.5,S);g.save();g.fillStyle='#000';g.fillRect(0,0,w,bh);g.fillRect(0,hh-bh,w,bh);g.restore();}],
 ['leak','빛샘 (라이트 릭)',1.5,(g,sn,w,hh,p,u,d,S,col)=>{const k=Math.sin(Math.PI*p)*S,x=w*(-.2+1.4*p),gr=g.createRadialGradient(x,hh*.35,0,x,hh*.35,w*.55);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,k*.9);g.fillStyle=gr;g.fillRect(0,0,w,hh);g.restore();}],
 ['lines','집중선 (스피드 라인)',1,(g,sn,w,hh,p,u,d,S)=>{const f=Math.floor(u*24),k=Math.min(1,p*8,(1-p)*5)*S,R=Math.hypot(w,hh)/2;g.save();g.translate(w/2,hh/2);g.fillStyle='#fff';g.globalAlpha=Math.min(1,.85*k);
    for(let i=0;i<46;i++){const a=tfxR(f*3+i)*Math.PI*2,r0=R*(.42+tfxR(f+i*7)*.3),wd=.006+tfxR(f*11+i)*.02;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.lineTo(Math.cos(a-wd)*R*1.1,Math.sin(a-wd)*R*1.1);g.lineTo(Math.cos(a+wd)*R*1.1,Math.sin(a+wd)*R*1.1);g.fill();}
    g.restore();}],
 ['shock','충격파 링',.7,(g,sn,w,hh,p,u,d,S)=>{const e=ease(p),r=Math.hypot(w,hh)*.6*e;g.save();g.globalAlpha=Math.min(1,(1-p)*S);g.strokeStyle='#fff';g.lineWidth=hh*.05*(1-p)+1;try{g.filter=`blur(${(hh*.004).toFixed(1)}px)`;}catch(e2){}g.beginPath();g.arc(w/2,hh/2,r,0,7);g.stroke();g.restore();tfxFill(g,w,hh,'#fff',Math.max(0,.5-p*3)*S);}],
 ['grain','필름 노이즈 (그레인)',3,(g,sn,w,hh,p,u,d,S)=>{const f=Math.floor(u*24),n=tfxGrain(),sz=Math.max(128,hh*.45);g.save();g.globalCompositeOperation='overlay';g.globalAlpha=Math.min(1,.38*S);
    const ox=-tfxR(f)*sz,oy=-tfxR(f+5)*sz;for(let y=oy;y<hh;y+=sz)for(let x=ox;x<w;x+=sz)g.drawImage(n,x,y,sz,sz);g.restore();}],
 ['scan','스캔라인 (CRT · VHS)',3,(g,sn,w,hh,p,u,d,S)=>{g.save();g.fillStyle='#000';g.globalAlpha=Math.min(1,.28*S);const st=Math.max(2,Math.round(hh/160));for(let y=0;y<hh;y+=st*2)g.fillRect(0,y,w,st);
    g.globalAlpha=Math.min(1,.12*S);g.fillStyle='#fff';const by=((u*.35)%1.2-.1)*hh;g.fillRect(0,by,w,hh*.07);g.restore();}],
];
const TFX_BY=Object.fromEntries(TFX.map(x=>[x[0],x]));
const TFX_COL=new Set(['flashC','leak']),TFX_PER=new Set(['strobe','pulse']);
function tfxDraw(c,u,d,a){
  const f=TFX_BY[c.fxk];if(!f)return;
  if(oc2.width!==cv.width||oc2.height!==cv.height){oc2.width=cv.width;oc2.height=cv.height;}
  o2ctx.setTransform(1,0,0,1,0,0);o2ctx.clearRect(0,0,oc2.width,oc2.height);o2ctx.drawImage(cv,0,0);
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
  try{f[3](ctx,oc2,W,H,clamp(u/Math.max(.001,d),0,1),u,d,(c.fxS==null?100:c.fxS)/100*a,c.fxC||'#ffffff',clamp(c.fxP||.5,.06,4));}catch(e){}
  ctx.restore();
}
function tfxPreview(k){const f=TFX_BY[k],d=Math.min(f[2],2.2);
  return (g,w,hh,now)=>{const sn=mockPic(0),cyc=d+.7,u=now%cyc;g.drawImage(sn,0,0,w,hh);if(u>=d)return;g.save();try{f[3](g,sn,w,hh,u/d,u,d,1,k==='leak'?'#ffb45e':'#3d8bff',.5);}catch(e){}g.restore();};}
function addTrackFx(k){
  const f=TFX_BY[k];if(!f||!cur)return;pushHistory();
  let tr=freeTrack(VT.slice(1),t,t+f[2]);if(!tr){if(VT.length<20){P.nv=VT.length+1;syncTracks();tr=VT[VT.length-1];}else tr=VT[VT.length-1];}
  const c=mkClip('adj',tr,t);c.out=f[2];c.fxk=k;c.fxS=100;c.fxC=k==='leak'?'#ffb45e':k==='flashC'?'#3d8bff':'#ffffff';c.fxP=.5;
  P.clips.push(c);selectOnly(c.id);refresh(true);draw();
  toast(`'${f[1].split(' (')[0]}' 효과를 ${tr}에 넣었습니다. 아래 트랙의 화면에 걸립니다. 끝을 끌어 길이를 바꾸세요.`);
}
function prevTouch(c){return P.clips.find(p=>p.tr===c.tr&&p!==c&&p.kind!=='adj'&&Math.abs(end(p)-c.start)<2e-3)||null;}
const TRANS=[['dissolve','교차 디졸브'],['dip','검정으로 페이드'],['white','흰색으로 페이드'],['push','밀어내기'],['slideup','위로 밀기'],
  ['wipe','닦아내기'],['iris','원형 열기'],['zoom','확대 디졸브'],['blur','흐림 디졸브'],['spin','회전']];
function drawClip(c,u){
  const d=dur(c),ti=c.tin,to=c.tout,o={};let a=val(c,'op',u)/100,black=0,white=0;
  if(c.kind==='adj'&&c.fxk){tfxDraw(c,u,d,a);return;}
  if(c.kind==='adj'){
    if(ti&&u<ti.dur)a*=u/ti.dur;if(to&&d-u<to.dur)a*=(d-u)/to.dur;
    o2ctx.setTransform(1,0,0,1,0,0);o2ctx.clearRect(0,0,oc2.width,oc2.height);o2ctx.drawImage(cv,0,0);
    ctx.save();ctx.globalAlpha=a;try{ctx.filter=filterStr(c);}catch(e){}ctx.drawImage(oc2,0,0,W,H);ctx.restore();
    ctx.save();overlays(ctx,c.lum,a);ctx.restore();return;
  }
  if(ti&&u<ti.dur){
    const p=u/ti.dur,e=ease(p),pv=HOLD_OK.has(ti.type)?prevTouch(c):null,pu=pv?dur(pv)-.02:0,pa=pv?val(pv,'op',pu)/100:0;
    switch(ti.type){
      case 'dissolve':if(pv)drawBody(pv,pu,pa,{noBox:1});a*=p;break;
      case 'dip':black=1-p;break;
      case 'white':white=1-p;break;
      case 'push':if(pv)drawBody(pv,pu,pa,{dx:-e*W,noBox:1});o.dx=(1-e)*W;break;
      case 'slideup':if(pv)drawBody(pv,pu,pa,{dy:-e*H,noBox:1});o.dy=(1-e)*H;break;
      case 'wipe':if(pv)drawBody(pv,pu,pa,{noBox:1});o.clipW=p*W;break;
      case 'iris':if(pv)drawBody(pv,pu,pa,{noBox:1});o.clipR=e*Math.hypot(W,H)/2;break;
      case 'zoom':if(pv)drawBody(pv,pu,pa*(1-p),{noBox:1,zm:1+.35*p});a*=p;o.zm=1.35-.35*e;break;
      case 'blur':if(pv)drawBody(pv,pu,pa,{noBox:1,blur:p*24*H/720});a*=p;o.blur=(1-p)*24*H/720;break;
      case 'spin':if(pv)drawBody(pv,pu,pa,{noBox:1});a*=Math.min(1,p*2);o.rot=(1-e)*-Math.PI/2;o.zm=.3+.7*e;break;
    }
  }
  if(to&&d-u<to.dur){const p=(d-u)/to.dur;if(to.type==='dip')black=Math.max(black,1-p);else if(to.type==='white')white=Math.max(white,1-p);else a*=p;}
  if(c.id===editId)a=0;
  if((c.kind==='video'||c.kind==='image')&&((c.ain&&c.ain!=='none')||(c.aout&&c.aout!=='none')||(c.loop&&c.loop!=='none'))){
    // 영상·사진 클립의 등장·퇴장·반복 애니메이션 (자막과 같은 움직임을 화면 크기에 맞춰 적용)
    const st={a:1,dx:0,dy:0,sc:1,rot:0,blur:0,clip:1,chars:1,per:1},k=H/1080*3,aD=c.ainD||.5,oD=c.aoutD||.5;
    if(c.ain&&c.ain!=='none')animMod(c.ain,clamp(u/aD,0,1),k,st,W);
    if(c.aout&&c.aout!=='none')animMod(OUT_MAP[c.aout]||c.aout,clamp((d-u)/oD,0,1),k,st,W);
    loopMod(c,u,k/3,st);
    o.dx=(o.dx||0)+st.dx;o.dy=(o.dy||0)+st.dy;o.zm=(o.zm||1)*st.sc;o.rot=(o.rot||0)+st.rot;a*=clamp(st.a,0,1);
    if(st.blur>0)o.blur=(o.blur||0)+st.blur/3;if(st.clip<1)o.clipW=Math.min(o.clipW==null?W:o.clipW,st.clip*W);}
  drawBody(c,u,a,o);
  if(black>0){ctx.save();ctx.globalAlpha=black;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.restore();}
  if(white>0){ctx.save();ctx.globalAlpha=white;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.restore();}
}
function draw(){
  ctx.setTransform(Q,0,0,Q,0,0);ctx.imageSmoothingQuality='high';ctx.globalAlpha=1;ctx.filter='none';ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  boxes.clear();
  let tt=t;if(tt>=total&&total>0)tt=total-.02;
  for(const tr of VT){if(P.off[tr])continue;const c=clipAt(tr,tt);if(c)drawClip(c,tt-c.start);}
  if(!playing&&!exporting&&!noOv){
    ctx.save();ctx.strokeStyle='#2fd5c5';ctx.lineWidth=Math.max(2,H/360);ctx.setLineDash([H/60,H/90]);
    for(const id of selIds){const b=boxes.get(id);if(b&&!(b.w>=W*.97&&b.h>=H*.97&&id!==selId))ctx.strokeRect(b.x,b.y,b.w,b.h);}ctx.restore();
    const dk=W/(cv.clientWidth||W);
    {const hc=resizable();if(hc){const b=boxes.get(hc.id);if(b){ctx.save();ctx.setLineDash([]);ctx.lineWidth=1.5*dk;ctx.fillStyle='#fff';ctx.strokeStyle='#2fd5c5';
      for(const[px,py]of handlePts(b)){const r=6*dk;ctx.fillRect(px-r,py-r,2*r,2*r);ctx.strokeRect(px-r,py-r,2*r,2*r);}ctx.restore();}}}
    if(guides.length){ctx.save();ctx.lineWidth=2*dk;ctx.setLineDash([]);
      for(const g of guides){ctx.strokeStyle=g.c;ctx.beginPath();if(g.v){ctx.moveTo(g.p,0);ctx.lineTo(g.p,H);}else{ctx.moveTo(0,g.p);ctx.lineTo(W,g.p);}ctx.stroke();}ctx.restore();}
    if(trackPick&&trackPick.box){const b=trackPick.box;ctx.save();ctx.fillStyle='rgba(255,210,90,.18)';ctx.strokeStyle='#ffd25a';ctx.lineWidth=2*dk;ctx.setLineDash([]);ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.restore();}
    if(trackLive){const b=trackLive;ctx.save();ctx.strokeStyle='#ffd25a';ctx.lineWidth=2.5*dk;ctx.setLineDash([]);ctx.strokeRect(b.x,b.y,b.w,b.h);
      ctx.beginPath();ctx.moveTo(b.x+b.w/2-8*dk,b.y+b.h/2);ctx.lineTo(b.x+b.w/2+8*dk,b.y+b.h/2);ctx.moveTo(b.x+b.w/2,b.y+b.h/2-8*dk);ctx.lineTo(b.x+b.w/2,b.y+b.h/2+8*dk);ctx.stroke();ctx.restore();}
    if(cvMarq){ctx.save();ctx.fillStyle='rgba(47,213,197,.15)';ctx.strokeStyle='#2fd5c5';ctx.lineWidth=1.5*dk;ctx.fillRect(cvMarq.x,cvMarq.y,cvMarq.w,cvMarq.h);ctx.strokeRect(cvMarq.x,cvMarq.y,cvMarq.w,cvMarq.h);ctx.restore();}
  }
}

/* ================= 미리보기 카드(템플릿 · 애니메이션) ================= */
let previews=[];
function previewCard(label,mk,onClick,on){
  const b=h('button','gcard'+(on?' on':'')),cn=h('canvas');cn.width=512;cn.height=288;b.append(cn,h('span',null,label));
  b.onclick=onClick;previews.push({cn,mk});return b;
}
/* 영상 애니메이션·전환 미리보기 카드: 예시 그림 두 장으로 실제 움직임을 계속 보여 준다 */
const mockPics=[];
function mockPic(i){
  if(mockPics[i])return mockPics[i];const c=document.createElement('canvas');c.width=320;c.height=180;const g=c.getContext('2d');
  if(i===0){const sk=g.createLinearGradient(0,0,0,180);sk.addColorStop(0,'#3f8fe0');sk.addColorStop(.7,'#ffd9a0');sk.addColorStop(1,'#ffb37a');g.fillStyle=sk;g.fillRect(0,0,320,180);
    g.fillStyle='#fff3c4';g.beginPath();g.arc(232,62,24,0,7);g.fill();
    g.fillStyle='#2f7d5b';g.beginPath();g.moveTo(0,180);g.lineTo(0,128);g.quadraticCurveTo(90,70,190,132);g.quadraticCurveTo(250,160,320,118);g.lineTo(320,180);g.fill();
    g.fillStyle='#1f5a43';g.beginPath();g.moveTo(0,180);g.lineTo(0,152);g.quadraticCurveTo(120,120,220,158);g.quadraticCurveTo(280,172,320,150);g.lineTo(320,180);g.fill();}
  else{const sk=g.createLinearGradient(0,0,0,180);sk.addColorStop(0,'#1b1440');sk.addColorStop(1,'#7a3b8f');g.fillStyle=sk;g.fillRect(0,0,320,180);
    g.fillStyle='#f4ecff';g.beginPath();g.arc(74,52,18,0,7);g.fill();g.fillStyle='#1b1440';g.beginPath();g.arc(82,46,16,0,7);g.fill();
    g.fillStyle='#120d2b';let x=0;for(const[w2,h2]of [[38,70],[30,104],[46,56],[34,92],[42,120],[36,64],[44,86],[50,74]]){g.fillRect(x,180-h2,w2-3,h2);g.fillStyle='#ffd76a';for(let y=180-h2+8;y<172;y+=14)for(let xx=x+6;xx<x+w2-10;xx+=11)if((xx*7+y*3)%5<2)g.fillRect(xx,y,5,7);g.fillStyle='#120d2b';x+=w2;}}
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.strokeRect(1.5,1.5,317,177);
  return mockPics[i]=c;
}
const prevBg=(g,w,hh)=>{const gr=g.createLinearGradient(0,0,w,hh);gr.addColorStop(0,'#2a3242');gr.addColorStop(1,'#151a24');g.fillStyle=gr;g.fillRect(0,0,w,hh);};
function vanimDraw(o,kf){
  const cyc=2.6,q=Object.assign({ain:'none',aout:'none',loop:'none',ainD:.5,aoutD:.5,loopD:1.2,loopS:100,scale:100,x:50,y:50,rot:0},o||{});if(kf){try{kf(q,cyc);}catch(e){}}
  return (g,w,hh,now)=>{prevBg(g,w,hh);const u=now%(cyc+.5);if(u>cyc)return;
    const st={a:1,dx:0,dy:0,sc:1,rot:0,blur:0,clip:1,chars:1,per:1},k=hh/1080*3;
    if(q.ain!=='none')animMod(q.ain,clamp(u/q.ainD,0,1),k,st,w);
    if(q.aout!=='none')animMod(OUT_MAP[q.aout]||q.aout,clamp((cyc-u)/q.aoutD,0,1),k,st,w);
    loopMod(q,u,k/3,st);
    const sc=val(q,'scale',u)/100*st.sc*.72,px=(val(q,'x',u)-50)/100*w,py=(val(q,'y',u)-50)/100*hh;
    g.save();g.globalAlpha=clamp(st.a,0,1);g.translate(w/2+st.dx+px,hh/2+st.dy+py);g.rotate(st.rot);g.scale(sc,sc);
    if(st.blur>0){try{g.filter=`blur(${(st.blur/3).toFixed(1)}px)`;}catch(e){}}
    if(st.clip<1){g.beginPath();g.rect(-w/2,-hh/2,w*st.clip,hh);g.clip();}
    g.drawImage(mockPic(0),-w/2,-hh/2,w,hh);g.restore();};
}
function transDraw(type,out){
  return (g,w,hh,now)=>{const A=mockPic(0),B=mockPic(1),T0=.6,TD=.9,cyc=2.3,u=now%cyc,p=clamp((u-T0)/TD,0,1),e=ease(p);
    const im=(pic,o)=>{o=o||{};g.save();g.globalAlpha=o.a==null?1:clamp(o.a,0,1);g.translate(w/2+(o.dx||0),hh/2+(o.dy||0));if(o.rot)g.rotate(o.rot);if(o.zm)g.scale(o.zm,o.zm);
      if(o.blur){try{g.filter=`blur(${o.blur.toFixed(1)}px)`;}catch(e2){}}
      if(o.clipW!=null){g.beginPath();g.rect(-w/2,-hh/2,o.clipW,hh);g.clip();}if(o.clipR!=null){g.beginPath();g.arc(0,0,o.clipR,0,7);g.clip();}
      g.drawImage(pic,-w/2,-hh/2,w,hh);g.restore();};
    g.fillStyle='#000';g.fillRect(0,0,w,hh);
    if(out){   // 끝 전환: 그림이 사라지는 모습
      if(type==='dip'){im(A);g.globalAlpha=p;g.fillStyle='#000';g.fillRect(0,0,w,hh);g.globalAlpha=1;}
      else if(type==='white'){im(A);g.globalAlpha=p;g.fillStyle='#fff';g.fillRect(0,0,w,hh);g.globalAlpha=1;}
      else im(A,{a:1-p});return;}
    if(u<T0){im(A);return;}
    switch(type){
      case 'dissolve':im(A);im(B,{a:p});break;
      case 'dip':if(p<.5){im(A);g.globalAlpha=p*2;}else{im(B);g.globalAlpha=2-p*2;}g.fillStyle='#000';g.fillRect(0,0,w,hh);g.globalAlpha=1;break;
      case 'white':if(p<.5){im(A);g.globalAlpha=p*2;}else{im(B);g.globalAlpha=2-p*2;}g.fillStyle='#fff';g.fillRect(0,0,w,hh);g.globalAlpha=1;break;
      case 'push':im(A,{dx:-e*w});im(B,{dx:(1-e)*w});break;
      case 'slideup':im(A,{dy:-e*hh});im(B,{dy:(1-e)*hh});break;
      case 'wipe':im(A);im(B,{clipW:p*w});break;
      case 'iris':im(A);im(B,{clipR:e*Math.hypot(w,hh)/2});break;
      case 'zoom':im(A,{a:1-p,zm:1+.35*p});im(B,{a:p,zm:1.35-.35*e});break;
      case 'blur':im(A,{blur:p*14});im(B,{a:p,blur:(1-p)*14});break;
      case 'spin':im(A);im(B,{a:Math.min(1,p*2),rot:(1-e)*-Math.PI/2,zm:.3+.7*e});break;
      default:im(B);}
  };
}
function drawCard(label,draw,onClick,on){const b=h('button','gcard'+(on?' on':'')),cn=h('canvas');cn.width=320;cn.height=180;b.append(cn,h('span',null,label));b.onclick=onClick;previews.push({cn,draw});return b;}
/* 선명하게·채색은 캔버스 기본 필터에 없어서 SVG 필터를 만들어 쓴다(같은 값은 한 번만 만든다) */
const svgFx=new Map();let svgFxRoot=null;
function svgFilter(key,inner){
  if(svgFx.has(key))return svgFx.get(key);
  if(!svgFxRoot){svgFxRoot=document.createElementNS('http://www.w3.org/2000/svg','svg');svgFxRoot.setAttribute('width','0');svgFxRoot.setAttribute('height','0');svgFxRoot.style.cssText='position:absolute;width:0;height:0;pointer-events:none';document.body.append(svgFxRoot);}
  if(svgFx.size>160){svgFxRoot.textContent='';svgFx.clear();}
  const id='vfx'+(svgFx.size+1)+'_'+Math.floor(Math.random()*1e6);
  svgFxRoot.insertAdjacentHTML('beforeend',`<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${inner}</filter>`);
  svgFx.set(key,id);return id;
}
function sharpFilter(v){const a=(Math.round(clamp(v,0,100)/5)*5/100*1.4).toFixed(2);return svgFilter('s'+a,`<feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="0 ${-a} 0 ${-a} ${(1+4*a).toFixed(2)} ${-a} 0 ${-a} 0"/>`);}
function tintFilter(col,amt){const a=Math.round(clamp(amt,0,100)/5)*5/100,m=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col||'')||[0,'ff','9a','3c'],rgb=[1,2,3].map(i=>parseInt(m[i],16)/255);
  // 밝기는 그대로 두고 색만 고른 색 쪽으로 옮긴다: 결과 = (1-a)·원본 + a·(밝기 × 고른 색 × 1.6)
  const row=k=>[.2126,.7152,.0722].map((l,j)=>((j===k?1-a:0)+a*rgb[k]*1.6*l).toFixed(4)).join(' ')+' 0 0';
  return svgFilter('t'+col+a,`<feColorMatrix type="matrix" values="${row(0)} ${row(1)} ${row(2)} 0 0 0 1 0"/>`);}
function drawPreviews(now){
  for(const p of previews){
    if(!p.cn.isConnected)continue;const g=p.cn.getContext('2d'),w=p.cn.width,hh=p.cn.height;
    if(p.draw){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';try{p.draw(g,w,hh,now/1000);}catch(e){}continue;}
    const c=p.mk(),cyc=c.out,u=(now/1000)%(cyc+.5);
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';
    if(p.cn._bg){g.fillStyle=p.cn._bg;g.fillRect(0,0,w,hh);}else{const gr=g.createLinearGradient(0,0,w,hh);gr.addColorStop(0,'#2a3242');gr.addColorStop(1,'#151a24');g.fillStyle=gr;g.fillRect(0,0,w,hh);}
    if(u>cyc)continue;
    if(c.kind==='shape'){g.save();g.translate(w/2,hh/2);const k2=Math.min(w*.8/Math.max(1,c.w),hh*.7/Math.max(1,c.h));try{drawShapeLocal(g,c,u,k2,w);}catch(e){}g.restore();continue;}
    if(p.live){const kF=P.h/1080,d=p._dim||[P.w*.5,P.h*.15],f=Math.min(w*.88/Math.max(1,d[0]),hh*.8/Math.max(1,d[1]),w/P.w*2.2);
      g.save();g.translate(w/2,hh/2);g.scale(f,f);let r=null;try{r=drawElem(g,c,u,kF,P.w);}catch(e){}g.restore();
      if(r&&r[0]>0)p._dim=[r[0]+((c.strokes||[]).reduce((a2,x)=>a2+x.w,0))*kF*2,r[1]+((c.strokes||[]).reduce((a2,x)=>a2+x.w,0))*kF*2];continue;}
    const lines=String(c.cnt&&c.cnt.on?cntText(c,c.cnt.to):c.text).split('\n').length,k=Math.min(hh*.24/lines/c.size/c.lead,w*.8/Math.max(1,String(c.text).split('\n').reduce((m,l)=>Math.max(m,l.length),1))/c.size*1.1);
    g.save();g.translate(w/2,hh/2);
    if(c._pv){g.translate((val(c,'x',u)-50)/100*w,(val(c,'y',u)-50)/100*hh);g.rotate(val(c,'rot',u)*Math.PI/180);const s3=val(c,'scale',u)/100;g.scale(s3,s3);g.globalAlpha=clamp(val(c,'op',u)/100,0,1);}
    try{drawElem(g,c,u,k,w);}catch(e){}g.restore();
  }
}

/* ================= 재생 루프 ================= */
// 큰 영상은 화면 영상을 기준 시계로 삼는다: 타임라인이 영상을 쫓아가 탐색(seek)하지 않으니 흔들림·멈칫이 없다.
let bufSince=0;
function masterClock(){
  // 재생 중엔 화면 영상이 시계다. 타임라인이 영상을 따라가기만 하고, 영상을 뒤로 되돌리지 않는다.
  masterId=null;
  if(exporting||rate<=0)return null;
  let best=null;
  for(const c of P.clips){if(c.kind!=='video'||P.off[c.tr])continue;const u=t-c.start;if(u<0||u>=dur(c))continue;
    const m=els.get(c.id)||mediaFor(c);if(!m)continue;if(!best||VT.indexOf(c.tr)>VT.indexOf(best.c.tr))best={c,m};}
  if(!best){bufSince=0;return null;}
  const el=best.m.el,c=best.c,now=performance.now();
  if(el.ended||t>end(c)-.08||(isFinite(el.duration)&&el.currentTime>el.duration-.1)){bufSince=0;return null;}
  masterId=c.id;
  if(best.m.seekGen!==seekGen)return false;              // 사용자가 옮긴 위치로 아직 이동 전
  if(el.seeking||el.paused){if(!bufSince)bufSince=now;if(now-bufSince<8000)return false;bufSince=0;return false;}
  // 재생을 막 시작했을 때: 실제로 새 프레임이 화면에 나오기 전에는 시계를 움직이지 않는다(그림은 멈춰 있는데 시간만 가서 앞부분이 건너뛰던 문제)
  if(best.m.rv&&best.m.playAt&&(best.m.fAt||0)<best.m.playAt&&now-best.m.playAt<900)return false;
  bufSince=0;
  const vt=c.start+(el.currentTime-c.in)/c.speed;
  return Math.min(vt,end(c)-1e-3);
}
let lastNow=performance.now(),liveUpd=[],fAvg=16,fPrev=0,qAt=0,stalled=false;
function frame(now){
  const dt=Math.min(.1,(now-lastNow)/1000);lastNow=now;
  if(fastExp){requestAnimationFrame(frame);return;}
  if(cur){
    if(playing){
      const mc=masterClock();stalled=mc===false;
      if(mc===null)t+=dt*rate;
      else if(mc!==false){/* 영상 시계는 프레임 단위로 뚝뚝 바뀌므로 그대로 쓰면 자막·움직임이 떨린다 → 직접 부드럽게 흘리고 영상과의 차이만 천천히 보정 */
        const err=mc-t;
        if(err>.35)t=mc;                                     // 한참 앞서 있으면 따라잡기
        else if(err<-.25){/* 영상이 많이 늦음: 기다림(되돌리지 않음) */}
        else t+=dt*rate+err*Math.min(1,dt*6);}
      if(t>=total){t=total;const wasExp=exporting;setPlaying(false);if(wasExp)finishExport();}
      else if(t<=0&&rate<0){t=0;setPlaying(false);}else if(t<0)t=0;
    }
    if(playing&&!exporting){/* 프레임이 16ms를 넘기면 화면 해상도를 낮춰 60fps 유지, 여유가 생기면 다시 올림 */
      fAvg=fAvg*.9+(now-fPrev)*.1;
      /* 재생 도중에는 낮추기만 한다(올렸다 내렸다 하면 화면이 출렁인다). 멈추면 원래 화질로 복구 */
      if(now-qAt>1500&&fAvg>19&&qScale>.5&&!stalled){qScale=Math.max(.5,qScale-.25);qAt=now;fitCanvas();}}
    else stalled=false;
    fPrev=now;
    waitingVid=false;sync();draw();updPlayhead();
    {const lo=$('vload');if(lo){if(waitingVid){if(!waitSince)waitSince=now;}else waitSince=0;const show=waitSince&&now-waitSince>250;if(lo.classList.contains('on')!==!!show)lo.classList.toggle('on',!!show);}}
    for(const f of liveUpd){try{f();}catch(e){}}
    drawPreviews(now);drawCursors();drawMeter();
  }else drawSide(now);
  requestAnimationFrame(frame);
}
function setPlaying(v,r){
  if(v&&total<=0)return;rate=r||1;
  if(v&&rate>0&&t>=total-.01)t=0;
  if(!v&&qScale!==1){qScale=1;fitCanvas();}
  if(v){qAt=performance.now();fAvg=16;}
  playing=v;wake();$('play').textContent=v?'❚❚ 정지':'▶ 재생';
}
function seek(v){t=clamp(v,0,total);seekGen++;}
let seekGen=0,masterId=null;
const tcf=s=>{s=Math.max(0,s);const f=Math.round(s*P.fps),fr=f%P.fps,ss=Math.floor(f/P.fps);
  return String(Math.floor(ss/60)).padStart(2,'0')+':'+String(ss%60).padStart(2,'0')+':'+String(fr).padStart(2,'0');};
function updPlayhead(){
  const ph=$('ph');if(ph)ph.style.left=(t*pps)+'px';
  $('tc').textContent=tcf(t)+(playing&&rate!==1?` ×${rate}`:'');if($('tlTc'))$('tlTc').textContent=tcf4(t);$('tcTotal').textContent=tcf(total);
  if(playing){const sc=$('tlScroll'),x=t*pps;if(x>sc.scrollLeft+sc.clientWidth-30||x<sc.scrollLeft)sc.scrollLeft=Math.max(0,x-60);}
}

/* ================= 타임라인 ================= */
const RH={V:46,A:54};try{Object.assign(RH,JSON.parse(localStorage.getItem('velo-rh')||'{}'));}catch(e){}
const TRN={V:'Video',A:'Audio'};
const IC_LOCK='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',IC_UNLOCK='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',IC_EYE='<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',IC_EYEOFF='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.6M6.6 6.6A17 17 0 0 0 2 12s3.6 6 10 6a9.6 9.6 0 0 0 4.4-1"/></svg>';
const tcf4=s=>{s=Math.max(0,s);const f=Math.round(s*P.fps),fr=f%P.fps,ss=Math.floor(f/P.fps);return [Math.floor(ss/3600),Math.floor(ss/60)%60,ss%60,fr].map(x=>String(x).padStart(2,'0')).join(':');};
function dragX(e,onMove,onEnd){
  e.preventDefault();const sx=e.clientX,sy=e.clientY;let moved=false;busy++;
  const mv=ev=>{const dx=ev.clientX-sx;if(!moved&&Math.abs(dx)<3&&Math.abs(ev.clientY-sy)<6)return;if(!moved){moved=true;pushHistory();}onMove(dx,ev);};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);busy--;
    if(moved)lastTouch='';onEnd&&onEnd(moved,ev);};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
let tlGuide=null;
function snap(v,ex){
  if(!snapOn)return v;
  let best=v,bd=7/pps;const chk=p=>{const d=Math.abs(p-v);if(d<bd){bd=d;best=p;}};chk(0);chk(t);
  for(const c of P.clips){if(ex&&ex.includes(c.id))continue;chk(c.start);chk(end(c));}
  if(best!==v)tlGuide=best;return best;
}
const timeAt=e=>Math.max(0,(e.clientX-$('tlInner').getBoundingClientRect().left)/pps);
function rowAt(y){for(const el of $('tlInner').querySelectorAll('.track[data-tr]')){const r=el.getBoundingClientRect();if(y>=r.top&&y<r.bottom)return el.dataset.tr;}return null;}
function clipLabel(c){
  if(c.kind==='adj'&&c.fxk)return '✨ '+((TFX_BY[c.fxk]||[0,'효과'])[1].split(' (')[0]);
  const kf=ANIM.some(p=>isAnim(c,p))?'◆ ':'',lk=c.link?'🔗 ':'';
  if(c.kind==='shape')return kf+'◼ '+(c.shape==='icon'?(ICONS2[c.icon]||['아이콘'])[0]:{bar:'진행 바',rect:'네모',circle:'원'}[c.shape]||'요소');
  if(c.kind==='text'&&c.cnt&&c.cnt.on)return kf+'🔢 '+cntText(c,c.cnt.from)+' → '+cntText(c,c.cnt.to);
  if(c.kind==='text')return kf+(c.kara?'🎤 ':'')+(String(c.text).replace(/\n/g,' ')||'(빈 자막)');
  const s=S[c.src];return lk+kf+(c.kind==='audio'?'♪ ':'')+(s?s.name:'?')+(c.speed!==1?` · ${Math.round(c.speed*100)}%`:'');
}
let tlWinFns=[],tlWin=null,tlWinRaf=0;
function tlPaintWin(force){const sc=$('tlScroll'),a=sc.scrollLeft,b=a+sc.clientWidth;
  if(!force&&tlWin&&a-600>=tlWin[0]&&b+600<=tlWin[1])return;
  tlWin=[a-1800,b+1800];for(const f of tlWinFns){try{f(tlWin[0],tlWin[1]);}catch(e){}}}
let tlT=0;function tlSoon(){clearTimeout(tlT);tlT=setTimeout(()=>{if(cur)renderTimeline();},180);}
function renderTimeline(){
  const inner=$('tlInner'),head=$('tlHead'),sc=$('tlScroll');
  const keepX=sc.scrollLeft,keepY=sc.scrollTop;   // 다시 그리는 동안 내용이 잠깐 비어 가로 위치가 처음(0)으로 돌아가던 문제 → 그리기 전 위치를 기억했다가 되돌린다
  inner.textContent='';head.textContent='';inner.className='t'+tool;
  const width=Math.max(sc.clientWidth,(total+Math.min(10,28/pps))*pps);inner.style.width=width+'px';
  const ruler=h('div','ruler');const rh=h('div');rh.style.height='35px';head.append(rh);
  const steps=[1/P.fps*5,.5,1,2,5,10,15,30,60,120,300,600,1200,1800,3600,7200];const step=steps.find(s=>s*pps>=110)||14400;
  /* 보이는 구간만 그린다: 긴 영상을 크게 확대해도 눈금·썸네일·파형이 끊기지 않고 느려지지 않는다 */
  tlWinFns=[];
  tlWinFns.push((L,R)=>{for(const x of [...ruler.querySelectorAll('.tick')])x.remove();const fr=document.createDocumentFragment(),sp=step*pps;
    for(let i=Math.max(0,Math.floor(L/sp));i*sp<width&&i*sp<=R;i++){const sx=i*step;
      const k=h('div','tick');k.append(h('span',null,tcf4(sx)));k.style.left=(sx*pps)+'px';fr.append(k);
      for(let j=1;j<5;j++){const m2=h('div','tick mi');m2.style.left=((sx+step*j/5)*pps)+'px';fr.append(m2);}}
    ruler.prepend(fr);});
  for(const m of P.marks||[]){const mk=h('div','mark');mk.style.left=(m.t*pps)+'px';mk.title=`마커 ${tcf4(m.t)} · 누르면 이동, 두 번 누르면 삭제`;
    mk.onpointerdown=e=>{e.stopPropagation();setPlaying(false);seek(m.t);};mk.ondblclick=e=>{e.stopPropagation();pushHistory();P.marks=P.marks.filter(x=>x!==m);renderTimeline();};ruler.append(mk);}
  ruler.onpointerdown=scrub;inner.append(ruler);
  const tracks={};
  const mkTrack=tr=>{
    const hh=RH[tr[0]],d=h('div','track'+(P.off[tr]?' off':''));d.style.height=hh+'px';d.dataset.tr=tr;
    const hd=h('div');hd.style.height=(hh+1)+'px';
    P.lock=P.lock||{};P.solo=P.solo||{};const fam=tr[0],tg=fam==='V'?'tgtV':'tgtA';if(!P[tg])P[tg]=fam==='V'?'V1':'A1';
    const tb=h('button','th-tgt'+(P[tg]===tr?' on':''),tr);tb.title='소스 대상 트랙: 소스 모니터에서 삽입·덮어쓰기할 때 이 트랙에 들어갑니다';
    tb.onclick=()=>{P[tg]=tr;renderTimeline();};
    const lk=h('button','th-ic'+(P.lock[tr]?' on':''));lk.innerHTML=P.lock[tr]?IC_LOCK:IC_UNLOCK;lk.title=P.lock[tr]?'트랙 잠금 해제':'트랙 잠금 (잠긴 트랙의 클립은 옮기거나 자르지 않습니다)';
    lk.onclick=()=>{pushHistory();P.lock[tr]=!P.lock[tr];renderTimeline();};
    const id2=h('div','th-id'+(fam==='A'?' a':''),tr);id2.style.cssText='display:grid;place-items:center';
    hd.append(tb,lk,id2);
    if(fam==='V'){const ey=h('button','th-ic'+(P.off[tr]?' on':''));ey.innerHTML=P.off[tr]?IC_EYEOFF:IC_EYE;ey.title=P.off[tr]?'트랙 보이기':'트랙 숨기기';
      ey.onclick=()=>{pushHistory();P.off[tr]=!P.off[tr];renderTimeline();};hd.append(ey);}
    else{const mu=h('button','th-ic ms'+(P.off[tr]?' on':''),'M');mu.title='음소거';mu.onclick=()=>{pushHistory();P.off[tr]=!P.off[tr];renderTimeline();};
      const so=h('button','th-ic ms solo'+(P.solo[tr]?' on':''),'S');so.title='솔로 (이 트랙만 듣기)';so.onclick=()=>{pushHistory();P.solo[tr]=!P.solo[tr];renderTimeline();};hd.append(mu,so);}
    hd.append(h('span','th-name',`${TRN[fam]} ${tr.slice(1)}`));
    {const L=fam==='V'?VT:AT;
      if(tr===L[L.length-1]){const ad=h('button','th-ic','＋');ad.style.cssText='position:absolute;right:4px;top:50%;transform:translateY(-50%);font-weight:700;padding:0 5px;min-width:0';hd.style.position='relative';ad.title=(fam==='V'?'비디오':'오디오')+' 트랙 추가';ad.onclick=e=>{e.stopPropagation();addTrack(fam);};hd.append(ad);const nm=hd.querySelector('.th-name');if(nm)nm.style.marginRight='24px';}
      hd.oncontextmenu=e=>{e.preventDefault();ctxMenu(e,[{n:'비디오 트랙 추가',f:()=>addTrack('V')},{n:'오디오 트랙 추가',f:()=>addTrack('A')},null,
        {n:`맨 ${fam==='V'?'위':'아래'} 트랙(${L[L.length-1]}) 지우기`,f:()=>removeTrack(fam),off:L.length<=1}]);};}
    {hd.style.position='relative';const rz=h('div','th-rz');rz.title='끌어서 트랙 높이 조절 (두 번 누르면 기본값)';
      rz.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const sy=e.clientY,o=RH[fam];
        const mv=ev=>{RH[fam]=Math.round(clamp(o+ev.clientY-sy,30,160));renderTimeline();};
        const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);try{localStorage.setItem('velo-rh',JSON.stringify(RH));}catch(e){}};
        addEventListener('pointermove',mv);addEventListener('pointerup',up);};
      rz.ondblclick=()=>{RH.V=46;RH.A=54;try{localStorage.setItem('velo-rh',JSON.stringify(RH));}catch(e){}renderTimeline();};hd.append(rz);}
    head.append(hd);
    if(P.lock[tr])d.classList.add('lock');
    d.oncontextmenu=e=>{if(e.target!==d)return;e.preventDefault();const at=timeAt(e);
      ctxMenu(e,[{n:'여기에 붙여넣기',k:kl('paste'),f:()=>pasteClips(at),off:!clipBoard},tr[0]==='V'?{n:'여기에 자막 추가',f:()=>{seek(at);addTextAt();}}:null,{n:'재생 헤드를 여기로',f:()=>seek(at)},null,{n:'모두 선택',k:kl('selAll'),f:()=>ACT.selAll.fn()}].filter(x=>x!==null||true));};
    d.onpointerdown=e=>{if(e.target!==d||e.button)return;
      if(tool==='A'){trackSelect(timeAt(e));const first=selected()[0];if(first)startMove(e,first.id,false,false);return;}
      if(tool==='C')return;tlMarquee(e);};
    inner.append(d);tracks[tr]=d;};
  [...VT].reverse().forEach(mkTrack);
  const gp=h('div','track gap');gp.style.height='5px';inner.append(gp);const gh=h('div','gap');gh.style.height='6px';head.append(gh);
  AT.forEach(mkTrack);
  for(const c of P.clips){
    const tr=tracks[c.tr];if(!tr)continue;const d=dur(c),s=S[c.src];
    const el=h('div','clip '+c.kind+(c.fxk?' tfx':'')+(selIds.has(c.id)?' sel':''));el.dataset.id=c.id;
    el.style.left=(c.start*pps)+'px';el.style.width=Math.max(5,d*pps-1)+'px';
    el.append(h('div','hdr'));
    if(c.kind==='audio'){if(s&&s.type==='audio')el.classList.add('music');{let wv=null;const x0=c.start*pps;tlWinFns.push((L,R)=>{const n=waveCanvas(c,s,d,L-x0,R-x0);if(n===wv)return;if(wv)wv.remove();wv=n;if(n)el.insertBefore(n,el.children[1]||null);});}
      if(typeof c.vol==='number'){const top=18,span=RH.A-4-top-3,vl=h('div','vline');vl.style.top=(top+(1-c.vol/200)*span)+'px';
        const tip=h('span','vtip',Math.round(c.vol)+'%');vl.append(tip);vl.title='위아래로 끌어서 볼륨 조절 (두 번 누르면 100%)';
        vl.onpointerdown=e=>{e.stopPropagation();if(e.button)return;e.preventDefault();pushHistory();const id=c.id,sy=e.clientY,o=c.vol;vl.classList.add('on');
          const mv=ev=>{const cc=byId(id);if(!cc)return;cc.vol=Math.round(clamp(o-(ev.clientY-sy)/span*200,0,200));vl.style.top=(top+(1-cc.vol/200)*span)+'px';tip.textContent=cc.vol+'%';};
          const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);vl.classList.remove('on');renderTimeline();refresh(true);};
          addEventListener('pointermove',mv);addEventListener('pointerup',up);};
        vl.ondblclick=e=>{e.stopPropagation();pushHistory();c.vol=100;renderTimeline();refresh(true);};el.append(vl);}}
    else if(s&&(s.type==='video'||s.type==='image')&&(s.strip||s.thumb)){const st=h('div','strip'),hh2=RH.V-22,tw=Math.max(24,Math.round(hh2*16/9)),n=Math.ceil(d*pps/tw),x0=c.start*pps;
      tlWinFns.push((L,R)=>{const a=clamp(Math.floor((L-x0)/tw),0,n),b=clamp(Math.ceil((R-x0)/tw),0,n);st.textContent='';st.style.left=(a*tw)+'px';
        for(let i=a;i<b;i++){const x=h('i');x.style.width=tw+'px';const tt=c.in+(i*tw/pps)*c.speed;x.style.backgroundImage=`url(${stripAt(s,tt)})`;st.append(x);}});
      el.append(st);}
    else if(c.kind==='text'&&c.text){const pv=h('div','tpv');pv.style.cssText='position:absolute;left:4px;top:18px;right:4px;bottom:2px;font:11px/1.2 sans-serif;color:#ffffffaa;overflow:hidden;pointer-events:none;white-space:nowrap;text-overflow:ellipsis';
      pv.textContent=(c.text||'').replace(/\n/g,' ');el.append(pv);}
    if(c.tin){const x=h('div','tri');x.style.width=Math.min(d,c.tin.dur)*pps+'px';el.append(x);}
    if(c.tout){const x=h('div','tro');x.style.width=Math.min(d,c.tout.dur)*pps+'px';el.append(x);}
    el.append(h('div','lb',clipLabel(c)),h('div','hl'),h('div','hr'));
    if(c.kind==='text'&&!kfView){
      const bar=(cls,key,sign,label)=>{const b=h('div',cls);b.style.width=Math.max(4,Math.min(d,c[key])*pps)+'px';b.title=`${label} ${(+c[key]).toFixed(2)}초 · 끌어서 속도 조절`;
        b.onpointerdown=e=>{e.stopPropagation();if(e.button)return;selectOnly(c.id);afterSelect();const id=c.id,o=c[key];
          dragX(e,dx=>{const cc=byId(id);if(!cc)return;cc[key]=+clamp(o+sign*dx/pps,.05,dur(cc)).toFixed(2);renderTimeline();},m=>{if(m)refresh(true);});};el.append(b);};
      if(c.ain&&c.ain!=='none')bar('anb','ainD',1,'등장');
      if(c.aout&&c.aout!=='none')bar('ane','aoutD',-1,'퇴장');
    }
    {const seen=new Set();
    const showKf=true;
    for(const p of ANIM)if(isAnim(c,p))c[p].k.forEach((k,ki)=>{if(k[0]<0||k[0]>d)return;if(!showKf&&c.kind==='text')return;const key=k[0].toFixed(2);if(seen.has(key))return;seen.add(key);
      const ek=kEaseKind(k[2]),kd=h('div','kf'+(ek==='hold'?' hold':ek!=='lin'?' ease':'')+(kfSel&&kfSel.id===c.id&&Math.abs((byId(c.id)[kfSel.p]?.k?.[kfSel.i]?.[0]??-9)-k[0])<.021?' sel':''));
      kd.style.left=(k[0]*pps)+'px';
      const props=ANIM.filter(q=>isAnim(c,q)&&c[q].k.some(z=>Math.abs(z[0]-k[0])<.021)).map(q=>PNAME[q]);
      kd.title=`키프레임 ${k[0].toFixed(2)}초 · ${props.join(', ')} · ${KEASE_NAME[ek]}\n누르면 이동 · 좌우로 끌면 시간 변경(Alt: 자석 끔) · 우클릭하면 가속 바꾸기`;
      kd.onpointerdown=e=>{e.stopPropagation();if(e.button)return;setPlaying(false);selectOnly(c.id);kfSel={id:c.id,p,i:ki};seek(c.start+k[0]);
        if(topTab!=='kfa')topTab=c.kind==='text'?'gfx':'fx';afterSelect();
        if(P.lock&&P.lock[c.tr])return;
        /* 드래그로 시간 이동: 같은 시점의 모든 속성 키프레임이 함께 움직임 (Alt: 자석 끄기) */
        const cid=c.id,u0=k[0],cd=dur(c),refs=[];
        for(const q of ANIM)if(isAnim(c,q)){const kk=c[q].k;const ix=kk.findIndex(z=>Math.abs(z[0]-u0)<.021);if(ix>=0)refs.push({kk,ix,ref:kk[ix]});}
        let lo=0,hi=cd;for(const r of refs){if(r.ix>0)lo=Math.max(lo,r.kk[r.ix-1][0]+.03);if(r.ix<r.kk.length-1)hi=Math.min(hi,r.kk[r.ix+1][0]-.03);}
        const pts=[0,cd,t-c.start];
        dragX(e,(dx,ev)=>{let nu=u0+dx/pps;
          if(!ev.altKey){let b=null,bd=8/pps;for(const x of pts){const dd=Math.abs(x-nu);if(dd<bd){bd=dd;b=x;}}if(b!=null)nu=b;}
          nu=+clamp(nu,lo,Math.max(lo,hi)).toFixed(3);for(const r of refs)r.ref[0]=nu;
          const cc=byId(cid);if(cc)seek(cc.start+nu);renderTimeline();draw&&draw();},
          m=>{if(m)refresh(true);});};
      kd.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();setPlaying(false);selectOnly(c.id);kfSel={id:c.id,p,i:ki};afterSelect();ctxMenu(e,kfMenu(c.id,k[0]));};
      el.append(kd);});}
    el.onpointerdown=e=>{
      if(e.button)return;e.stopPropagation();const id=c.id,tt=timeAt(e);
      if(P.lock&&P.lock[c.tr]){selectOnly(id,true);afterSelect();toast(`${c.tr} 트랙이 잠겨 있습니다. 트랙 머리의 자물쇠를 눌러 푸세요.`);return;}
      if(tool==='C'){const at=Math.abs(tt-t)<6/pps?t:tt,cc=byId(id);
        if(cc&&at>cc.start+.03&&at<end(cc)-.03){pushHistory();const ls=[cc,...partners(cc)];ls.forEach(x=>splitClip(x,at));refresh();}return;}
      if(tool==='A'){trackSelect(tt);startMove(e,id,false,false);return;}
      const edge=e.target.classList.contains('hl')?'L':e.target.classList.contains('hr')?'R':null;
      if(edge){selectOnly(id,e.altKey);afterSelect();startTrim(e,id,edge,tool==='B',e.altKey);return;}
      if(e.shiftKey){if(selIds.has(id)){selIds.delete(id);selId=[...selIds].pop()||null;}else{selIds.add(id);selId=id;for(const p of partners(c))selIds.add(p.id);}}
      else if(e.altKey)selectOnly(id,true);
      else if(!selIds.has(id))selectOnly(id);else selId=id;
      afterSelect();startMove(e,id,e.altKey,true);
    };
    el.ondblclick=()=>{if(c.kind==='text')editOnCanvas(c.id);};
    el.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();if(!selIds.has(c.id)){selectOnly(c.id);afterSelect();}ctxMenu(e,clipMenu(byId(c.id),timeAt(e)));};
    tr.append(el);
  }
  const ph=h('div');ph.id='ph';inner.append(ph);{const hd=h('div','phh');hd.title='끌어서 이동 · 클립 시작/끝에서 잠시 멈춤 (Alt: 자유 이동)';hd.onpointerdown=e=>{e.preventDefault();e.stopPropagation();scrub(e);};ph.append(hd);}updPlayhead();
  if(!stripBusy)queueStrips();
  if(tlGuide!=null&&busy){const gl=h('div','tlguide');gl.style.left=(tlGuide*pps)+'px';inner.append(gl);}tlGuide=null;
  if(sc.scrollLeft!==keepX)sc.scrollLeft=keepX;if(sc.scrollTop!==keepY)sc.scrollTop=keepY;
  tlPaintWin(true);
}
function afterSelect(){
  const c=byId(selId);
  if(c){if(isGfx(c)){if(topTab!=='gfx'&&topTab!=='fx')topTab='gfx';}
    else if(c.kind==='audio'){if(topTab!=='snd'&&topTab!=='fx')topTab='snd';}
    else if(topTab==='src'||topTab==='gfx'||topTab==='snd')topTab='fx';}
  renderTimeline();renderPanels();updBtns();
}
function trackSelect(tt){const ids=P.clips.filter(c=>c.start>=tt-1e-3).map(c=>c.id);selIds=new Set(ids);selId=ids[0]||null;renderTimeline();renderPanels();updBtns();}
function startMove(e,pid,copy,allowTrack){
  let base=null,ids=[...selIds];
  dragX(e,(dx,ev)=>{
    if(!base){
      if(copy){const map={},lmap={};for(const id of ids){const s=byId(id);if(!s)continue;const n=clone(s);n.id=uid();
          if(n.link){lmap[n.link]=lmap[n.link]||rid('L');n.link=lmap[n.link];}P.clips.push(n);map[id]=n.id;}
        pid=map[pid]||pid;ids=ids.map(i=>map[i]||i);selIds=new Set(ids);selId=pid;}
      base=JSON.stringify(P.clips);
    }
    P.clips=JSON.parse(base);const mv=P.clips.filter(c=>ids.includes(c.id)),pc=byId(pid);if(!pc||!mv.length)return;
    const minS=Math.min(...mv.map(c=>c.start));let dl=dx/pps;
    const s1=snap(pc.start+dl,ids),e1=snap(end(pc)+dl,ids);
    if(s1!==pc.start+dl)dl=s1-pc.start;else if(e1!==end(pc)+dl)dl=e1-end(pc);
    dl=Math.max(dl,-minS);
    let dti=0;const fam=pc.tr[0],list=fam==='V'?VT:AT;
    if(allowTrack){const r=rowAt(ev.clientY);if(r&&r[0]===fam)dti=list.indexOf(r)-list.indexOf(pc.tr);
      for(const c of mv)if(c.tr[0]===fam){const ni=list.indexOf(c.tr)+dti;if(ni<0||ni>=list.length){dti=0;break;}}}
    for(const c of mv){c.start=Math.max(0,c.start+dl);if(dti&&c.tr[0]===fam)c.tr=list[list.indexOf(c.tr)+dti];}
    relayout();renderTimeline();
  },moved=>{if(!moved)return;const set=new Set(ids);for(const id of ids){const c=byId(id);if(c)clearRegion(c.tr,c.start,end(c),set);}refresh(true);});
}
function trimOne(c,edge,delta,ripple){
  const s0=c.start,e0=end(c),others=P.clips.filter(o=>o.tr===c.tr&&o!==c&&o.link!==c.link||o.tr===c.tr&&o!==c&&!c.link);
  if(edge==='L'){
    let lo=isGen(c)?(ripple?s0-600:0):s0-c.in/c.speed;
    if(!ripple)lo=Math.max(lo,0,...others.filter(o=>end(o)<=s0+1e-3).map(end));
    const ns=clamp(s0+delta,lo,e0-.1),dl=ns-s0;trimHead(c,ns);
    if(ripple){c.start=s0;for(const o of others)if(o.start>=e0-1e-3)o.start=Math.max(0,o.start-dl);}
  }else{
    let hi=isGen(c)?1e9:s0+(srcMax(c)-c.in)/c.speed;
    if(!ripple)hi=Math.min(hi,...others.filter(o=>o.start>=e0-1e-3).map(o=>o.start));
    const ne=clamp(e0+delta,s0+.1,hi);trimTail(c,ne);
    if(ripple){const dl=ne-e0;for(const o of others)if(o.start>=e0-1e-3)o.start+=dl;}
  }
}
function startTrim(e,id,edge,ripple,single){
  let base=null;
  dragX(e,dx=>{
    if(!base)base=JSON.stringify(P.clips);P.clips=JSON.parse(base);
    const c=byId(id);if(!c)return;
    const ref=edge==='L'?c.start:end(c),target=snap(ref+dx/pps,[id,...partners(c).map(p=>p.id)]);
    const delta=target-ref;
    trimOne(c,edge,delta,ripple);
    if(!single)for(const p of partners(c))trimOne(p,edge,delta,ripple);
    relayout();renderTimeline();
  },m=>{if(m)refresh(true);});
}
function tlMarquee(e){
  const inner=$('tlInner'),ir=inner.getBoundingClientRect(),x0=e.clientX,y0=e.clientY,add=e.shiftKey,base=new Set(add?selIds:[]);
  let moved=false,box=null;busy++;
  const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<5)return;
    if(!moved){moved=true;box=h('div','marq');inner.append(box);}
    const r=inner.getBoundingClientRect(),L=Math.min(ev.clientX,x0),T=Math.min(ev.clientY,y0),Rr=Math.max(ev.clientX,x0),B=Math.max(ev.clientY,y0);
    Object.assign(box.style,{left:(L-r.left)+'px',top:(T-r.top)+'px',width:(Rr-L)+'px',height:(B-T)+'px'});
    const ids=new Set(base);
    for(const el of inner.querySelectorAll('.clip')){const cr=el.getBoundingClientRect();const hit=cr.left<Rr&&cr.right>L&&cr.top<B&&cr.bottom>T;el.classList.toggle('sel',hit||base.has(el.dataset.id));if(hit)ids.add(el.dataset.id);}
    selIds=ids;selId=[...ids].pop()||null;};
  const up=ev=>{busy--;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
    if(!moved){if(!add)selectOnly(null);seek(Math.max(0,(ev.clientX-ir.left)/pps));renderPanels();renderTimeline();updBtns();return;}
    if(box)box.remove();
    const ext=new Set(selIds);for(const id of selIds)for(const p2 of partners(byId(id)))ext.add(p2.id);selIds=ext;
    afterSelect();if(selIds.size)toast(`클립 ${selIds.size}개를 선택했습니다.`);};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
}
function editPts(){const pts=[0,total];for(const c of P.clips){pts.push(c.start,end(c));}for(const m of (P.marks||[]))pts.push(m.t);return pts;}
function scrub(e){
  // 재생 헤드를 끌 때 클립의 시작·끝에서 잠시 달라붙는다(Alt를 누르거나 스냅을 끄면 자유롭게).
  setPlaying(false);busy++;const inner=$('tlInner');let gl=null;
  const at=ev=>{let v=Math.max(0,(ev.clientX-inner.getBoundingClientRect().left)/pps),g=null;
    if(snapOn&&!ev.altKey){let bd=10/pps;for(const q of editPts()){const d=Math.abs(q-v);if(d<bd){bd=d;g=q;}}if(g!=null)v=g;}
    seek(v);
    if(g!=null){if(!gl){gl=h('div','tlguide');inner.append(gl);}gl.style.left=(g*pps)+'px';}else if(gl){gl.remove();gl=null;}};
  at(e);
  const mv=ev=>at(ev),up=()=>{busy--;if(gl)gl.remove();removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
}
function refresh(panels){relayout();renderTimeline();if(panels)renderPanels();updBtns();atkAutoScan();}
function setTool(k){tool=k;renderTools();$('tlInner').className='t'+k;cv.classList.toggle('type',k==='T');}

/* ================= 편집 명령 ================= */
function underPlayhead(){const all=P.clips.filter(c=>t>c.start+.03&&t<end(c)-.03);const s=all.filter(c=>selIds.has(c.id));return s.length?s:all;}
function cutAtPlayhead(){
  const cs=underPlayhead();if(!cs.length){toast('재생 헤드 아래에 자를 클립이 없습니다.');return;}pushHistory();
  const set=new Set(cs);for(const c of [...cs])for(const p of partners(c))if(t>p.start+.03&&t<end(p)-.03)set.add(p);
  set.forEach(c=>splitClip(c,t));refresh(true);
}
function rippleTrim(head){
  const cs=underPlayhead();if(!cs.length)return;pushHistory();let nt=t;
  for(const c of cs){const s0=c.start,e0=end(c);
    if(head){const dl=t-s0;trimHead(c,t);c.start=s0;c.tin=null;for(const o of P.clips)if(o.tr===c.tr&&o!==c&&o.start>=e0-1e-3)o.start-=dl;nt=Math.min(nt,s0);}
    else{const dl=e0-t;trimTail(c,t);c.tout=null;for(const o of P.clips)if(o.tr===c.tr&&o!==c&&o.start>=e0-1e-3)o.start-=dl;}}
  t=nt;refresh(true);
}
function delSelected(ripple){
  const cs=selected();if(!cs.length)return;pushHistory();
  cs.sort((a,b)=>b.start-a.start);
  for(const c of cs){const s0=c.start,d=dur(c);P.clips.splice(P.clips.indexOf(c),1);
    if(ripple)for(const o of P.clips)if(o.tr===c.tr&&o.start>=s0+d-1e-3)o.start-=d;}
  selectOnly(null);refresh(true);
}
function toggleLink(){
  const cs=selected();if(!cs.length)return;pushHistory();
  if(cs.some(c=>c.link)){for(const c of cs){if(c.kind==='video'&&c.link)c.mute=true;delete c.link;}toast('연결을 해제했습니다. 이제 영상과 소리를 따로 움직일 수 있습니다.');}
  else if(cs.length>=2){const L=rid('L');cs.forEach(c=>c.link=L);toast('선택한 클립을 연결했습니다.');}
  refresh(true);
}
/* ===== 음성 나누기: 음성이 여러 개 들어 있는 영상(OBS에서 게임·마이크·디스코드를 따로 녹음한 파일 등) =====
   브라우저는 영상의 첫 번째 음성만 재생한다. 그래서 나머지 음성을 다시 인코딩하지 않고 그대로 꺼내 각각의 소리 파일(M4A)로 만들고, 영상 아래 소리 트랙에 같은 위치로 놓는다. */
/* 음성끼리 내용이 같은지 가리는 지문: 조각마다 크기와 앞 24바이트를 섞는다(같은 소리를 같은 설정으로 인코딩하면 바이트까지 같다) */
function atkFp(h0,u8,off,len){let x=(h0^len)>>>0;x=Math.imul(x,16777619)>>>0;const n=Math.min(len,24);for(let i=0;i<n;i++){x=(x^u8[off+i])>>>0;x=Math.imul(x,16777619)>>>0;}return x;}
function memMux(audio){
  const parts=[],patches=[];let size=0;
  const target=new Mp4Muxer.StreamTarget({chunked:true,chunkSize:4*1048576,onData:(d,pos)=>{if(pos===size){parts.push(new Blob([d]));size+=d.length;}else patches.push([pos,d.slice()]);}});
  const mux=new Mp4Muxer.Muxer({target,audio,fastStart:false,firstTimestampBehavior:'offset'});
  return {mux,blob(){mux.finalize();let b=new Blob(parts,{type:'audio/mp4'});for(const[pos,d]of patches)b=new Blob([b.slice(0,pos),d,b.slice(pos+d.length)],{type:'audio/mp4'});return b;}};
}
async function extractAudioTracks(s,onProg){   // → 두 번째 음성부터의 Blob 목록 (음성이 하나면 빈 목록)
  const file=await srcFile(s),out=[];let tks=[];
  for(let k=0;k<8;k++){try{const tk=await mp4Audio(file,k);if(!tk.n)break;tks.push(tk);}catch(e){break;}}
  if(tks.length){
    // 파일을 앞에서부터 한 번만 훑으면서 모든 음성을 동시에 꺼낸다. (음성 조각은 영상 사이사이에 흩어져 있어서, 조각마다 따로 읽으면 긴 영상에서 몇 분씩 걸린다)
    const ms=tks.map((tk,k)=>{const opus=tk.codec==='opus',cfg={codec:tk.codec,numberOfChannels:tk.ch,sampleRate:tk.sr};if(tk.asc)cfg.description=tk.asc;
      return {tk,cfg,i:0,fp:2166136261,m:k?memMux({codec:opus?'opus':'aac',numberOfChannels:tk.ch,sampleRate:tk.sr}):null};});   // 1번 음성은 꺼내지 않고 내용 비교용 지문만 만든다
    let buf=null,bo=0,done=0,lastY=performance.now();const all=ms.reduce((a,x)=>a+x.tk.n,0),WIN=192*1024;
    for(;;){let b=null;for(const x of ms)if(x.i<x.tk.n&&(!b||x.tk.off[x.i]<b.tk.off[b.i]))b=x;if(!b)break;
      const tk=b.tk,q=b.i++,o=tk.off[q],sz=tk.size[q];
      if(!buf||o<bo||o+sz>bo+buf.length){bo=o;buf=new Uint8Array(await file.slice(o,o+Math.max(sz,WIN)).arrayBuffer());}
      b.fp=atkFp(b.fp,buf,o-bo,sz);
      if(b.m)b.m.mux.addAudioChunkRaw(buf.slice(o-bo,o-bo+sz),'key',Math.round(tk.time[q]*1e6),Math.round((tk.time[q+1]-tk.time[q])*1e6),q===0?{decoderConfig:b.cfg}:undefined);
      if(++done%256===0&&performance.now()-lastY>60){lastY=performance.now();if(onProg)onProg(done/all);await fxYield();}}
    for(const x of ms)if(x.m)out.push(x.m.blob());
    return {count:tks.length,blobs:out,fps:ms.map(x=>x.tk.n+':'+x.fp)};
    return {count:tks.length,blobs:out};
  }
  // MP4가 아니거나(MKV·WebM) 조각난 MP4: Mediabunny로 읽는다
  const x=await mbInput(s),ats=await x.input.getAudioTracks(),fps=[];
  for(let k=0;k<ats.length;k++){const tr=ats[k],cfg=await tr.getDecoderConfig();if(!cfg){fps.push('?'+k);continue;}
    const opus=/^opus/i.test(cfg.codec);if(k&&!opus&&!/^mp4a/i.test(cfg.codec)){fps.push('?'+k);continue;}
    const m=k?memMux({codec:opus?'opus':'aac',numberOfChannels:cfg.numberOfChannels,sampleRate:cfg.sampleRate}):null;let first=true,nn=0,fp=2166136261;const total=s.duration||1;
    for await(const pk of new MB.EncodedPacketSink(tr).packets()){fp=atkFp(fp,pk.data,0,pk.data.length);
      if(m)m.mux.addAudioChunkRaw(pk.data,'key',Math.round(pk.timestamp*1e6),Math.round(pk.duration*1e6),first?{decoderConfig:cfg}:undefined);first=false;
      if(++nn%400===0){if(onProg)onProg((k+Math.min(1,pk.timestamp/total))/ats.length);await fxYield();}}
    fps.push(nn+':'+fp);if(m)out.push(m.blob());}
  return {count:ats.length,blobs:out,fps};
}
/* 음성 고르기: 영상에 든 음성을 모두 꺼낸 뒤, 어떤 음성을 쓸지 고른다. 다시 열어 바꾸면 언제든 합치거나(원래대로) 다른 조합으로 바꿀 수 있다. */
function atkOrig(c){return c.link?P.clips.filter(a=>a.kind==='audio'&&a.link===c.link&&a.src===c.src):[];}          // 첫 번째 음성(영상에 딸린 소리 클립)
function atkClips(c,aid){return P.clips.filter(x=>x.kind==='audio'&&x.src===aid&&Math.abs(x.start-c.start)<.02&&Math.abs(x.in-c.in)<.02);}   // 이 컷에 나눠 놓은 음성
function atkState(cs,n){   // 지금 어떤 음성을 쓰고 있는지
  const st=new Array(n).fill(false);
  for(const c of cs){const o=atkOrig(c);if((o.length?o.some(a=>!a.mute):!c.mute)||atkMixClips(c).some(a=>!a.mute))st[0]=true;
    (S[c.src].atk||[]).forEach((aid,k)=>{if(k+1<n&&atkClips(c,aid).some(a=>!a.mute))st[k+1]=true;});}
  return st;
}
function atkApply(cs,pick,mix){   // mix: {원본 id → '빼고 만든 기본 소리' id} (있으면 원래 기본 소리 대신 그것을 놓는다)
  pushHistory();let add=0,del=0,full=0;mix=mix||{};for(const c of cs){c.atkDone=true;atkSeen()[c.id]=1;}
  {const rm=new Set();for(const c of cs)for(const x of atkMixClips(c))rm.add(x.id);if(rm.size)P.clips=P.clips.filter(x=>!rm.has(x.id));}   // 전에 놓은 '뺀 소리'는 지우고 새로 놓는다
  for(const c of cs){const o=atkOrig(c),on=pick[0]&&!mix[c.src];if(o.length)o.forEach(a=>a.mute=!on);else c.mute=!on;}
  if(pick[0]){const need=cs.filter(c=>mix[c.src]);
    if(need.length){const freeAll=tr=>need.every(c=>!P.clips.some(x=>x.tr===tr&&x.start<end(c)-1e-3&&end(x)>c.start+1e-3));
      let tr=AT.find(freeAll);if(!tr&&AT.length<12){P.na=AT.length+1;syncTracks();tr=AT[AT.length-1];}
      for(const c of need){const aid=mix[c.src],t2=tr||freeTrack(AT,c.start,end(c));if(!t2){full++;continue;}
        const a=Object.assign({id:uid(),kind:'audio',src:aid,tr:t2,start:c.start,in:c.in,out:Math.min(c.out,Math.max(c.in+.05,S[aid].duration)),speed:c.speed},baseA());if(c.link)a.link=c.link;P.clips.push(a);}}}
  const n=pick.length;
  for(let k=1;k<n;k++){
    const list=cs.filter(c=>(S[c.src].atk||[])[k-1]);
    if(!pick[k]){for(const c of list){const ex=atkClips(c,S[c.src].atk[k-1]);if(ex.length){const ids=new Set(ex.map(x=>x.id));P.clips=P.clips.filter(x=>!ids.has(x.id));del+=ex.length;}}continue;}
    const need=list.filter(c=>{const ex=atkClips(c,S[c.src].atk[k-1]);ex.forEach(a=>a.mute=false);return !ex.length;});if(!need.length)continue;
    // 같은 음성은 모든 컷을 한 트랙에 모은다. 겹치지 않는 트랙을 찾고, 없으면 트랙을 새로 만든다(다른 클립 위에 겹쳐 놓지 않는다)
    const freeAll=tr=>need.every(c=>!P.clips.some(x=>x.tr===tr&&x.start<end(c)-1e-3&&end(x)>c.start+1e-3));
    let tr=AT.find(freeAll);
    if(!tr&&AT.length<12){P.na=AT.length+1;syncTracks();tr=AT[AT.length-1];}
    for(const c of need){const aid=S[c.src].atk[k-1];let t2=tr||freeTrack(AT,c.start,end(c));
      if(!t2){if(AT.length<12){P.na=AT.length+1;syncTracks();t2=AT[AT.length-1];}else{full++;continue;}}
      const a=Object.assign({id:uid(),kind:'audio',src:aid,tr:t2,start:c.start,in:c.in,out:Math.min(c.out,Math.max(c.in+.05,S[aid].duration)),speed:c.speed},baseA());
      if(c.link)a.link=c.link;P.clips.push(a);add++;}
  }
  refresh(true);
  const on=pick.map((v,i)=>v?i+1:0).filter(Boolean);
  toast((on.length?`음성 ${on.join('·')}번을 사용합니다.`:'모든 음성을 껐습니다.')+(full?` 소리 트랙이 가득 차 ${full}개는 놓지 못했습니다.`:''));
}
/* 기본 음성에서 고른 음성 빼기: 1번에는 보통 전체 소리가 섞여 있어서, 따로 꺼낸 음성과 함께 틀면 그 소리가 두 번 나와 울린다.
   그래서 1번에서 그 음성의 파형을 그대로 빼(위상 상쇄) "그 음성만 없는 기본 소리"를 새로 만든다. 20초씩 풀어서 계산하므로 긴 영상도 메모리를 많이 쓰지 않는다. */
async function atkMinus(s,ks,onProg){
  const key=ks.join(',');s.atkMix=s.atkMix||{};if(s.atkMix[key]&&S[s.atkMix[key]]&&!S[s.atkMix[key]].offline)return s.atkMix[key];
  if(typeof AudioEncoder==='undefined')throw new Error('no encoder');
  const D=s.duration,CH=20;let sr=0,enc=null,m=null,err=null,pos=0;
  try{
    for(let a=0;a<D;a+=CH){const b=Math.min(D,a+CH),base=await pcmRange(s,a,b);
      if(!sr){if(!base)throw new Error('기본 음성을 읽지 못했습니다');sr=base.sr;
        let cfg={codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:2,bitrate:192000},mc='aac';
        if(!(await AudioEncoder.isConfigSupported(cfg).catch(()=>({}))).supported){cfg={codec:'opus',sampleRate:sr,numberOfChannels:2,bitrate:160000};mc='opus';
          if(!(await AudioEncoder.isConfigSupported(cfg).catch(()=>({}))).supported)throw new Error('no audio encoder');}
        m=memMux({codec:mc,numberOfChannels:2,sampleRate:sr});enc=new AudioEncoder({error:e=>{err=e;},output:(c,meta)=>m.mux.addAudioChunk(c,meta)});enc.configure(cfg);}
      const n=Math.max(1,Math.round((b-a)*sr)),d=new Float32Array(n*2),L=d.subarray(0,n),R=d.subarray(n);
      const put=(x,sign)=>{if(!x||x.sr!==sr)return false;const o=Math.round((x.t0-a)*sr),c0=x.chs[0],c1=x.chs[1]||x.chs[0],i0=Math.max(0,-o),i1=Math.min(c0.length,n-o);
        for(let i=i0;i<i1;i++){L[o+i]+=sign*c0[i];R[o+i]+=sign*c1[i];}return true;};
      put(base,1);
      for(const k of ks){const x=await pcmRange(S[s.atk[k-1]],a,b);put(x,-1);}
      const ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(pos/sr*1e6),data:d});enc.encode(ad);ad.close();pos+=n;
      while(enc.encodeQueueSize>30)await fxYield();if(err)throw err;
      if(onProg)onProg(b/D);await fxYield();}
    await enc.flush();if(err)throw err;
  }finally{try{enc&&enc.state!=='closed'&&enc.close();}catch(e){}expAC.tk.clear();expAC.full.clear();expAC.noMb.clear();}
  const f=new File([m.blob()],`${s.name} · 기본 (음성 ${ks.map(k=>k+1).join('·')} 제외).m4a`,{type:'audio/mp4'}),a2=await probe(f);if(!a2)throw new Error('만든 소리를 열지 못했습니다');
  a2.type='audio';S[a2.id]=a2;rememberFile(a2.id,f);if(cur.collab)shareMedia(a2);s.atkMix[key]=a2.id;return a2.id;
}
const atkMixIds=s=>Object.values(s.atkMix||{});
function atkMixClips(c){const ids=new Set(atkMixIds(S[c.src]));return P.clips.filter(x=>x.kind==='audio'&&ids.has(x.src)&&Math.abs(x.start-c.start)<.02&&Math.abs(x.in-c.in)<.02);}
async function atkExtractSrc(s,onProg){
  const r=await extractAudioTracks(s,onProg),ids=[];
  for(const[k,b]of r.blobs.entries()){const f=new File([b],`${s.name} · 음성 ${k+2}.m4a`,{type:'audio/mp4'}),a=await probe(f);if(!a)continue;a.type='audio';S[a.id]=a;rememberFile(a.id,f);if(cur.collab)shareMedia(a);ids.push(a.id);}
  s.atk=ids;s.atkFp=r.fps||[];return ids;
}
/* 작품을 다시 열었을 때: 전에 꺼내 둔 음성 파일을 이름으로 다시 찾는다(같은 음성을 또 꺼내지 않게) */
function atkRecover(s){
  if(!s||s.atk)return;const ids=[];
  for(let k=2;k<10;k++){const x=Object.values(S).find(v=>v.type==='audio'&&!v.offline&&v.name===`${s.name} · 음성 ${k}`);if(!x)break;ids.push(x.id);}
  if(ids.length)s.atk=ids;
}
/* 음성끼리의 관계를 소리로 판단한다(6초씩 세 군데):
   · 포함: 1번에서 k번을 빼면 소리가 뚜렷이 줄어든다 → 1번 안에 k번이 섞여 있다
   · 모두 포함: 포함된 음성을 다 빼면 1번에 남는 것이 거의 없다 → 1번은 전체를 섞은 소리일 뿐이므로 꺼도 잃는 소리가 없다 */
async function atkAnalyze(s){
  const n=s.atk.length+1,fp=s.atkFp||[],dup=[];for(let k=0;k<n;k++){let m=false;for(let q=0;q<k;q++)if(fp[k]&&fp[k]===fp[q]&&fp[k][0]!=='?')m=true;dup.push(m);}
  const D=s.duration,W=Math.min(6,D),wins=[.2,.5,.8].map(p=>clamp(p*D-W/2,0,Math.max(0,D-W)));let E1=0;const Ek=new Array(n).fill(0),Ed=new Array(n).fill(0),keep=[];
  try{
    for(const a of wins){const base=await pcmRange(s,a,a+W);if(!base)continue;const b0=base.chs[0],sr=base.sr,row={b0,ks:[]};
      for(let i=0;i<b0.length;i++)E1+=b0[i]*b0[i];
      for(let k=1;k<n;k++){if(dup[k]){row.ks.push(null);continue;}const x=await pcmRange(S[s.atk[k-1]],a,a+W);if(!x||x.sr!==sr){row.ks.push(null);continue;}
        const c0=x.chs[0],o=Math.round((x.t0-base.t0)*sr),m=Math.min(b0.length,c0.length+o);let ek=0,ed=0;
        for(let i=Math.max(0,o);i<m;i++){const v=c0[i-o];ek+=v*v;const d=b0[i]-v;ed+=d*d;}
        for(let i=0;i<Math.max(0,o);i++)ed+=b0[i]*b0[i];for(let i=m;i<b0.length;i++)ed+=b0[i]*b0[i];
        Ek[k]+=ek;Ed[k]+=ed;row.ks.push({c0,o});}
      keep.push(row);}
    const K=[];for(let k=1;k<n;k++)if(!dup[k]&&Ek[k]>1e-9&&Ed[k]<E1-.5*Ek[k])K.push(k);
    let Er=0;for(const row of keep){const b0=row.b0;for(let i=0;i<b0.length;i++){let v=b0[i];for(const k of K){const x=row.ks[k-1];if(x){const j=i-x.o;if(j>=0&&j<x.c0.length)v-=x.c0[j];}}Er+=v*v;}}
    const covered=K.length>0&&E1>1e-9&&Er<.03*E1;
    return {pick:[!covered,...dup.slice(1).map(d=>!d)],minus:covered?[]:K,covered,dup};
  }finally{expAC.tk.clear();expAC.full.clear();expAC.noMb.clear();}
}
/* 영상을 타임라인에 넣으면, 음성이 여러 개 든 영상은 자동으로 음성별 소리 클립으로 나눠 놓는다 */
const atkBusy=new Set();
const atkSeen=()=>cur?(cur.atkSeen||(cur.atkSeen={})):{};
async function atkAuto(sid){
  const s=S[sid];if(!s||s.type!=='video'||s.offline||s.atkN===1||atkBusy.has(sid)||!window.Mp4Muxer||!lsGet('velo.atkAuto',true)||fastExp||exporting)return;
  const fresh=()=>P.clips.filter(c=>c.kind==='video'&&c.src===sid&&!c.atkDone&&!atkSeen()[c.id]);
  if(!fresh().length)return;
  atkBusy.add(sid);const proj=cur;
  try{
    atkRecover(s);
    if(!s.atk){
      let n=1;const f=await srcFile(s);
      try{await mp4Audio(f,1);n=2;}catch(e){let mp4=true;try{await mp4Audio(f,0);}catch(e2){mp4=false;}
        if(!mp4&&/\.(mkv|webm|mov)$/i.test(s.fname||s.name||'')){try{const x=await mbInput(s);n=(await x.input.getAudioTracks()).length;}catch(e3){n=1;}}}
      if(n<2){s.atkN=1;return;}
      toast(`'${s.name}'에 음성이 여러 개 있어 음성별로 나누는 중…`);
      await atkExtractSrc(s,p=>{if(p<1&&Math.round(p*100)%20===0)toast(`음성 나누는 중… ${Math.round(p*100)}%`);});
      if(cur!==proj)return;
      if(!s.atk.length){s.atkN=1;return;}
    }
    if(!s.atkPlan)s.atkPlan=await atkAnalyze(s);
    if(cur!==proj)return;
    const pl=s.atkPlan,mix={};
    if(pl.pick[0]&&pl.minus.length){try{mix[sid]=await atkMinus(s,pl.minus);}catch(e){console.error(e);}}
    if(cur!==proj)return;
    const cs=fresh();if(!cs.length)return;
    const pick=pl.pick.slice();if(pl.pick[0]&&pl.minus.length&&!mix[sid])pick[0]=false;
    if(pick.every((v,i)=>i===0?v:!v)){for(const c of cs){c.atkDone=true;atkSeen()[c.id]=1;}toast(`'${s.name}'의 음성 ${pick.length}개는 모두 같은 소리라 나누지 않았습니다.`);return;}   // 음성이 모두 같은 소리: 나눌 것이 없다
    atkApply(cs,pick,mix);
    toast(pl.covered?`음성 ${pick.length}개를 음성별로 나눠 놓았습니다. 1번은 나머지를 모두 섞은 소리라 꺼 두었습니다(겹쳐 울리지 않게).`
      :pl.minus.length?`음성을 음성별로 나눠 놓았습니다. 따로 나온 음성 ${pl.minus.map(k=>k+1).join('·')}번은 기본 소리에서 뺐습니다.`
      :`음성 ${pick.filter(Boolean).length}개를 음성별로 나눠 놓았습니다.`);
  }catch(e){console.error(e);}
  finally{atkBusy.delete(sid);}
}
function atkAutoScan(){if(!P||!cur||!lsGet('velo.atkAuto',true))return;const seen=new Set();for(const c of P.clips)if(c.kind==='video'&&!c.atkDone&&!seen.has(c.src)){seen.add(c.src);atkAuto(c.src);}}
let atkAud=null;
async function splitAudioTracks(c0,pick,minus){
  let cs=(c0?[c0]:selected()).map(c=>c.kind==='audio'?(c.link&&P.clips.find(v=>v.kind==='video'&&v.link===c.link))||null:c).filter(c=>c&&c.kind==='video'&&S[c.src]&&S[c.src].type==='video'&&!S[c.src].offline);
  cs=[...new Set(cs)];
  if(!cs.length){toast('음성을 나눌 영상 클립(또는 그 소리 클립)을 먼저 선택하세요.');return;}
  if(!window.Mp4Muxer){toast('이 브라우저에서는 음성 나누기를 쓸 수 없습니다.');return;}
  let fail=0;const srcs=[...new Set(cs.map(c=>c.src))];
  for(const sid of srcs)atkRecover(S[sid]);
  if(srcs.some(sid=>!(S[sid].atk&&S[sid].atk.every(id=>S[id]&&!S[id].offline)))){
    let bar=null,txt=null;modal(b=>{b.append(h('h3',null,'음성을 꺼내는 중…'));const br=h('div','bar');bar=h('i');br.append(bar);b.append(br);txt=h('p','hint num','0%');b.append(txt);});
    for(const[si,sid]of srcs.entries()){const s=S[sid];
      if(s.atk&&s.atk.every(id=>S[id]&&!S[id].offline))continue;
      try{await atkExtractSrc(s,p=>{const v=(si+p)/srcs.length;if(bar)bar.style.width=(v*100).toFixed(1)+'%';if(txt)txt.textContent=Math.round(v*100)+'% · '+s.name;});
      }catch(e){console.error(e);fail++;s.atk=[];}}
    closeModal();}
  cs=cs.filter(c=>S[c.src].atk&&S[c.src].atk.length);
  if(!cs.length){toast(fail?'음성을 나누지 못했습니다. 이 파일 형식은 지원하지 않습니다.':'이 영상에는 음성이 하나뿐이라 나눌 것이 없습니다.');return;}
  const n=1+Math.max(...cs.map(c=>S[c.src].atk.length));
  const run=async(pk,sub)=>{   // sub: 켠 음성을 기본에서 뺄지
    const ks=pk.map((v,i)=>v&&i>0?i:0).filter(Boolean),mix={};
    if(sub&&pk[0]&&ks.length){
      let bar=null,txt=null;modal(b=>{b.append(h('h3',null,'기본 소리에서 고른 음성을 빼는 중…'));const br=h('div','bar');bar=h('i');br.append(bar);b.append(br);txt=h('p','hint num','0%');b.append(txt);});
      const ss=[...new Set(cs.map(c=>c.src))];let bad=0;
      for(const[si,sid]of ss.entries()){const s=S[sid],kk=ks.filter(k=>s.atk[k-1]);if(!kk.length)continue;
        try{mix[sid]=await atkMinus(s,kk,p=>{const v=(si+p)/ss.length;if(bar)bar.style.width=(v*100).toFixed(1)+'%';if(txt)txt.textContent=Math.round(v*100)+'% · '+s.name;});}catch(e){console.error(e);bad++;}}
      closeModal();
      if(bad){pk=pk.slice();pk[0]=false;atkApply(cs,pk,{});toast('기본 소리에서 빼지 못해, 겹치지 않도록 기본(1번)을 껐습니다.');return;}}
    atkApply(cs,pk,mix);};
  if(pick){await run(pick.concat(new Array(n).fill(false)).slice(0,n),minus!==false);return;}
  const st=atkState(cs,n),c1=cs[0],s1=S[c1.src];
  // 내용이 같은 음성 찾기: sameAs[k] = k번째와 똑같은 더 앞 번호(없으면 -1)
  const fp=s1.atkFp||[],sameAs=[];for(let k=0;k<n;k++){let m=-1;for(let q=0;q<k;q++)if(fp[k]&&fp[k]===fp[q]&&fp[k][0]!=='?'){m=q;break;}sameAs.push(m);}
  const allSame=n>1&&sameAs.slice(1).every(x=>x>=0);
  const stop=()=>{if(atkAud){try{atkAud.pause();}catch(e){}atkAud=null;}};
  modal(b=>{
    b.append(h('h3',null,'음성 고르기'));
    if(allSame){const w=h('p','hint');w.style.cssText='border:1px solid var(--danger);border-radius:8px;padding:8px 10px;color:var(--text)';
      w.textContent=`이 영상의 음성 ${n}개는 내용이 모두 똑같습니다. 녹화할 때 소리가 트랙별로 나뉘지 않아서, 나눠도 같은 소리만 ${n}번 나옵니다. OBS라면 오디오 믹서의 ⚙ → "고급 오디오 속성"에서 게임 소리·마이크마다 넣을 트랙을 따로 체크하고(예: 1번 전체, 2번 게임, 3번 마이크) 다시 녹화해야 따로 쓸 수 있습니다.`;b.append(w);}
    else b.append(h('p','hint',`이 영상에는 음성이 ${n}개 들어 있습니다. ▶로 들어 보고 따로 쓸 음성을 켜세요. 1번(기본)에는 보통 전체 소리가 섞여 있어서, 따로 켠 음성은 기본 소리에서 자동으로 빼 줍니다 — 같은 소리가 두 번 나와 울리지 않습니다.`));
    const boxes2=[];
    for(let k=0;k<n;k++){const cb=h('input');cb.type='checkbox';cb.checked=st[k];boxes2.push(cb);
      cb.onchange=()=>{if(!boxes2.some(x=>x.checked))boxes2[0].checked=true;};
      const pv=h('button','mini','▶ 들어 보기');pv.onclick=()=>{const was=atkAud&&atkAud._k===k;stop();document.querySelectorAll('#box .atkpv').forEach(x=>x.textContent='▶ 들어 보기');if(was)return;
        const src=k===0?s1:S[s1.atk[k-1]];if(!src)return;const a=new Audio(src.url);a._k=k;a.currentTime=Math.min(Math.max(0,c1.in+Math.max(0,Math.min(dur(c1)-.1,t-c1.start))*c1.speed),Math.max(0,src.duration-.5));a.volume=.9;a.play().catch(()=>{});
        a.onended=()=>{pv.textContent='▶ 들어 보기';};atkAud=a;pv.textContent='■ 멈춤';};pv.classList.add('atkpv');
      const r=row(`음성 ${k+1}`+(k===0?' (기본)':''),cb,pv);
      if(sameAs[k]>=0){const tg=h('span','val',`${sameAs[k]+1}번과 같은 소리`);tg.style.cssText='color:var(--danger);min-width:auto;margin-left:8px';r.append(tg);}
      b.append(r);}
    const sub=h('input');sub.type='checkbox';sub.checked=lsGet('velo.atkSub',true);
    b.append(row('켠 음성을 기본(1번)에서 빼기',sub),h('p','hint','끄면 기본 소리를 그대로 둡니다(같은 소리가 겹칠 수 있음). 기본 소리가 필요 없으면 1번 체크를 끄세요.'));
    const au=h('input');au.type='checkbox';au.checked=lsGet('velo.atkAuto',true);au.onchange=()=>lsSet('velo.atkAuto',au.checked);
    b.append(row('영상을 넣을 때 자동으로 음성 나누기',au));
    const a=h('div','acts'),one=h('button',null,'원래대로 (1번만)'),cn=h('button',null,'취소'),ok=h('button','primary','적용');
    one.title='나눠 놓은 음성을 모두 지우고 처음 상태로 되돌립니다';
    one.onclick=()=>{stop();closeModal();atkApply(cs,boxes2.map((x,i)=>i===0),{});};
    cn.onclick=()=>{stop();closeModal();};ok.onclick=()=>{stop();lsSet('velo.atkSub',sub.checked);const pk=boxes2.map(x=>x.checked);closeModal();run(pk,sub.checked);};
    a.append(one,cn,ok);b.append(a);
  });
}
function detachAudio(c){
  if(!c||c.kind!=='video'||c.link||!S[c.src]||S[c.src].type!=='video')return;
  pushHistory();const tr=freeTrack(AT,c.start,end(c))||AT[AT.length-1];
  const a=Object.assign({id:uid(),kind:'audio',src:c.src,tr,start:c.start,in:c.in,out:c.out,speed:c.speed},baseA(),
    {vol:typeof c.vol==='object'?clone(c.vol):c.vol,afi:c.afi||0,afo:c.afo||0,atype:c.atype,dn:c.dn});
  placeOverwrite(a);const L=rid('L');a.link=L;c.link=L;c.mute=true;selectOnly(a.id);refresh(true);toast(`소리를 ${tr} 트랙으로 분리했습니다.`);
}
function applyTransition(type,where){
  const cs=selected().filter(isVis);if(!cs.length){toast('전환을 넣을 클립을 먼저 선택하세요.');return;}
  pushHistory();for(const c of cs){const d=Math.min(.6,dur(c)/2);if(where==='in')c.tin={type,dur:d};else c.tout={type:['dip','white'].includes(type)?type:'dissolve',dur:d};}
  topTab='fx';refresh(true);
}
function addTextAt(xp,yp,o,noFocus){
  const tr=freeTrack(VT.slice(1),t,t+4)||VT[VT.length-1];pushHistory();
  const c=mkText(tr,t,Object.assign(xp!=null?{x:xp,y:yp}:{},o||{}));placeOverwrite(c);selectOnly(c.id);topTab='gfx';gfxTab='edit';refresh(true);loadFont(c);if(!noFocus)focusText();
}
function addElem(o){
  const tr=freeTrack(VT.slice(1),t,t+4)||VT[VT.length-1];pushHistory();
  const c=mkShape(tr,t,o);placeOverwrite(c);selectOnly(c.id);topTab='gfx';gfxTab='edit';refresh(true);
}
function focusText(){setTimeout(()=>{const ta=document.querySelector('#topBody textarea');if(ta){ta.focus();ta.select();}},0);}
function addFromSource(sid,mode,tr,at){
  const s=S[sid];if(!s)return;const fam=s.type==='audio'?AT:VT;
  if(!tr||!fam.includes(tr))tr=(s.type==='audio'?P.tgtA:P.tgtV)||fam[0];
  pushHistory();const o={};
  if(s.type==='video'||s.type==='audio'){if(s.mi!=null)o.in=s.mi;if(s.mo!=null)o.out=s.mo;}
  const list=mkPair(sid,tr,at!=null?at:t,o);
  if(mode==='insert')insertAt(list);else list.forEach(placeOverwrite);
  if(at==null)t=end(list[0]);selectOnly(list[0].id);relayout();if(at==null)t=Math.min(t,total);afterSelect();
}
function appendSource(sid){
  const s=S[sid],tr=s.type==='audio'?'A1':s.type==='adj'?(freeTrack(['V2','V3'],t,t+5)||'V3'):'V1';
  const at=s.type==='adj'?t:Math.max(0,...P.clips.filter(c=>c.tr===tr).map(end));
  pushHistory();const list=mkPair(sid,tr,at);list.forEach(placeOverwrite);selectOnly(list[0].id);relayout();afterSelect();
}
function setSpeed(c,v){
  for(const x of [c,...partners(c)]){if(isGen(x))continue;x.speed=clamp(v,10,1600)/100;clearRegion(x.tr,x.start,end(x),new Set([x.id]));}
}

/* ================= 패널 공통 컨트롤 ================= */
let fid=0;
function row(label,ctrl,val){const d=h('div','row'),l=h('label',null,label);ctrl.id='f'+(++fid);l.htmlFor=ctrl.id;d.append(l,ctrl);if(val)d.append(val);return d;}
// 숫자를 눌러 직접 입력: Enter 적용 · Esc 취소 · 슬라이더 범위를 넘는 값도 lo~hi 안에서는 허용
function numEdit(v,cur,f,apply,lo,hi,unit){
  v.classList.add('numv');v.title='눌러서 숫자를 직접 입력';
  v.onclick=()=>{
    if(v.querySelector('input'))return;
    const x=h('input');x.type='text';x.inputMode='decimal';x.className='numin';x.value=String(+(+cur()).toFixed(3));
    v.textContent='';v.append(x);x.focus();x.select();let done=false;
    const fin=ok=>{if(done)return;done=true;
      const n=parseFloat(String(x.value).replace(/[^\d.\-+]/g,''));
      if(ok&&isFinite(n)){const c=clamp(n,lo,hi);apply(c);v.textContent=f(c);}else v.textContent=f(cur());};
    x.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();fin(true);}else if(e.key==='Escape'){e.preventDefault();fin(false);}};
    x.onblur=()=>fin(true);x.onclick=e=>e.stopPropagation();
  };
}
function slider(label,min,max,step,get,set,f,after){
  const i=h('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=get();const v=h('span','val',f(get()));
  i.oninput=()=>{touch(label+fid);set(+i.value);v.textContent=f(+i.value);after&&after();};
  numEdit(v,get,f,n=>{touch(label+'#n');set(n);i.value=n;after&&after();},min,max);return row(label,i,v);
}
function kfRow(id,p,label,min,max,step,f){
  const C=()=>byId(id),c=C(),d=h('div','row');
  const sw=h('button','sw'+(isAnim(c,p)?' on':''),'⏱');sw.title='키프레임 애니메이션 켜기/끄기';
  sw.onclick=()=>{const c=C();pushHistory();if(isAnim(c,p))c[p]=val(c,p,uOf(c));else c[p]={k:[[uOf(c),c[p]]]};renderTimeline();renderPanels();};
  const l=h('label',null,label);l.style.flex='0 0 50px';
  const i=h('input');i.type='range';i.min=min;i.max=max;i.step=step;i.id='f'+(++fid);l.htmlFor=i.id;
  const v=h('span','val');const curv=()=>val(C(),p,uOf(C()));i.value=curv();v.textContent=f(curv());
  i.oninput=()=>{touch(id+p);setVal(C(),p,+i.value);v.textContent=f(+i.value);};
  {const lo=p==='x'||p==='y'?-300:p==='scale'?min:min,hi=p==='x'||p==='y'?400:p==='scale'?1000:max;
   numEdit(v,curv,f,n=>{touch(id+p+'#n');setVal(C(),p,n);i.value=n;renderTimeline();},lo,hi);}
  d.append(sw,l,i,v);
  if(isAnim(c,p)){
    const nav=dir=>{const c=C(),u=uOf(c),k=c[p].k;const q=dir<0?[...k].reverse().find(a=>a[0]<u-.02):k.find(a=>a[0]>u+.02);if(q)seek(c.start+q[0]);};
    const b1=h('button','mini','◀'),b2=h('button','mini','◆'),b3=h('button','mini','▶');
    b1.title='이전 키프레임';b3.title='다음 키프레임';b2.title='여기에 키프레임 추가/삭제';
    b1.onclick=()=>nav(-1);b3.onclick=()=>nav(1);
    b2.onclick=()=>{const c=C(),u=uOf(c),k=c[p].k,ix=k.findIndex(a=>Math.abs(a[0]-u)<.02);pushHistory();
      if(ix>=0&&k.length>1)k.splice(ix,1);else if(ix<0)setVal(c,p,val(c,p,u));renderPanels();};
    d.append(b1,b2,b3);
    liveUpd.push(()=>{const c=C();if(!c||document.activeElement===i||v.querySelector('input'))return;const x=val(c,p,uOf(c));i.value=x;v.textContent=f(x);});
  }
  return d;
}
function numIn(label,min,step,get,set){
  const i=h('input');i.type='number';i.min=min;i.step=step;i.value=(+get()).toFixed(2);
  i.onchange=()=>{const x=parseFloat(i.value);if(isFinite(x)){pushHistory();set(Math.max(min,x));refresh();}i.value=(+get()).toFixed(2);};
  return row(label,i);
}
function choice(label,opts,get,set){
  const s=h('select');for(const[v,n]of opts){const o=h('option',null,n);o.value=v;s.append(o);}s.value=get();
  s.onchange=()=>{pushHistory();set(s.value);refresh(true);};return row(label,s);
}
function check(label,get,set){const i=h('input');i.type='checkbox';i.checked=get();i.onchange=()=>{pushHistory();set(i.checked);refresh(true);};return row(label,i);}
function color(label,get,set){const i=h('input');i.type='color';i.value=get();i.oninput=()=>{touch(label+fid);set(i.value);};return row(label,i);}
const pct=v=>Math.round(v)+'%',sec=v=>(+v).toFixed(1)+'초',int=v=>Math.round(v)+'';
function section(title,extra){const s=h('div','sec'),hh=h('h3');hh.append(document.createTextNode(title));if(extra){hh.append(h('span','sp'),extra);}s.append(hh);return s;}

/* ================= 위쪽 탭 ================= */
const TOP=[['src','소스 모니터'],['fx','효과 컨트롤'],['kfa','애니메이션 컨트롤'],['lum','Lumetri 색상'],['gfx','기본 그래픽'],['snd','기본 사운드']];
const BOT=[['proj','프로젝트'],['eff','효과']];
const srcVid=document.createElement('video');srcVid.playsInline=true;srcVid.preload='auto';
function renderPanels(){
  if(!cur)return;liveUpd=[];previews=[];
  const tt=$('topTabs');tt.textContent='';
  for(const[k,n]of TOP){const b=h('button',topTab===k?'on':'',n);b.onclick=()=>{topTab=k;renderPanels();};tt.append(b);}
  const bt=$('botTabs');bt.textContent='';
  for(const[k,n]of BOT){const b=h('button',botTab===k?'on':'',n);b.onclick=()=>{botTab=k;renderPanels();};bt.append(b);}
  mirInit();if(mirSnap&&(mirSnap.id!==selId||selIds.size<2))mirSnap=null;
  const el=$('topBody'),sy=el.scrollTop;el.textContent='';if(topTab!=='src')srcVid.pause();
  ({src:panelSource,fx:panelFx,kfa:panelKfa,lum:panelLum,gfx:panelGfx,snd:panelSnd}[topTab]||panelFx)(el);el.scrollTop=sy;
  const eb=$('botBody');eb.textContent='';(botTab==='proj'?panelProject:panelEffects)(eb);
}
/* ===== 여러 클립 함께 바꾸기 =====
   클립을 여러 개 선택한 채 패널에서 무엇이든(값·색·효과·애니메이션·전환…) 바꾸면, 대표 클립에서 바뀐 항목만 골라 나머지 선택 클립에도 넣는다.
   패널의 조작 직전에 대표 클립을 찍어 두고, 조작 직후에 달라진 항목을 찾아 복사하는 방식이라 새로 만드는 조절 항목에도 저절로 적용된다. */
const MIR_SKIP=new Set(['id','kind','src','tr','start','in','out','link','grp','text','speed','vab','name']);
let mirSnap=null,mirToastAt=0;
const mirPlain=v=>v&&typeof v==='object'&&!Array.isArray(v)&&!('k' in v);
function mirTake(){const c=byId(selId);mirSnap=c&&selIds.size>1?{id:c.id,js:JSON.stringify(c)}:null;}
function mirDiff(a,b,path,out){   // a: 전, b: 후
  for(const k of new Set([...Object.keys(a||{}),...Object.keys(b||{})])){
    if(!path.length&&MIR_SKIP.has(k))continue;const x=a?a[k]:undefined,y=b?b[k]:undefined;
    if(JSON.stringify(x)===JSON.stringify(y))continue;
    if(mirPlain(x)&&mirPlain(y))mirDiff(x,y,[...path,k],out);else out.push([[...path,k],y]);}
}
function mirApply(){
  const sn=mirSnap;if(!sn)return;const c=byId(sn.id);if(!c||selIds.size<2||!selIds.has(c.id)){mirSnap=null;return;}
  const now=JSON.stringify(c);if(now===sn.js)return;
  const ch=[];mirDiff(JSON.parse(sn.js),JSON.parse(now),[],ch);mirSnap={id:c.id,js:now};if(!ch.length)return;
  let n=0;
  for(const q of selected()){if(q===c)continue;let hit=false;
    for(const[path,v]of ch){
      // 같은 종류의 클립이면 그대로, 다른 종류(예: 영상과 그 소리)면 그 클립에도 있는 항목만
      if(q.kind!==c.kind&&!(path[0] in q))continue;
      let o=q,ok=true;for(let i=0;i<path.length-1;i++){if(!mirPlain(o[path[i]])){if(o[path[i]]==null&&q.kind===c.kind)o[path[i]]={};else{ok=false;break;}}o=o[path[i]];}
      if(!ok)continue;const k=path[path.length-1];
      if(v===undefined)delete o[k];else o[k]=JSON.parse(JSON.stringify(v));hit=true;}
    if(hit)n++;}
  if(n){draw();renderTimeline();const t1=performance.now();if(t1-mirToastAt>4000){mirToastAt=t1;toast(`선택한 클립 ${n+1}개에 함께 적용했습니다.`);}}
}
function mirInit(){
  const el=$('topBody');if(!el||el.dataset.mir)return;el.dataset.mir=1;
  for(const ev of ['pointerdown','keydown','focusin'])el.addEventListener(ev,()=>{if(!mirSnap||mirSnap.id!==selId)mirTake();},true);
  for(const ev of ['input','change','click','focusout','keyup','pointerup'])el.addEventListener(ev,()=>{if(selIds.size>1){if(!mirSnap)mirTake();else mirApply();}else mirSnap=null;});
}
function need(el,ok,msg){if(ok)return true;el.append(h('p','hint',msg));return false;}
function panelSource(el){
  const s=S[srcId];
  if(!need(el,s,'프로젝트 패널에서 소스를 두 번 누르면 여기에서 미리 보고, 쓸 구간만 시작(I)·끝(O)으로 표시해 타임라인에 넣을 수 있습니다.'))return;
  const v=h('div');v.id='srcView';
  const timed=s.type==='video'||s.type==='audio';
  if(timed&&!s.offline){if(srcVid.dataset.sid!==s.id||srcVid.src!==s.url){srcVid.src=s.url;srcVid.dataset.sid=s.id;}v.append(srcVid);}
  else{const ph=h('div','ph',s.offline?'미디어 오프라인':s.name);if(s.thumb){ph.textContent='';ph.style.background=`#000 url(${s.thumb}) center/contain no-repeat`;}v.append(ph);}
  if(timed&&!s.offline){
    if(s.mi==null)s.mi=0;if(s.mo==null)s.mo=s.duration;
    const r=h('input');r.type='range';r.min=0;r.max=s.duration;r.step=.01;r.value=srcVid.currentTime||0;r.setAttribute('aria-label','소스 위치');
    r.oninput=()=>{srcVid.pause();srcVid.currentTime=+r.value;};
    const info=h('span','tc num');const upd=()=>{info.textContent=`${tcf(srcVid.currentTime||0)}  시작 ${tcf(s.mi)} · 끝 ${tcf(s.mo)}`;};upd();
    liveUpd.push(()=>{if(document.activeElement!==r)r.value=srcVid.currentTime;upd();if(!srcVid.paused&&srcVid.currentTime>=s.mo)srcVid.pause();});
    const line=h('div','row');line.style.margin=0;line.append(r);v.append(line);
    const bar=h('div','transport');bar.style.padding='0';
    const mk=(txt,ti,fn,cls)=>{const b=h('button',cls||'',txt);b.title=ti;b.onclick=fn;return b;};
    bar.append(info,mk('{ 시작','I',()=>srcMark('i')),mk('▶','재생/정지',()=>{srcVid.paused?srcVid.play().catch(()=>{}):srcVid.pause();}),mk('끝 }','O',()=>srcMark('o')),
      mk('삽입',', (쉼표)',()=>addFromSource(s.id,'insert')),mk('덮어쓰기','. (마침표)',()=>addFromSource(s.id,'over'),'primary'));
    v.append(bar);
  }else{
    const bar=h('div','transport');bar.style.padding='0';const a=h('button',null,'삽입'),b=h('button','primary','덮어쓰기');
    a.onclick=()=>addFromSource(s.id,'insert');b.onclick=()=>addFromSource(s.id,'over');bar.append(a,b);v.append(h('span'),bar);
  }
  el.append(v);
}
function srcMark(k){const s=S[srcId];if(!s||topTab!=='src')return;const x=srcVid.currentTime||0;
  if(k==='i'){s.mi=Math.min(x,s.duration-.1);if(s.mo<=s.mi)s.mo=s.duration;}else{s.mo=Math.max(x,.1);if(s.mi>=s.mo)s.mi=0;}}
function transRow(id,key,label){
  const C=()=>byId(id),d=h('div','row'),l=h('label',null,label),s=h('select');
  const opts=key==='tin'?[['','없음'],...TRANS]:[['','없음'],['dissolve','디졸브'],['dip','검정으로 페이드'],['white','흰색으로 페이드']];
  for(const[v,n]of opts){const o=h('option',null,n);o.value=v;s.append(o);}
  const c=C();s.value=c[key]?c[key].type:'';s.id='f'+(++fid);l.htmlFor=s.id;
  s.onchange=()=>{const c=C();pushHistory();c[key]=s.value?{type:s.value,dur:c[key]?c[key].dur:Math.min(.6,dur(c)/2)}:null;refresh(true);};
  d.append(l,s);
  if(c[key]){const n=h('input');n.type='number';n.min=.1;n.step=.1;n.value=c[key].dur.toFixed(1);n.style.flex='0 0 62px';n.setAttribute('aria-label',label+' 길이(초)');
    n.onchange=()=>{const c=C(),x=parseFloat(n.value);if(isFinite(x)&&c[key]){pushHistory();c[key].dur=clamp(x,.1,dur(c));refresh(true);}};d.append(n,h('span','val','초'));}
  return d;
}
function linkTools(el,c){
  if(c.kind==='video'&&!c.link&&S[c.src]&&S[c.src].type==='video'){const b=h('button',null,'🔊 오디오 분리');b.onclick=()=>detachAudio(c);el.append(b);}
  if(c.link){const b=h('button',null,'🔗 연결 해제');b.title='영상과 소리를 따로 움직이게 합니다';b.onclick=()=>{selectOnly(c.id);toggleLink();};el.append(b);}
}
/* ================= 애니메이션 컨트롤 (키프레임 가속 곡선) ================= */
function panelKfa(el){
  {const r=h('div','kfa');el.append(r);el=r;}
  const c=byId(selId);
  if(!need(el,c,'타임라인에서 클립을 선택하세요. 키프레임(⏱)을 켠 속성의 움직임을 여기서 곡선으로 조절합니다.'))return;
  const id=c.id,C=()=>byId(id);
  el.append(h('h3',null,clipLabel(c)));
  const anim=ANIM.filter(p=>isAnim(c,p)&&(c.kind==='audio'?p==='vol':p!=='vol'||hasAudio(c)));
  if(!anim.length){
    el.append(h('p','hint','아직 키프레임이 없습니다. 아래에서 움직일 속성을 고르면 지금 위치와 1초 뒤에 키프레임 두 개를 만들어 드립니다. 효과 컨트롤의 ⏱로 직접 켜도 됩니다.'));
    const pr=h('div','props');
    for(const p of (c.kind==='audio'?['vol']:['x','y','scale','rot','op'])){const b=h('button',null,'+ '+PNAME[p]);
      b.onclick=()=>{const cc=C();if(!cc)return;pushHistory();const u=uOf(cc),d=dur(cc),v=cc[p],u1=Math.min(d,u+1),u0=u1-u<.2?Math.max(0,u-1):u;
        const v2=p==='x'?v+20:p==='y'?v-15:p==='scale'?v*1.3:p==='rot'?v+90:p==='op'?(v>50?0:100):v;
        cc[p]={k:[[+u0.toFixed(3),v,'io'],[+(u0===u?u1:u).toFixed(3),u0===u?v2:v]]};if(u0!==u)cc[p].k[0][1]=v2;
        kfSel={id,p,i:0};refresh(true);};pr.append(b);}
    el.append(pr);return;
  }
  if(!kfSel||kfSel.id!==id||!anim.includes(kfSel.p)){
    const u=uOf(c);let best=null;for(const p of anim){const k=c[p].k;for(let i=0;i<k.length-1;i++)if(!best||Math.abs(k[i][0]-u)<best.d)best={p,i,d:Math.abs(k[i][0]-u)};}
    kfSel=best?{id,p:best.p,i:best.i}:{id,p:anim[0],i:0};
  }
  const P0=()=>kfSel.p,K=()=>{const cc=C();return cc&&isAnim(cc,P0())?cc[P0()].k:null;};
  if(K()&&kfSel.i>K().length-1)kfSel.i=Math.max(0,K().length-2);
  // 속성 칩
  const pr=h('div','props');
  for(const p of anim){const b=h('button',p===kfSel.p?'on':'',`${PNAME[p]} · ${c[p].k.length}`);b.onclick=()=>{kfSel={id,p,i:0};renderPanels();};pr.append(b);}
  el.append(pr);
  const allP=h('label','hint');const ap=h('input');ap.type='checkbox';ap.checked=window._kfaAll!==false;ap.onchange=()=>window._kfaAll=ap.checked;
  allP.append(ap,document.createTextNode(' 같은 시점의 다른 속성(위치·비율 등)에도 함께 적용'));allP.style.display='block';
  // 키프레임 목록
  const lst=h('div','klist');
  const k=K();
  if(k.length<2)lst.append(h('p','hint','키프레임이 하나뿐입니다. 재생 헤드를 옮긴 뒤 효과 컨트롤의 ◆를 눌러 하나 더 만드세요.'));
  k.forEach((q,i)=>{
    const r=h('div','krow'+(i===kfSel.i?' on':''));
    const ek=kEaseKind(q[2]);
    r.append(h('span','num',`◆ ${q[0].toFixed(2)}초`),h('span','num',fmtV(P0(),q[1])));
    if(i<k.length-1){const sl=h('select');for(const kk of ['lin','in','out','io','fast','snap','back','hold','custom']){if(kk==='custom'&&ek!=='custom')continue;const o=h('option',null,KEASE_NAME[kk]);o.value=kk;sl.append(o);}
      sl.value=ek;sl.onclick=e=>e.stopPropagation();
      sl.onchange=()=>{const cc=C();pushHistory();const e2=sl.value==='lin'?null:sl.value;if(ap.checked)setEaseAt(cc,q[0],e2);else setEaseAt(cc,q[0],e2,P0());kfSel.i=i;renderTimeline();renderPanels();};
      r.append(sl);}else r.append(h('span','hint','(마지막)'));
    r.onclick=()=>{kfSel.i=Math.min(i,k.length-2<0?0:k.length-2);const cc=C();if(cc)seek(cc.start+q[0]);renderPanels();};
    lst.append(r);
  });
  const lsec=section('키프레임 목록');lsec.append(lst);
  if(k.length<2){el.append(lsec);return;}
  // 곡선 편집기
  const sec=section(`가속 곡선 · ${k[kfSel.i][0].toFixed(2)}초 → ${k[kfSel.i+1][0].toFixed(2)}초`);
  const box=h('div','curve');
  const cv=h('canvas');cv.width=560;cv.height=250;
  const pv=h('canvas');pv.width=560;pv.height=60;
  const pres=h('div','presets');
  const info=h('p','hint','노란 점 두 개를 끌어 속도를 바꿉니다. 곡선이 가파른 곳이 빠르게, 평평한 곳이 천천히 움직이는 구간입니다. 위쪽으로 넘기면 목표를 지나쳤다 돌아옵니다.');
  box.append(pres,cv,pv,info);sec.append(box,allP);el.append(sec,lsec);
  const PAD={l:46,r:18,t:28,b:28},W=cv.width,H=cv.height,gw=W-PAD.l-PAD.r,gh=H-PAD.t-PAD.b;
  const YMIN=-.5,YMAX=1.5;
  const X=x=>PAD.l+x*gw,Y=y=>PAD.t+(1-(y-YMIN)/(YMAX-YMIN))*gh;
  const IX=px=>(px-PAD.l)/gw,IY=py=>YMIN+(1-(py-PAD.t)/gh)*(YMAX-YMIN);
  const cur=()=>{const q=K()&&K()[kfSel.i];return q?q[2]:null;};
  let mode='val';
  const draw=()=>{
    const g=cv.getContext('2d'),e=cur(),hold=e==='hold',b=kEaseBez(e);
    g.clearRect(0,0,W,H);
    g.fillStyle='#11151d';g.fillRect(0,0,W,H);
    g.strokeStyle='#ffffff10';g.lineWidth=1;
    for(let i=0;i<=10;i++){g.beginPath();g.moveTo(X(i/10),Y(YMIN));g.lineTo(X(i/10),Y(YMAX));g.stroke();}
    for(let y=-.5;y<=1.51;y+=.25){g.beginPath();g.moveTo(X(0),Y(y));g.lineTo(X(1),Y(y));g.stroke();}
    g.strokeStyle='#ffffff30';g.setLineDash([4,4]);
    for(const y of[0,1]){g.beginPath();g.moveTo(X(0),Y(y));g.lineTo(X(1),Y(y));g.stroke();}g.setLineDash([]);
    g.fillStyle='#9aa3b5';g.font='12px Pretendard, sans-serif';g.textAlign='right';
    const kk=K(),a=kk[kfSel.i],bb=kk[kfSel.i+1];
    g.fillText(fmtV(P0(),bb[1]),PAD.l-6,Y(1)+4);g.fillText(fmtV(P0(),a[1]),PAD.l-6,Y(0)+4);
    g.textAlign='left';g.fillText(mode==='val'?'값 (시작 → 끝)':'속도',8,18);
    g.textAlign='center';g.fillText(a[0].toFixed(2)+'초',X(0),H-10);g.fillText(bb[0].toFixed(2)+'초',X(1),H-10);g.fillText('시간 →',X(.5),H-10);
    if(mode==='val'){
      g.strokeStyle='#2fd5c5';g.lineWidth=3;g.beginPath();
      if(hold){g.moveTo(X(0),Y(0));g.lineTo(X(1),Y(0));g.lineTo(X(1),Y(1));}
      else for(let i=0;i<=120;i++){const x=i/120;const y=kEase(e,x);i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y));}
      g.stroke();
      if(!hold){
        g.strokeStyle='#ffd25a88';g.lineWidth=1.5;
        g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(b[0]),Y(b[1]));g.stroke();
        g.beginPath();g.moveTo(X(1),Y(1));g.lineTo(X(b[2]),Y(b[3]));g.stroke();
        for(const[hx,hy]of[[b[0],b[1]],[b[2],b[3]]]){g.fillStyle='#ffd25a';g.beginPath();g.arc(X(hx),Y(hy),8,0,7);g.fill();g.strokeStyle='#000a';g.lineWidth=1.5;g.stroke();}
      }
    }else{
      const sp=[];let mx=0;
      for(let i=0;i<=120;i++){const x=i/120,d=.004;const v=hold?0:(kEase(e,Math.min(1,x+d))-kEase(e,Math.max(0,x-d)))/((Math.min(1,x+d)-Math.max(0,x-d))||1);sp.push(v);mx=Math.max(mx,Math.abs(v));}
      mx=Math.max(mx,1.2);g.strokeStyle='#ff9f5a';g.lineWidth=3;g.beginPath();
      sp.forEach((v,i)=>{const px=X(i/120),py=Y(YMIN+(v/mx+.25)*(YMAX-YMIN)/1.5);i?g.lineTo(px,py):g.moveTo(px,py);});g.stroke();
      g.fillStyle='#9aa3b5';g.textAlign='left';g.fillText('위로 갈수록 빠름 · 점을 끌려면 "값" 그래프로 바꾸세요',X(0)+6,PAD.t-10);
    }
    // 재생 위치 표시
    const cc=C();if(cc){const u=uOf(cc);if(u>=a[0]&&u<=bb[0]){const x=(u-a[0])/((bb[0]-a[0])||1);g.strokeStyle='#ff5a7a';g.lineWidth=1.5;g.beginPath();g.moveTo(X(x),Y(YMIN));g.lineTo(X(x),Y(YMAX));g.stroke();}}
    // 모드 버튼 영역
    g.textAlign='right';g.fillStyle=mode==='val'?'#2fd5c5':'#9aa3b5';g.fillText('값',W-58,18);g.fillStyle=mode==='spd'?'#ff9f5a':'#9aa3b5';g.fillText('속도',W-16,18);
    g.fillStyle='#9aa3b5';g.fillText('|',W-44,18);
  };
  // 미리보기 공 (반복 재생)
  const t0=performance.now();
  const anim2=()=>{if(!pv.isConnected)return;const g=pv.getContext('2d'),w=pv.width,hh=pv.height,e=cur();
    g.clearRect(0,0,w,hh);g.fillStyle='#0c0f15';g.fillRect(0,0,w,hh);
    const cyc=1.6,ph=((performance.now()-t0)/1000)%(cyc+.5),x=Math.min(1,ph/cyc);
    const lin=x,ey=kEase(e,x);
    g.strokeStyle='#ffffff18';g.beginPath();g.moveTo(30,hh/2);g.lineTo(w-30,hh/2);g.stroke();
    const px=v=>30+(w-60)*v;
    g.fillStyle='#ffffff30';g.beginPath();g.arc(px(lin),hh/2,6,0,7);g.fill();
    g.fillStyle='#2fd5c5';g.beginPath();g.arc(px(ey),hh/2,11,0,7);g.fill();
    g.fillStyle='#9aa3b5';g.font='11px Pretendard, sans-serif';g.fillText('흐린 점 = 선형 · 청록 점 = 지금 곡선',8,12);
    requestAnimationFrame(anim2);};
  requestAnimationFrame(anim2);
  // 프리셋
  const mkPre=()=>{pres.textContent='';const ek=kEaseKind(cur());
    for(const kk of['lin','in','out','io','fast','snap','back','hold']){const b=h('button',ek===kk?'on':'',KEASE_NAME[kk].replace(/ \(.*\)/,''));
      b.onclick=()=>{const cc=C(),q=K()[kfSel.i];pushHistory();const e2=kk==='lin'?null:kk;if(ap.checked)setEaseAt(cc,q[0],e2);else setEaseAt(cc,q[0],e2,P0());mkPre();draw();renderTimeline();};pres.append(b);}};
  mkPre();draw();
  liveUpd.push(draw);
  // 드래그
  let drag=-1;
  const pos=ev=>{const R=cv.getBoundingClientRect();return[(ev.clientX-R.left)*W/R.width,(ev.clientY-R.top)*H/R.height];};
  cv.onpointerdown=ev=>{const[mx,my]=pos(ev);
    if(my<26&&mx>W-80){mode=mx>W-44?'spd':'val';draw();return;}
    if(mode!=='val'||cur()==='hold')return;
    const b=kEaseBez(cur());const d0=Math.hypot(mx-X(b[0]),my-Y(b[1])),d1=Math.hypot(mx-X(b[2]),my-Y(b[3]));
    drag=d0<d1?0:1;if(Math.min(d0,d1)>40){drag=-1;return;}
    pushHistory();cv.setPointerCapture(ev.pointerId);};
  cv.onpointermove=ev=>{if(drag<0){const[mx,my]=pos(ev);const b=kEaseBez(cur());cv.style.cursor=mode==='val'&&Math.min(Math.hypot(mx-X(b[0]),my-Y(b[1])),Math.hypot(mx-X(b[2]),my-Y(b[3])))<40?'grab':'default';return;}
    const[mx,my]=pos(ev),b=kEaseBez(cur());
    b[drag*2]=+clamp(IX(mx),0,1).toFixed(3);b[drag*2+1]=+clamp(IY(my),YMIN,YMAX).toFixed(3);
    const cc=C(),q=K()[kfSel.i];if(ap.checked)setEaseAt(cc,q[0],b);else setEaseAt(cc,q[0],b,P0());
    draw();mkPre();};
  cv.onpointerup=ev=>{if(drag>=0){drag=-1;renderTimeline();}};
  cv.ondblclick=()=>{const cc=C(),q=K()[kfSel.i];pushHistory();if(ap.checked)setEaseAt(cc,q[0],null);else setEaseAt(cc,q[0],null,P0());draw();mkPre();renderTimeline();};
}
function fmtV(p,v){v=+v;return p==='op'||p==='vol'?Math.round(v)+'%':p==='rot'?Math.round(v)+'°':p==='scale'?Math.round(v)+'%':v.toFixed(1);}
/* ================= 모션 트래킹 (대상 자동 따라가기) ================= */
let trackPick=null,trackLive=null,trackJob=null;
function trackTargets(c){
  // 이 클립과 시간이 겹치는 영상 클립(아래 트랙 우선)
  const ti=VT.indexOf(c.tr);
  return P.clips.filter(v=>v.kind==='video'&&S[v.src]&&S[v.src].type==='video'&&!S[v.src].offline&&v.start<end(c)-.05&&end(v)>c.start+.05)
    .sort((a,b)=>{const ia=VT.indexOf(a.tr),ib=VT.indexOf(b.tr);const da=ia<ti?0:1,db=ib<ti?0:1;return da-db||ib-ia;});
}
/* 영상 픽셀 → 프로젝트 화면 좌표 (클립의 위치·비율·회전·맞춤 반영) */
function vidToScr(v,u,sw,sh,px,py){
  const k=v.fit==='cover'?Math.max(W/sw,H/sh):v.fit==='none'?1:Math.min(W/sw,H/sh),anc=ANCH[v.anchor]||ANCH.mc;
  let lx=anc[0]*sw*k/2+(px-sw/2)*k,ly=anc[1]*sh*k/2+(py-sh/2)*k;
  const sc=val(v,'scale',u)/100,fl=v.fx&&v.fx.flip?-1:1,a=val(v,'rot',u)*Math.PI/180;
  lx*=sc*fl;ly*=sc;
  return[W*val(v,'x',u)/100+lx*Math.cos(a)-ly*Math.sin(a),H*val(v,'y',u)/100+lx*Math.sin(a)+ly*Math.cos(a),k*sc];
}
function scrToVid(v,u,sw,sh,X,Y){
  const k=v.fit==='cover'?Math.max(W/sw,H/sh):v.fit==='none'?1:Math.min(W/sw,H/sh),anc=ANCH[v.anchor]||ANCH.mc;
  const sc=val(v,'scale',u)/100,fl=v.fx&&v.fx.flip?-1:1,a=-val(v,'rot',u)*Math.PI/180;
  let dx=X-W*val(v,'x',u)/100,dy=Y-H*val(v,'y',u)/100;
  let lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);lx/=sc*fl;ly/=sc;
  return[(lx-anc[0]*sw*k/2)/k+sw/2,(ly-anc[1]*sh*k/2)/k+sh/2,k*sc];
}
function grayOf(g,w,h){const d=g.getImageData(0,0,w,h).data,o=new Float32Array(w*h*3);for(let i=0,j=0;j<o.length;i+=4,j+=3){o[j]=d[i];o[j+1]=d[i+1];o[j+2]=d[i+2];}return o;}
function patchOf(img,iw,ih,cx,cy,tw,th){const o=new Float32Array(tw*th*3);const x0=Math.round(cx-tw/2),y0=Math.round(cy-th/2);
  for(let y=0;y<th;y++){const yy=clamp(y0+y,0,ih-1);for(let x=0;x<tw;x++){const si=(yy*iw+clamp(x0+x,0,iw-1))*3,di=(y*tw+x)*3;o[di]=img[si];o[di+1]=img[si+1];o[di+2]=img[si+2];}}return o;}
const wCache=new Map();
function centerW(tw,th){const k=tw+'x'+th;let w=wCache.get(k);if(w)return w;w=new Float32Array(tw*th*3);let sw=0;
  for(let y=0;y<th;y++)for(let x=0;x<tw;x++){const dx=(x+.5)/tw-.5,dy=(y+.5)/th-.5,v=Math.exp(-(dx*dx+dy*dy)/(2*.3*.3));for(let c=0;c<3;c++){w[(y*tw+x)*3+c]=v;sw+=v;}}
  w.sum=sw;wCache.set(k,w);return w;}
function normPatch(p,tw,th){const w=centerW(tw,th);let m=0;for(let i=0;i<p.length;i++)m+=w[i]*p[i];m/=w.sum;let s2=0;const o=new Float32Array(p.length),raw=new Float32Array(p.length);
  for(let i=0;i<p.length;i++){const d=p[i]-m;raw[i]=d;o[i]=w[i]*d;s2+=w[i]*d*d;}return{d:o,raw,n:Math.sqrt(s2)||1,w};}
/* 정규화 상관(NCC)으로 탐색 창 안에서 가장 닮은 자리 찾기 */
function matchNCC(img,iw,ih,T,tw,th,cx,cy,R){
  const td=T.d,tn=T.n,tw8=T.w,wsum=tw8.sum;let best=-2,bestP=-9,bx=cx,by=cy;const step=R>24?2:1;
  const scan=(xa,xb,ya,yb,st)=>{for(let py=ya;py<=yb;py+=st)for(let px=xa;px<=xb;px+=st){
    const x0=Math.round(px-tw/2),y0=Math.round(py-th/2);if(x0<0||y0<0||x0+tw>iw||y0+th>ih)continue;
    let sm=0,ss=0,sc=0;const w3=tw*3;
    for(let y=0;y<th;y++){const row=((y0+y)*iw+x0)*3,tr=y*w3;for(let x=0;x<w3;x++){const v=img[row+x],wv=tw8[tr+x]*v;sm+=wv;ss+=wv*v;sc+=v*td[tr+x];}}
    const varr=ss-sm*sm/wsum;if(varr<1e-3)continue;const r=sc/(Math.sqrt(varr)*tn),pen=r-.22*Math.hypot(px-cx,py-cy)/R;if(pen>bestP){bestP=pen;best=r;bx=px;by=py;}}};
  scan(Math.round(cx-R),Math.round(cx+R),Math.round(cy-R),Math.round(cy+R),step);
  if(step>1)scan(bx-2,bx+2,by-2,by+2,1);
  return{x:bx,y:by,s:best};
}
function seekEl(el,t){return new Promise(res=>{let done=false;const f=()=>{if(done)return;done=true;el.removeEventListener('seeked',f);res();};
  el.addEventListener('seeked',f);try{el.currentTime=Math.max(0,Math.min(t,(el.duration||t+1)-.001));}catch(e){f();}setTimeout(f,4000);});}
function trackUI(txt,p){
  let b=$('trackbar');
  if(!b){b=h('div','updbar');b.id='trackbar';const s1=h('span'),pr=h('div','tprog'),bar=h('i');pr.append(bar);const st=h('button',null,'멈추기');
    st.onclick=()=>{if(trackJob)trackJob.stop=true;};b.append(s1,pr,st);document.body.append(b);b._s=s1;b._i=bar;}
  b._s.textContent=txt;b._i.style.width=Math.round(clamp(p,0,1)*100)+'%';
}
async function startTracking(id,vid,box){
  const c=byId(id),v=byId(vid);if(!c||!v){toast('클립을 찾지 못했습니다.');return;}
  const s=S[v.src];if(!s||!s.url){toast('영상 파일을 찾지 못했습니다.');return;}
  if(trackJob){toast('이미 추적 중입니다.');return;}
  const job=trackJob={stop:false};setPlaying(false);
  const T0=t,fps=c.trackFps||12;
  const el=document.createElement('video');el.muted=true;el.preload='auto';el.playsInline=true;el.src=s.url;
  trackUI('영상 여는 중…',0);
  await new Promise(r=>{if(el.readyState>=1)r();el.onloadedmetadata=()=>r();el.onerror=()=>r();setTimeout(r,20000);});
  const sw=el.videoWidth,sh=el.videoHeight;
  if(!sw||!sh){trackJob=null;$('trackbar')&&$('trackbar').remove();toast('이 영상은 분석할 수 없습니다.');return;}
  // 대상 크기에 맞춰 분석 해상도 정하기 (템플릿 최대 44px)
  const u0v=T0-v.start;
  const [vx,vy,kk]=scrToVid(v,u0v,sw,sh,box.x+box.w/2,box.y+box.h/2);
  const bwv=box.w/kk,bhv=box.h/kk;
  const ds=clamp(44/Math.max(bwv,bhv),.04,1),iw=Math.max(16,Math.round(sw*ds)),ih=Math.max(16,Math.round(sh*ds));
  const tw=Math.max(8,Math.round(bwv*ds)),th=Math.max(8,Math.round(bhv*ds));
  const wc=document.createElement('canvas');wc.width=iw;wc.height=ih;const wg=wc.getContext('2d',{willReadFrequently:true});
  const grab=async tt=>{const st=v.in+(tt-v.start)*v.speed;await seekEl(el,st);wg.drawImage(el,0,0,iw,ih);return grayOf(wg,iw,ih);};
  const cu0=T0-c.start,gx0=val(c,'x',cu0),gy0=val(c,'y',cu0);
  const [sx0,sy0]=vidToScr(v,u0v,sw,sh,vx,vy);
  let img=await grab(T0);
  let T=normPatch(patchOf(img,iw,ih,vx*ds,vy*ds,tw,th),tw,th);const T1=T;
  const lo=Math.max(c.start,v.start),hi=Math.min(end(c),end(v))-.001;
  const pts=[{t:T0,x:gx0,y:gy0}];
  const span=Math.max(.001,(hi-T0)+(T0-lo));let doneT=0,lost=0;
  const R=Math.max(6,Math.round(Math.max(tw,th)*.9));
  let dir=1,cx,cy,vxp,vyp;
  const reset=d=>{dir=d;cx=vx*ds;cy=vy*ds;vxp=0;vyp=0;T=T1;lost=0;};
  const step=(tt,img)=>{
    let m=matchNCC(img,iw,ih,T,tw,th,cx+vxp,cy+vyp,R);
    if(m.s<.5&&(vxp||vyp)){const m2=matchNCC(img,iw,ih,T,tw,th,cx,cy,R);if(m2.s>m.s)m=m2;}
    if(m.s<.35){lost++;if(lost>=Math.max(4,fps*.6))return false;}
    else{lost=0;vxp=(m.x-cx)*.7+vxp*.3;vyp=(m.y-cy)*.7+vyp*.3;cx=m.x;cy=m.y;
      if(m.s>.85){const nP=patchOf(img,iw,ih,cx,cy,tw,th),mix=new Float32Array(nP.length),pm=normPatch(nP,tw,th);
        for(let i=0;i<mix.length;i++)mix[i]=T1.raw[i]*.5+T.raw[i]*.35+pm.raw[i]*.15;T=normPatch(mix,tw,th);}}
    const[X,Y]=vidToScr(v,tt-v.start,sw,sh,cx/ds,cy/ds);
    pts.push({t:tt,x:+(gx0+(X-sx0)/W*100).toFixed(3),y:+(gy0+(Y-sy0)/H*100).toFixed(3),bad:lost>0});
    trackLive={x:X-tw/ds*kk/2,y:Y-th/ds*kk/2,w:tw/ds*kk,h:th/ds*kk};
    doneT=dir>0?tt-T0:(hi-T0)+(T0-tt);trackUI(`대상 따라가는 중… ${Math.round(doneT/span*100)}%`,doneT/span);
    t=tt;draw();return true;
  };
  // 앞으로: 영상을 재생하면서 프레임을 받아 분석 (탐색보다 훨씬 빠름)
  const seqForward=()=>new Promise(async res=>{
    if(!el.requestVideoFrameCallback){res(false);return;}
    await seekEl(el,v.in+(T0-v.start)*v.speed);
    let next=T0+1/fps,stopped=false,last=performance.now();
    const fin=ok=>{if(stopped)return;stopped=true;clearInterval(wd);try{el.pause();}catch(e){}res(ok);};
    const cb=(now,meta)=>{if(stopped)return;last=performance.now();const tt=v.start+(meta.mediaTime-v.in)/v.speed;
      if(job.stop||tt>hi){fin(true);return;}
      if(tt>=next-.25/fps){wg.drawImage(el,0,0,iw,ih);if(!step(tt,grayOf(wg,iw,ih))){fin(true);return;}next=tt+1/fps;}
      el.requestVideoFrameCallback(cb);};
    const wd=setInterval(()=>{if(performance.now()-last>8000)fin(pts.length>1);},1000);
    el.onended=()=>fin(true);
    el.requestVideoFrameCallback(cb);el.playbackRate=Math.min(4,1.5*(v.speed||1));
    try{await el.play();}catch(e){fin(false);}
  });
  reset(1);
  const okSeq=hi>T0+1/fps?await seqForward():true;
  if(!okSeq&&!job.stop){reset(1);for(let tt=T0+1/fps;tt<=hi;tt+=1/fps){if(job.stop)break;if(!step(tt,await grab(tt)))break;}}
  if(!job.stop){reset(-1);for(let tt=T0-1/fps;tt>=lo;tt-=1/fps){if(job.stop)break;if(!step(tt,await grab(tt)))break;}}
  el.removeAttribute('src');el.load();trackLive=null;trackJob=null;$('trackbar')&&$('trackbar').remove();t=T0;
  const good=pts.filter(p=>!p.bad).sort((a,b)=>a.t-b.t);
  if(good.length<3){toast('대상을 따라가지 못했습니다. 무늬가 뚜렷한 부분을 조금 크게 감싸 보세요.');draw();return;}
  pushHistory();
  const cc=byId(id);
  const simp=(arr,key)=>{const out=[arr[0]];for(let i=1;i<arr.length-1;i++){const a=out[out.length-1],b=arr[i+1],p=arr[i];
      const f=(p.t-a.t)/((b.t-a.t)||1),pred=a[key]+(b[key]-a[key])*f;if(Math.abs(pred-p[key])>.06)out.push(p);}out.push(arr[arr.length-1]);
    return out.map(p=>[+(p.t-cc.start).toFixed(3),p[key]]);};
  cc.x={k:simp(good,'x')};cc.y={k:simp(good,'y')};cc.track={vid,at:+T0.toFixed(3)};
  refresh(true);
  toast(`트래킹 완료 · 키프레임 ${cc.x.k.length+cc.y.k.length}개를 만들었습니다${job.stop?' (중간에 멈춤)':''}.`);
}
function trackSection(el,c){
  const id=c.id,C=()=>byId(id);
  const s=section('모션 트래킹 (대상 따라가기)');
  const vids=trackTargets(c);
  if(!vids.length){s.append(h('p','hint','이 클립과 같은 시간에 놓인 영상 클립이 있어야 합니다. 따라갈 대상이 나오는 영상을 아래 트랙에 놓아 주세요.'));el.append(s);return;}
  const sel=h('select');for(const v of vids){const o=h('option',null,clipLabel(v)+' ('+v.tr+')');o.value=v.id;sel.append(o);}
  if(c.track&&vids.some(v=>v.id===c.track.vid))sel.value=c.track.vid;
  s.append(row('따라갈 영상',sel));
  s.append(slider('분석 간격',4,30,1,()=>C().trackFps||12,v=>C().trackFps=v,v=>Math.round(v)+' 프레임/초'));
  const go=h('button','primary','🎯 화면에서 대상 고르기');
  go.onclick=()=>{const v=byId(sel.value);if(!v)return;
    if(t<Math.max(c.start,v.start)||t>Math.min(end(c),end(v))){seek(Math.max(c.start,v.start)+.01);}
    trackPick={id,vid:v.id,box:null};document.body.classList.add('picking');setPlaying(false);
    toast('프로그램 모니터에서 따라갈 대상을 네모로 감싸세요. (Esc: 취소)');};
  const clr=h('button',null,'트래킹 지우기');
  clr.onclick=()=>{const cc=C();if(!cc)return;pushHistory();const u=uOf(cc);for(const p of['x','y'])if(isAnim(cc,p))cc[p]=+val(cc,p,u).toFixed(2);delete cc.track;refresh(true);};
  const bt=h('div','chips');bt.append(go);if(c.track||isAnim(c,'x'))bt.append(clr);s.append(bt);
  s.append(h('p','hint',c.track?`트래킹이 적용되어 있습니다. 위치 X·Y 키프레임으로 저장되어 있어, 애니메이션 컨트롤에서 다듬거나 다시 고를 수 있습니다.`:
    '지금 재생 헤드 위치에서 대상을 네모로 감싸면 앞뒤로 영상을 분석해 이 클립이 대상을 따라다니도록 위치 키프레임을 만듭니다. 자막·스티커·모양 모두 됩니다.'));
  el.append(s);
}
function panelFx(el){
  const c=byId(selId);if(!need(el,c,'타임라인에서 클립을 선택하면 위치·비율·불투명도·전환·효과를 여기에서 조절합니다. ⏱를 켜면 그 값이 키프레임으로 움직입니다.'))return;
  const id=c.id,C=()=>byId(id);
  const top=h('h3');top.append(document.createTextNode(clipLabel(c)));el.append(top);
  const lt=h('div','chips');linkTools(lt,c);if(lt.childNodes.length)el.append(lt);
  if(c.kind==='adj'&&c.fxk){
    const s=section('트랙 효과');
    s.append(h('p','hint','이 클립이 놓인 구간 동안 아래 트랙의 화면 전체에 효과가 걸립니다. 클립 끝을 끌면 효과가 그만큼 길거나 짧아집니다.'),
      choice('효과',TFX.map(x=>[x[0],x[1]]),()=>C().fxk,v=>{C().fxk=v;renderTimeline();}),
      slider('세기',10,250,5,()=>C().fxS==null?100:C().fxS,v=>C().fxS=v,pct),
      slider('길이',.1,10,.05,()=>dur(C()),v=>{C().out=C().in+v;relayout();renderTimeline();},sec));
    if(TFX_COL.has(c.fxk))s.append(color('색',()=>C().fxC||'#ffffff',v=>C().fxC=v));
    if(TFX_PER.has(c.fxk))s.append(slider('주기 (박자 간격)',.06,2,.01,()=>C().fxP||.5,v=>C().fxP=v,sec));
    el.append(s);return;}
  if(isVis(c)&&c.kind!=='adj'){
    const s=section('모션');
    if(c.kind!=='text')s.append(anchorGrid(id));
    s.append(kfRow(id,'x','위치 X',-50,150,.5,pct),kfRow(id,'y','위치 Y',-50,150,.5,pct),kfRow(id,'scale','비율',5,400,1,pct),kfRow(id,'rot','회전',-180,180,1,v=>Math.round(v)+'°'));
    if(c.kind==='video'||c.kind==='image')s.append(choice('프레임 맞춤',[['contain','전체 보이기'],['cover','꽉 채우기'],['none','원본 크기']],()=>C().fit,v=>C().fit=v));
    if(c.kind==='video'||c.kind==='image'){const M=()=>{const x=C();x.mask=Object.assign({},MASK_DEF,x.mask);return x.mask;},ms=section('마스크 (오려내기)');
      ms.append(choice('모양',[['none','없음'],['circle','원'],['ellipse','타원'],['rect','사각형'],['round','둥근 사각형'],['text','글자']],()=>(C().mask&&C().mask.type)||'none',v=>{M().type=v;}));
      const mt=(C().mask&&C().mask.type)||'none';
      if(mt!=='none'){
        if(mt==='text'){const ti=h('textarea');ti.rows=2;ti.value=M().text;ti.oninput=()=>{M().text=ti.value;draw();};ti.onchange=()=>pushHistory();ms.append(row('글자',ti),
          slider('글자 크기',5,300,1,()=>M().size,v=>M().size=v,v=>v+'%'));}
        else if(mt==='circle')ms.append(slider('크기',5,200,1,()=>M().mw,v=>M().mw=v,v=>v+'%'));
        else ms.append(slider('가로 크기',5,200,1,()=>M().mw,v=>M().mw=v,v=>v+'%'),slider('세로 크기',5,200,1,()=>M().mh,v=>M().mh=v,v=>v+'%'));
        if(mt==='round')ms.append(slider('모서리 둥글기',0,100,1,()=>M().round,v=>M().round=v,v=>v+'%'));
        ms.append(slider('위치 X',-100,100,1,()=>M().mx,v=>M().mx=v,v=>v+'%'),slider('위치 Y',-100,100,1,()=>M().my,v=>M().my=v,v=>v+'%'),
          slider('가장자리 부드럽게',0,100,1,()=>M().feather,v=>M().feather=v,v=>v?v+'':'끔'),check('반전 (안쪽을 지우기)',()=>M().inv,v=>M().inv=v));
        ms.append(h('p','hint','영상·사진을 선택한 모양으로 오려 냅니다. 글자를 고르면 글자 모양 안에만 영상이 보입니다. (자막 클립에는 적용되지 않습니다)'));}
      s.append(ms);}
    s.append(slider('흐림 (가우시안 블러)',0,100,1,()=>C().fx.blur||0,v=>C().fx.blur=v,v=>v?v+'':'끔'));
    if(!isGfx(c))s.append(slider('선명하게',0,100,5,()=>C().fx.sharp||0,v=>C().fx.sharp=v,v=>v?v+'':'끔'),
      slider('채색 세기',0,100,5,()=>C().fx.tintA||0,v=>{C().fx.tintA=v;if(!C().fx.tint)C().fx.tint='#ff9a3c';},v=>v?v+'%':'끔'),color('채색 색',()=>C().fx.tint||'#ff9a3c',v=>{C().fx.tint=v;if(!C().fx.tintA)C().fx.tintA=50;}));
    if(c.kind==='video'||c.kind==='image')s.append(slider('흐린 배경 (빈 곳 채우기)',0,100,1,()=>C().bgb||0,v=>C().bgb=v,v=>v?v+'%':'끔'));
    el.append(s);
    if(c.kind!=='video'&&c.kind!=='adj')trackSection(el,c);
  }
  if(c.kind==='video'||c.kind==='image'){
    const T=()=>{const l=selected().filter(x=>x.kind==='video'||x.kind==='image');return l.length?l:[C()];},s=section('애니메이션 템플릿'),ch=h('div','gal');
    const back=q=>{if(q.vab){for(const pp of ['scale','x','y'])q[pp]=q.vab[pp];delete q.vab;}};   // 템플릿이 만든 키프레임을 원래 값으로 되돌린다(겹쳐 쌓이지 않게)
    for(const[n,o,kf]of VANIM){ch.append(drawCard(n,vanimDraw(o,kf),()=>{pushHistory();const l=T();
      for(const q of l){if(!o&&!kf){q.ain=q.aout=q.loop='none';back(q);continue;}
        if(o)Object.assign(q,o);if(kf){back(q);q.vab={scale:kfBase(q,'scale'),x:kfBase(q,'x'),y:kfBase(q,'y')};kf(q,dur(q));}}
      renderPanels();renderTimeline();draw();toast(`애니메이션: ${n}`+(l.length>1?` (${l.length}개에 적용)`:''));}));}
    const VIN=IN_ANIMS.filter(x=>x[0]!=='type'&&x[0]!=='char'),VLP=LOOP_ANIMS.filter(x=>x[0]!=='bend');
    s.append(h('p','hint','누르면 이 영상·사진에 움직임이 들어갑니다. 여러 클립을 함께 선택하면 한 번에 적용됩니다. 재생해서 확인해 보세요.'),ch,
      choice('등장',VIN,()=>C().ain||'none',v=>{for(const q of T()){q.ain=v;if(!q.ainD)q.ainD=.5;}}),slider('등장 길이',.1,3,.05,()=>C().ainD||.5,v=>{for(const q of T())q.ainD=v;},sec),
      choice('퇴장',OUT_ANIMS,()=>C().aout||'none',v=>{for(const q of T()){q.aout=v;if(!q.aoutD)q.aoutD=.5;}}),slider('퇴장 길이',.1,3,.05,()=>C().aoutD||.5,v=>{for(const q of T())q.aoutD=v;},sec),
      choice('반복',VLP,()=>C().loop||'none',v=>{for(const q of T()){q.loop=v;if(!q.loopD)q.loopD=1.2;if(q.loopS==null)q.loopS=100;}}),
      slider('반복 주기',.15,5,.05,()=>C().loopD||1.2,v=>{for(const q of T())q.loopD=v;},sec),slider('반복 세기',10,300,5,()=>C().loopS==null?100:C().loopS,v=>{for(const q of T())q.loopS=v;},pct));
    el.append(s);}
  if(isVis(c)){const s=section('불투명도');s.append(kfRow(id,'op','불투명도',0,100,1,pct));el.append(s);}
  const s2=section('속도 / 지속 시간');
  if(!isGen(c))s2.append(numIn('속도(%)',10,5,()=>C().speed*100,v=>setSpeed(C(),v)));
  else s2.append(numIn('길이(초)',.2,.1,()=>dur(C()),v=>{const c=C();c.out=c.in+v;clearRegion(c.tr,c.start,end(c),new Set([id]));}));
  s2.append(numIn('시작(초)',0,.1,()=>C().start,v=>{const c=C(),dl=v-c.start;for(const x of [c,...partners(c)]){x.start=Math.max(0,x.start+dl);clearRegion(x.tr,x.start,end(x),new Set([x.id]));}}));
  el.append(s2);
  if(isVis(c)){
    const s=section('전환');s.append(transRow(id,'tin','시작 전환'),transRow(id,'tout','끝 전환'));el.append(s);
    if(c.kind!=='text'){
      const X=()=>C().fx,f=section('비디오 효과');
      f.append(slider('가우시안 블러',0,30,.5,()=>X().blur,v=>X().blur=v,v=>v.toFixed(1)));
      f.append(check('흑백',()=>X().gray,v=>X().gray=v),check('좌우 뒤집기',()=>X().flip,v=>X().flip=v));
      if(c.kind==='video'||c.kind==='image')for(const[k,n]of [['cl','자르기 왼쪽'],['cr','자르기 오른쪽'],['ct','자르기 위'],['cb','자르기 아래']])
        f.append(slider(n,0,49,1,()=>X()[k],v=>X()[k]=v,pct));
      el.append(f);
    }
  }
  if(hasAudio(c)){const s=section('오디오');s.append(kfRow(id,'vol','볼륨',0,200,1,pct));el.append(s);}
}
function panelLum(el){
  const c=byId(selId);if(!need(el,c&&isVis(c)&&!isGfx(c),'영상·사진 클립이나 조정 레이어를 선택하면 색을 보정할 수 있습니다. 조정 레이어는 아래 트랙 전체에 한꺼번에 적용됩니다.'))return;
  const id=c.id,L=()=>byId(id).lum;
  el.append(h('h3',null,'기본 교정 · '+clipLabel(c)));
  el.append(slider('노출',-80,80,1,()=>L().exp,v=>L().exp=v,int),slider('대비',-60,80,1,()=>L().ct,v=>L().ct=v,int),
    slider('채도',0,220,1,()=>L().sat,v=>L().sat=v,pct),slider('색온도',-100,100,1,()=>L().temp,v=>L().temp=v,v=>(v>0?'따뜻 ':'차가움 ')+Math.abs(v)),
    slider('색조',-100,100,1,()=>L().tint,v=>L().tint=v,v=>(v>0?'자홍 ':'녹색 ')+Math.abs(v)));
  const s=section('크리에이티브');
  s.append(choice('Look',Object.entries(LOOKS).map(([k,v])=>[k,v[0]]),()=>L().look,v=>L().look=v),slider('비네팅',0,100,1,()=>L().vig,v=>L().vig=v,int));
  const b=h('button',null,'색 보정 초기화');b.onclick=()=>{pushHistory();byId(id).lum=baseV().lum;renderPanels();};s.append(b);el.append(s);
}
const FONTS=[['Pretendard','프리텐다드 (쇼츠 자막체)'],['Pretendard Black','프리텐다드 블랙'],['Noto Sans KR','본고딕 (Noto Sans)'],['Gothic A1','고딕 A1'],['Nanum Gothic','나눔고딕'],['IBM Plex Sans KR','IBM 플렉스'],['Orbit','오르빗'],['Gowun Dodum','고운돋움'],
  ['Nanum Myeongjo','나눔명조'],['Gowun Batang','고운바탕'],['Hahmlet','함렛'],['Song Myung','송명'],['Diphylleia','산들꽃(Diphylleia)'],
  ['Black Han Sans','검은고딕'],['Do Hyeon','도현'],['Jua','주아'],['Sunflower','해바라기'],['Gugi','구기'],['Bagel Fat One','베이글'],['Moirai One','모이라이'],
  ['Gaegu','개구'],['Nanum Pen Script','나눔손글씨 펜'],['Nanum Brush Script','나눔손글씨 붓'],['Gamja Flower','감자꽃'],['Hi Melody','하이멜로디'],['Poor Story','푸어스토리'],
  ['Single Day','싱글데이'],['Cute Font','귀여운 글꼴'],['Dongle','동글'],['Stylish','스타일리시'],['Yeon Sung','연성'],['East Sea Dokdo','동해독도'],['Dokdo','독도'],['Black And White Picture','흑백사진']];
const TPL=n=>{const x=TEMPLATES.find(q=>q[0]===n);return x?x[1]:TEMPLATES[2][1];};
const TEMPLATES=[
  ['숫자 카운터',{y:50,size:150,font:'Pretendard Black',fill:'#ffffff',strokes:[{c:'#000000',w:8}],cnt:{on:true,from:1,to:10,sec:0,delay:0,comma:true,ease:false,roll:true,pre:'',suf:'',pad:0},text:'1'}],
  ['구독자 카운터',{y:50,size:110,font:'Pretendard Black',grad:true,gstops:[{c:'#ffffff',p:0},{c:'#ffe14a',p:100}],gang:90,strokes:[{c:'#000000',w:7}],cnt:{on:true,from:0,to:10000,sec:2.5,delay:0,comma:true,ease:true,roll:false,pre:'구독자 ',suf:'명',pad:0},text:'구독자 0명'}],
  ['100점 (아래 하늘색 띠)',{y:50,size:130,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#2f4d9c',w:9},{c:'#1c3270',w:4}],band:true,bandC:'#9cc7f7',bandH:24,ain:'pop',ainD:.5,text:'100점 100점!'}],
  ['굵은 쇼츠 자막',{y:80,size:96,font:'Pretendard Black',fill:'#ffffff',strokes:[{c:'#000000',w:9}],sh:true,shc:'#000000',sho:85,shb:6,shd:7,sha:70,track:-2,ain:'none',text:'나무 하나 캐면 끝나겠다'}],
  ['자막바 (코마 스타일)',{y:86,size:56,font:'Black Han Sans',fill:'#141414',strokes:[],bg:true,bgc:'#ffffff',bgo:100,bgr:6,ain:'wipe',ainD:.35,aout:'wipe',aoutD:.25,text:'자막바 스타일 자막'}],
  ['쇼츠 강조 자막',{y:68,size:104,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#000000',w:11}],sh:true,shc:'#000000',sho:70,shb:0,shd:9,sha:90,ain:'pop',ainD:.3,aout:'none',text:'이게 된다고?'}],
  ['쇼츠 노래방',{y:72,size:84,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#000000',w:9}],kara:true,karaC:'#ffe14a',ain:'fade',text:'한 글자씩 색이 차올라요'}],
  ['노래방 가사',{y:84,size:64,font:'Do Hyeon',fill:'#ffffff',strokes:[{c:'#ffffff',w:3},{c:'#1b2a6b',w:5}],kara:true,karaC:'#40c8ff',ain:'fade',text:'노래방 자막 첫 줄\n두 번째 줄도 이어서'}],
  ['예능 자막',{y:80,size:92,font:'Jua',fill:'#ffe14a',strokes:[{c:'#1a1a1a',w:8},{c:'#ffffff',w:6}],ain:'bounce',ainD:.6,text:'예능 자막!'}],
  ['네온',{y:50,size:96,font:'Do Hyeon',fill:'#ffffff',strokes:[{c:'#00e5ff',w:3}],sh:true,shc:'#00e5ff',sho:100,shb:30,shd:0,ain:'blur',ainD:.5,text:'NEON 네온'}],
  ['인트로 제목',{y:50,size:130,font:'Black Han Sans',strokes:[],sh:true,shb:18,shd:8,ain:'zoomout',ainD:.6,text:'인트로 제목'}],
  ['하단 자막 바',{y:88,size:52,bg:true,bgo:70,strokes:[],ain:'up',text:'하단 자막 바'}],
  ['뉴스 속보',{x:30,y:84,size:54,align:'left',bg:true,bgc:'#d62828',bgo:100,bgr:0,strokes:[],ain:'left',text:'속보 · 제목을 입력하세요'}],
  ['글자별 등장',{y:50,size:90,font:'Gaegu',fill:'#ffffff',strokes:[{c:'#ff5fa2',w:7}],ain:'char',ainD:.9,text:'하나씩 톡톡'}],
  ['타자기',{y:85,size:60,font:'Do Hyeon',strokes:[{c:'#000000',w:4}],ain:'type',ainD:1.4,aout:'fade',text:'한 글자씩 나타나는 자막'}],
  ['게임 일차 제목',{y:40,size:300,font:'Black Han Sans',grad:true,gang:-25,gstops:[{c:'#ffd21f',p:0},{c:'#ffa20f',p:45},{c:'#ff5a14',p:100}],strokes:[],ext:true,extD:22,extA:115,extC:'#120a03',extC2:'#2b1606',sh:true,shc:'#000000',sho:45,shb:18,shd:10,sha:60,rot:-3,ain:'pop',ainD:.45,aout:'fade',text:'1일차'}],
  ['입체 팝 제목',{y:45,size:170,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#1d1d1d',w:4}],ext:true,extD:20,extA:50,extC:'#ff3d6e',extC2:'#8a0f33',sh:true,shc:'#000000',sho:40,shb:14,shd:8,sha:60,ain:'pop',ainD:.45,text:'입체 제목'}],
  ['무지개 그라데이션',{y:50,size:120,font:'Black Han Sans',grad:true,gstops:[{c:'#ff3d6e',p:0},{c:'#ffb02e',p:25},{c:'#ffe14a',p:45},{c:'#4cd964',p:65},{c:'#2fd5c5',p:82},{c:'#7c8cff',p:100}],strokes:[{c:'#ffffff',w:5}],ain:'pop',text:'무지개 글자'}],
  ['그라데이션 제목',{y:50,size:120,font:'Black Han Sans',grad:true,g1:'#25f0d8',g2:'#4f7dff',gang:0,strokes:[{c:'#ffffff',w:5}],sh:true,shc:'#000000',sho:50,shb:16,shd:6,sha:90,ain:'zoomin',ainD:.5,text:'그라데이션'}],
  ['이름표',{x:24,y:78,size:46,align:'left',bg:true,bgc:'#2fd5c5',bgo:100,fill:'#04201d',strokes:[],ain:'right',text:'이름 · 소개'}],
  ['마크 서버 자막',{y:82,size:68,font:'Pretendard Black',fill:'#ffffff',strokes:[{c:'#000000',w:10}],sh:true,shc:'#000000',sho:70,shb:4,shd:5,sha:80,ain:'pop',ainD:.25,aout:'fade',aoutD:.2,text:'지하철을 만들겁니다'}],
  ['마크 큰 제목',{y:50,size:200,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#000000',w:14}],sh:true,shc:'#000000',sho:60,shb:12,shd:8,sha:70,ain:'zoomin',ainD:.4,aout:'fade',aoutD:.3,text:'2개월 전'}],
  ['마크 대사 자막',{x:30,y:76,size:58,font:'Pretendard Black',fill:'#ffffff',strokes:[{c:'#000000',w:9}],align:'left',sh:true,shc:'#000000',sho:50,shb:3,shd:4,sha:70,ain:'pop',ainD:.2,aout:'fade',aoutD:.15,text:'야 개꿀이다'}],
  ['마크 테마 제목',{y:22,size:52,font:'Black Han Sans',fill:'#48ff48',strokes:[{c:'#000000',w:7}],sh:true,shc:'#000000',sho:50,shb:8,shd:4,sha:90,ain:'left',ainD:.35,aout:'fade',text:'⚡ 전생했더니 슬라임이었던 건에 대하여'}],
  ['마크 경고 자막',{y:50,size:140,font:'Pretendard Black',fill:'#ff3333',strokes:[{c:'#ffffff',w:6},{c:'#000000',w:10}],sh:true,shc:'#000000',sho:80,shb:6,shd:6,sha:90,ain:'shake',ainD:.5,text:'위험!'}],
  ['브이로그 자막',{y:84,size:48,font:'Pretendard',fill:'#ffffff',strokes:[],bg:true,bgc:'#000000',bgo:55,bgr:12,ain:'fade',ainD:.3,aout:'fade',aoutD:.3,text:'오늘의 하루를 기록합니다'}],
  ['핑크 강조',{y:50,size:110,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#ff5fa2',w:10}],sh:true,shc:'#ff5fa2',sho:60,shb:20,shd:0,ain:'pop',ainD:.35,text:'핑크 강조!'}],
  ['노란 흔들림',{y:50,size:100,font:'Jua',fill:'#ffe14a',strokes:[{c:'#1a1a1a',w:9}],ain:'shake',ainD:.5,text:'흔들리는 자막'}],
  ['페이드 하단',{y:88,size:50,font:'Pretendard',fill:'#ffffff',strokes:[],bg:true,bgc:'#1a1a2e',bgo:80,bgr:0,ain:'fade',ainD:.5,aout:'fade',aoutD:.5,text:'부드럽게 나타나는 하단 자막'}],
  ['굵은 테두리',{y:50,size:120,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#1a1a1a',w:14},{c:'#ffffff',w:4}],ain:'pop',ainD:.3,text:'두꺼운 테두리'}],
  ['시네마 레터박스',{y:50,size:72,font:'Pretendard',fill:'#ffffff',strokes:[],lead:'2.2',ain:'blur',ainD:.6,aout:'blur',aoutD:.4,text:'영화처럼\n자막을 넣어 보세요'}],
  ['D-Day 카운터',{y:50,size:160,font:'Pretendard Black',fill:'#ffffff',strokes:[{c:'#ff3d6e',w:8}],cnt:{on:true,from:30,to:0,sec:3,delay:0,comma:false,ease:true,roll:true,pre:'D-',suf:'',pad:0},text:'D-30'}],
  ['출렁 자막',{y:50,size:100,font:'Jua',fill:'#ffffff',strokes:[{c:'#ff3d6e',w:8}],ain:'wave',ainD:1,text:'출렁출렁~'}],
  ['글리치 제목',{y:50,size:110,font:'Pretendard Black',fill:'#00ff88',strokes:[{c:'#000000',w:6}],ain:'glitch',ainD:.7,text:'GLITCH 오류'}],
  ['두근 강조',{y:50,size:120,font:'Black Han Sans',fill:'#ff3d6e',strokes:[{c:'#ffffff',w:5}],ain:'pulse',ainD:.8,text:'두근두근!'}],
  ['고무줄 등장',{y:50,size:100,font:'Jua',fill:'#ffe14a',strokes:[{c:'#1a1a1a',w:8}],ain:'rubber',ainD:.8,text:'탄~탄! 고무줄'}],
  ['뚝 떨어짐',{y:50,size:110,font:'Black Han Sans',fill:'#ffffff',strokes:[{c:'#000000',w:10}],sh:true,shc:'#000000',sho:60,shb:4,shd:6,sha:90,ain:'drop',ainD:.6,text:'쿵!'}]];
function loadFont(c){if(document.fonts&&document.fonts.load)document.fonts.load(`${c.bold?800:500} 40px "${c.font}"`,c.text||'가').catch(()=>{});}
FONTS.forEach(([f])=>{try{document.fonts.load(`500 40px "${f}"`,'가A');}catch(e){}});
function bandEditor(C){
  const s0=section('아랫부분 색 띠');
  s0.append(check('사용',()=>!!C().band,v=>{C().band=v;renderPanels();}));
  if(!C().band)return s0;
  s0.append(color('띠 색',()=>C().bandC||'#9cc7f7',v=>C().bandC=v),slider('띠 높이 (올리고 내리기)',0,100,1,()=>C().bandH==null?24:C().bandH,v=>C().bandH=v,v=>v+'%'),slider('띠 기울기',-45,45,1,()=>C().bandA||0,v=>C().bandA=v,v=>Math.round(v)+'°'));
  s0.append(h('p','hint','글자 아래쪽을 다른 색으로 채웁니다. 슬라이더를 올리면 띠가 위로 올라오고, 내리면 줄어듭니다. 가운데 마우스 휠로도 조절할 수 있습니다.'));
  const sl=s0.querySelector('input[type=range]');if(sl)sl.onwheel=e=>{e.preventDefault();const x=C();x.bandH=clamp((x.bandH==null?24:x.bandH)+(e.deltaY<0?2:-2),0,100);sl.value=x.bandH;sl.oninput();};
  return s0;
}
function gradEditor(C){
  const c=C(),s0=section('그라데이션');
  s0.append(check('사용',()=>C().grad,v=>{const x=C();x.grad=v;if(v&&!x.gstops)x.gstops=gradStops(x);}));
  if(!c.grad)return s0;
  if(!c.gstops)c.gstops=gradStops(c);
  s0.append(choice('모양',[['linear','선형 (한 방향)'],['radial','원형 (가운데서 퍼짐)']],()=>C().gtype||'linear',v=>C().gtype=v));
  if(c.gtype!=='radial')s0.append(slider('방향',0,359,1,()=>C().gang||0,v=>C().gang=v,v=>['→','↘','↓','↙','←','↖','↑','↗'][Math.round(v/45)%8]+' '+Math.round(v)+'°'));
  const add=h('button','mini','＋ 색 추가');add.onclick=()=>{const x=C(),st=gradStops(x);if(st.length>=8){toast('색은 8개까지 넣을 수 있습니다.');return;}
    pushHistory();let gap=0,at=50;for(let i=0;i<st.length-1;i++){const d2=st[i+1].p-st[i].p;if(d2>gap){gap=d2;at=Math.round(st[i].p+d2/2);}}
    x.gstops=[...st,{c:['#ffe14a','#ff5fa2','#7c8cff','#4cd964','#ff8a3d','#ffffff'][st.length%6],p:at}];renderPanels();};
  const hd=h('div','stk');hd.append(h('span','lbl','색'),h('span','hint','위치 0%가 시작, 100%가 끝'));hd.lastChild.style.cssText='margin:0;flex:1';hd.append(add);s0.append(hd);
  gradStops(c).forEach((g0,i)=>{
    const r=h('div','stk'),col=h('input'),pos=h('input'),v=h('span','val',Math.round(g0.p)+'%'),del=h('button','mini','✕');
    col.type='color';col.value=g0.c;col.setAttribute('aria-label',`${i+1}번째 색`);
    col.oninput=()=>{touch('gs'+i);const x=C();x.gstops=gradStops(x);x.gstops[i].c=col.value;};
    pos.type='range';pos.min=0;pos.max=100;pos.step=1;pos.value=g0.p;pos.setAttribute('aria-label',`${i+1}번째 색 위치`);
    pos.oninput=()=>{touch('gp'+i);const x=C();x.gstops=gradStops(x);x.gstops[i].p=+pos.value;v.textContent=pos.value+'%';};
    pos.onchange=()=>renderPanels();
    del.title='이 색 빼기';del.disabled=gradStops(c).length<=2;del.onclick=()=>{const x=C();pushHistory();x.gstops=gradStops(x).filter((_,j)=>j!==i);renderPanels();};
    r.append(h('span','lbl',`  ${i+1}`),col,pos,v,del);s0.append(r);
  });
  return s0;
}
function prevElem(c0,ain,aout,loop){
  let c;
  if(c0.kind!=='shape')c=prevClip(c0,String(c0.cnt&&c0.cnt.on?cntText(c0,c0.cnt.to):c0.text||'').split('\n')[0].slice(0,10)||'자막',ain,aout);
  else c=Object.assign(clone(c0),{out:2.4,in:0,speed:1,anchor:'mc',ain,aout});
  if(loop!==undefined)c.loop=loop;return c;
}
function panelShape(el,c){
  const id=c.id,C=()=>byId(id);
  el.append(h('h3',null,clipLabel(c)));
  const pos=section('위치와 크기');pos.append(anchorGrid(id),kfRow(id,'x','위치 X',-20,120,.5,pct),kfRow(id,'y','위치 Y',-20,120,.5,pct),kfRow(id,'scale','비율',5,400,1,pct),kfRow(id,'rot','회전',-180,180,1,v=>Math.round(v)+'°'),kfRow(id,'op','불투명도',0,100,1,pct));
  pos.append(slider('가로',4,3840,2,()=>C().w,v=>C().w=v,int),slider('세로',2,2160,2,()=>C().h,v=>C().h=v,int));
  if(c.shape!=='circle'&&c.shape!=='icon')pos.append(slider('모서리',0,200,1,()=>C().rad,v=>C().rad=v,int));
  el.append(pos);
  if(c.shape==='icon'){const ic=section('아이콘'),g=h('div','chips');
    for(const[k,v]of Object.entries(ICONS2)){const b=h('button',c.icon===k?'on':'');b.title=v[0];b.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22"><path d="${v[1]}" ${v[2]?'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"':'fill="currentColor" fill-rule="evenodd"'}/></svg>`;
      b.onclick=()=>{pushHistory();C().icon=k;renderPanels();};g.append(b);}
    ic.append(g);el.append(ic);}
  if(c.shape==='bar'){const b=section('진행');
    b.append(slider('시작 %',0,100,1,()=>C().p0,v=>C().p0=v,pct),slider('끝 %',0,100,1,()=>C().p1,v=>C().p1=v,pct),
      numIn('차는 시간(초)',0,.1,()=>C().pdur,v=>C().pdur=v),check('부드럽게',()=>C().pease,v=>C().pease=v),
      color('바탕 색',()=>C().bgc,v=>C().bgc=v),slider('바탕 불투명',0,100,1,()=>C().bgo,v=>C().bgo=v,pct),
      h('p','hint','차는 시간이 0이면 클립 길이 동안 시작 %에서 끝 %까지 찹니다.'));el.append(b);}
  const ap=section('색');ap.append(color(c.shape==='bar'?'채움 색':'칠',()=>C().fill,v=>C().fill=v));
  ap.append(slider('테두리',0,40,1,()=>C().bw,v=>C().bw=v,int));if(c.bw>0)ap.append(color('테두리 색',()=>C().bc,v=>C().bc=v));
  el.append(ap,gradEditor(C),bandEditor(C));
  const ex=section('입체 글자 (3D 돌출)');ex.append(check('사용',()=>C().ext,v=>{const cc=C();cc.ext=v;if(v&&!cc.extD){cc.extD=14;cc.extA=40;cc.extC='#1a1208';}}));
  if(c.ext)ex.append(slider('두께',1,60,1,()=>C().extD||14,v=>C().extD=v,int),slider('방향',0,359,1,()=>C().extA==null?45:C().extA,v=>C().extA=v,v=>Math.round(v)+'°'),
    color('앞쪽 색',()=>C().extC||'#1a1208',v=>C().extC=v),color('뒤쪽 색',()=>C().extC2||C().extC||'#1a1208',v=>C().extC2=v));
  el.append(ex);
  const sd=section('그림자');sd.append(check('사용',()=>C().sh,v=>C().sh=v));
  if(c.sh)sd.append(color('색',()=>C().shc,v=>C().shc=v),slider('불투명도',0,100,1,()=>C().sho,v=>C().sho=v,pct),slider('방향',0,359,1,()=>C().sha,v=>C().sha=v,v=>Math.round(v)+'°'),slider('거리',0,40,1,()=>C().shd,v=>C().shd=v,int),slider('흐림',0,60,1,()=>C().shb,v=>C().shb=v,int));
  el.append(sd);
  const an=section('애니메이션');an.append(choice('등장',IN_ANIMS.filter(a=>a[0]!=='type'&&a[0]!=='char'),()=>C().ain,v=>C().ain=v),slider('등장 속도',.05,3,.05,()=>C().ainD,v=>C().ainD=v,sec,()=>renderTimeline()),
    choice('퇴장',OUT_ANIMS,()=>C().aout,v=>C().aout=v),slider('퇴장 속도',.05,3,.05,()=>C().aoutD,v=>C().aoutD=v,sec,()=>renderTimeline()),
    choice('반복',LOOP_ANIMS,()=>C().loop||'none',v=>{C().loop=v;renderPanels();}));
  if(c.loop&&c.loop!=='none')an.append(slider('반복 주기',.15,5,.05,()=>C().loopD||1.2,v=>C().loopD=v,sec),slider('반복 세기',10,300,5,()=>C().loopS==null?100:C().loopS,v=>C().loopS=v,pct));
  const ab=h('button',null,'미리 보며 고르기 →');ab.onclick=()=>{gfxTab='anim';renderPanels();};an.append(ab);el.append(an);
}
function prevClip(style,txt,ain,aout){
  const c=normText(Object.assign(clone(TXT_DEF),clone(style)));c.out=2.4;c.in=0;c.speed=1;if(txt!=null)c.text=txt;
  c.anchor='mc';if(ain!==undefined)c.ain=ain;if(aout!==undefined)c.aout=aout;if(c.ain==='type'||c.ain==='char')c.ainD=Math.min(c.ainD,1.2);return c;
}
function panelGfx(el){
  const c=byId(selId),isT=c&&c.kind==='text',isE=isGfx(c);
  const st=h('div','subtabs');
  for(const[k,n]of [['edit','편집'],['tpl','자막 템플릿'],['elem','요소 · 아이콘'],['anim','애니메이션'],['bgm','배경 음악'],['sfx','효과음']]){const b=h('button',gfxTab===k?'on':'',n);b.onclick=()=>{gfxTab=k;renderPanels();};st.append(b);}
  el.append(st);
  if(gfxTab==='sfx'){sfxPanel(el);return;}
  if(gfxTab==='bgm'){
    el.append(h('p','hint','배경 음악을 ▶로 미리 듣고, 이름을 누르면 재생 헤드 위치의 소리 트랙에 들어갑니다. 직접 합성한 소리라 저작권 걱정 없이 쓸 수 있습니다.'));
    sndGallery(el,SND_LIST());
    el.append(h('p','hint','넣은 뒤 클립 끝을 끌어 길이를 줄이거나, 복사해 이어 붙여 길게 쓸 수 있습니다. 볼륨·페이드는 기본 사운드 탭에서 조절합니다.'));
    return;}
  if(gfxTab==='tpl'){
    el.append(h('p','hint',isT?'누르면 선택한 자막의 글자는 그대로 두고 스타일과 애니메이션만 바뀝니다.':'누르면 재생 헤드 위치에 자막이 들어갑니다. 카드에서 움직임을 미리 볼 수 있습니다.'));
    const g=h('div','gal');
    for(const[n,o]of TEMPLATES)g.append(previewCard(n,()=>prevClip(o),()=>{
      const c=byId(selId);
      if(c&&c.kind==='text'){pushHistory();const keep=c.text;const s=normText(Object.assign(clone(TXT_DEF),clone(o)));for(const k of TXT_STYLE)c[k]=clone(s[k]);c.cnt=clone(s.cnt);
        if(o.x!=null)c.x=o.x;if(o.y!=null)c.y=o.y;c.text=keep;loadFont(c);refresh(true);toast(`'${n}' 스타일을 적용했습니다.`);}
      else addTextAt(null,null,o);
    }));
    el.append(g);return;
  }
  if(gfxTab==='elem'){
    el.append(h('p','hint','누르면 재생 헤드 위치에 요소가 들어갑니다. 진행 바는 클립 길이 동안 차오릅니다. 내 그림(PNG·SVG)을 아이콘으로 쓰려면 프로젝트 패널의 가져오기를 쓰세요.'));
    const g=h('div','gal');for(const[n,o]of ELEMS)g.append(previewCard(n,()=>{const x=mkShape('V2',0,o);x.out=2.4;x.anchor='mc';return x;},()=>addElem(o)));
    el.append(g);return;
  }
  if(gfxTab==='anim'){
    {const all=P.clips.filter(x=>x.kind==='text'),bar=h('div');bar.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px';
      const ba=h('button',null,`모든 자막 선택 (${all.length}개)`);ba.disabled=!all.length;ba.onclick=()=>{selIds=new Set(all.map(x=>x.id));selId=all[0].id;renderTimeline();renderPanels();draw();};bar.append(ba);
      const nSel=selected().filter(isGfx).length;if(nSel>1)bar.append(h('span','hint',`선택한 ${nSel}개에 한 번에 적용됩니다`));el.append(bar);}
    if(!need(el,isE,'자막이나 요소를 선택하면 등장·퇴장 애니메이션을 미리 보고 고를 수 있습니다. 여러 개를 함께 선택하면 한 번에 적용됩니다.'))return;
    const id=c.id,C=()=>byId(id),T=()=>{const l=selected().filter(isGfx);return l.length?l:[C()];};
    const mkGal=(title,list,key,dKey)=>{
      const s=section(title);
      const dn=h('input');dn.type='number';dn.min=key==='loop'?.15:.1;dn.max=5;dn.step=.1;dn.value=(+(C()[dKey]||1.2)).toFixed(1);dn.style.width='64px';dn.setAttribute('aria-label',title+' 길이(초)');
      dn.onchange=()=>{const x=parseFloat(dn.value);if(isFinite(x)){pushHistory();for(const q of T())q[dKey]=clamp(x,key==='loop'?.15:.1,5);renderPanels();renderTimeline();}};
      const lab=h('label','hint',key==='loop'?'주기(초) ':'길이(초) ');lab.style.margin=0;lab.append(dn);s.firstChild.append(h('span','sp'),lab);
      const g=h('div','gal');
      for(const[k,n]of list)g.append(previewCard(n,()=>prevElem(C(),key==='ain'?k:'none',key==='aout'?k:'none',key==='loop'?k:'none'),()=>{pushHistory();const l=T();for(const q of l)q[key]=k;renderPanels();renderTimeline();draw();toast(`${title}: ${n}`+(l.length>1?` (${l.length}개에 적용)`:''));},C()[key]===k));
      s.append(g);el.append(s);
    };
    mkGal('등장 애니메이션',IN_ANIMS,'ain','ainD');mkGal('퇴장 애니메이션',OUT_ANIMS,'aout','aoutD');mkGal('반복 애니메이션',LOOP_ANIMS,'loop','loopD');
    const kfSec=section('타임라인 표시');kfSec.append(check('키프레임으로 보기',()=>kfView,v=>{kfView=v;renderTimeline();}),
      h('p','hint','켜면 타임라인에서 노란 애니메이션 바 대신 키프레임 ◆가 표시됩니다.'));el.append(kfSec);return;
  }
  if(c&&c.kind==='shape'){panelShape(el,c);return;}
  if(!isT){
    el.append(h('p','hint','자막 클립을 선택하면 여기에서 글꼴·색·선·그림자·노래방 효과를 바꿉니다. 새 자막은 템플릿 탭이나 문자 도구(T)로 만듭니다.'));
    const b=h('button','primary','＋ 기본 자막 추가');b.onclick=()=>addTextAt();const b2=h('button',null,'＋ 진행 바');b2.onclick=()=>addElem(ELEMS[0][1]);const b3=h('button',null,'＋ 숫자 카운터');b3.onclick=()=>addTextAt(null,null,TEMPLATES.find(x=>x[0]==='숫자 카운터')[1]);
    const cc=h('div','chips');cc.append(b,b2,b3);el.append(cc);return;
  }
  const id=c.id,C=()=>byId(id);
  {const pv=h('div','livepv'),cn=h('canvas');cn.width=1000;cn.height=210;pv.append(cn);
   const bgs=['#1a1f2b','#ffffff','#7a7f8a','#000000'];let bi=0;pv.title='누르면 배경색이 바뀝니다';cn._bg=bgs[0];
   pv.onclick=()=>{bi=(bi+1)%bgs.length;cn._bg=bgs[bi];};
   previews.push({cn,live:1,mk:()=>{const x=clone(C());x.ain='none';x.aout='none';x.out=3600;x.in=0;x.speed=1;x.anchor='mc';return x;}});
   el.append(pv);}
  const ta=h('textarea');ta.value=c.text;ta.oninput=()=>{touch('text'+id);setText(C(),ta.value);loadFont(C());tlSoon();};
  ta.onkeydown=e=>{if(e.key==='Escape'){ta.blur();setTool('V');}};trackSel(ta);
  el.append(row('내용',ta),richBar(()=>ta,id,'richbar'));
  el.append(h('p','hint','글자 일부를 드래그해 선택한 뒤 색·굵게·기울임·밑줄·크기를 바꿀 수 있습니다. 미리보기 화면에서 자막을 두 번 누르면 그 자리에서 바로 고칩니다.'));
  const al=section('정렬 및 변형'),cb=h('div','chips');
  const b1=h('button',null,'가로 중앙'),b2=h('button',null,'세로 중앙');
  b1.onclick=()=>{pushHistory();setVal(C(),'x',50);renderPanels();};b2.onclick=()=>{pushHistory();setVal(C(),'y',50);renderPanels();};cb.append(b1,b2);al.append(cb);
  al.append(anchorGrid(id));
  al.append(kfRow(id,'x','위치 X',0,100,.5,pct),kfRow(id,'y','위치 Y',0,100,.5,pct),kfRow(id,'scale','비율',10,400,1,pct),kfRow(id,'rot','회전',-180,180,1,v=>Math.round(v)+'°'),kfRow(id,'op','불투명도',0,100,1,pct));
  el.append(al);
  const tx=section('텍스트');
  tx.append(choice('글꼴',FONTS,()=>C().font,v=>{C().font=v;loadFont(C());}),check('굵게',()=>C().bold,v=>{C().bold=v;loadFont(C());}),
    slider('크기',16,300,1,()=>C().size,v=>C().size=v,int),slider('자간',-10,60,1,()=>C().track,v=>C().track=v,int),slider('기울기',-45,45,1,()=>C().skew||0,v=>C().skew=v,v=>(v>0?'오른쪽 ':v<0?'왼쪽 ':'')+Math.abs(Math.round(v))+'°'),
    slider('행간',.8,2.5,.05,()=>C().lead,v=>C().lead=v,v=>v.toFixed(2)),
    choice('문단 정렬',[['left','왼쪽'],['center','가운데'],['right','오른쪽']],()=>C().align,v=>C().align=v),
    check('자동 줄바꿈',()=>C().wrap!==false,v=>C().wrap=v?undefined:false));
  if(c.wrap!==false)tx.append(slider('줄 최대 폭',30,100,1,()=>C().wrapW||90,v=>C().wrapW=v,v=>Math.round(v)+'%'));
  el.append(tx);
  {const tb=h('button',null,'🎯 대상 따라가기 (모션 트래킹)…');tb.onclick=()=>{topTab='fx';renderPanels();setTimeout(()=>{const x=[...document.querySelectorAll('#topBody .sec h3')].find(n=>/트래킹/.test(n.textContent));if(x)x.scrollIntoView({block:'start'});},50);};const tw2=h('div','chips');tw2.append(tb);el.append(tw2);}
  const ap=section('모양');
  ap.append(color('칠',()=>C().fill,v=>C().fill=v));
  ap.append(gradEditor(C),bandEditor(C));
  // 선: 여러 겹 추가
  const add=h('button','mini','＋');add.title='선 추가';
  add.onclick=()=>{pushHistory();const s=C().strokes,last=s[s.length-1];s.push({c:last?(last.c==='#ffffff'?'#000000':'#ffffff'):'#000000',w:4});renderPanels();};
  const sh3=h('div','stk');sh3.append(h('span','lbl','선'),h('span','hint',c.strokes.length?'위가 글자에 가까운 선':'선 없음'));sh3.lastChild.style.margin='0';sh3.lastChild.style.flex='1';sh3.append(add);
  ap.append(sh3);
  c.strokes.forEach((s,i)=>{
    const r=h('div','stk'),col=h('input'),w=h('input'),v=h('span','val',s.w+''),del=h('button','mini','✕');
    col.type='color';col.value=s.c;col.setAttribute('aria-label',`선 ${i+1} 색`);col.oninput=()=>{touch('sc'+i+id);C().strokes[i].c=col.value;};
    w.type='range';w.min=0;w.max=30;w.step=1;w.value=s.w;w.setAttribute('aria-label',`선 ${i+1} 두께`);w.oninput=()=>{touch('sw'+i+id);C().strokes[i].w=+w.value;v.textContent=w.value;};
    del.title='이 선 삭제';del.onclick=()=>{pushHistory();C().strokes.splice(i,1);renderPanels();};
    r.append(h('span','lbl',`  ${i+1}번째`),col,w,v,del);ap.append(r);
  });
  ap.append(check('배경',()=>C().bg,v=>C().bg=v));
  if(c.bg)ap.append(color('배경 색',()=>C().bgc,v=>C().bgc=v),slider('배경 불투명',0,100,1,()=>C().bgo,v=>C().bgo=v,pct),slider('모서리',0,80,1,()=>C().bgr,v=>C().bgr=v,int));
  el.append(ap);
  const sd=section('어두운 영역 (그림자)');
  sd.append(check('사용',()=>C().sh,v=>C().sh=v));
  if(c.sh){
    sd.append(color('색',()=>C().shc,v=>C().shc=v),slider('불투명도',0,100,1,()=>C().sho,v=>C().sho=v,pct),
      slider('방향',0,359,1,()=>C().sha,v=>C().sha=v,v=>['→','↘','↓','↙','←','↖','↑','↗'][Math.round(v/45)%8]+' '+Math.round(v)+'°'),
      slider('거리',0,40,1,()=>C().shd,v=>C().shd=v,int),slider('흐림',0,60,1,()=>C().shb,v=>C().shb=v,int));
  }
  el.append(sd);
  const cn=section('숫자 세기 (1씩 올라가기)');
  cn.append(check('사용',()=>!!(C().cnt&&C().cnt.on),v=>{const x=C();x.cnt=Object.assign({from:0,to:100,sec:0,delay:0,comma:true,ease:false,roll:true,pre:'',suf:'',pad:0},x.cnt||{},{on:v});}));
  if(c.cnt&&c.cnt.on){const N=()=>C().cnt;
    cn.append(numIn('시작 숫자',-1e9,1,()=>N().from,v=>N().from=Math.round(v)),numIn('끝 숫자',-1e9,1,()=>N().to,v=>N().to=Math.round(v)),
      numIn('걸리는 시간(초)',0,.1,()=>N().sec,v=>N().sec=v),numIn('시작 전 대기(초)',0,.1,()=>N().delay,v=>N().delay=v));
    const pre=h('input');pre.type='text';pre.value=N().pre||'';pre.oninput=()=>{touch('cpre');N().pre=pre.value;renderTimeline();};
    const suf=h('input');suf.type='text';suf.value=N().suf||'';suf.oninput=()=>{touch('csuf');N().suf=suf.value;renderTimeline();};
    cn.append(row('앞 글자',pre),row('뒤 글자',suf),check('숫자가 굴러 올라가기',()=>N().roll,v=>N().roll=v),check('천 단위 쉼표',()=>N().comma,v=>N().comma=v),
      check('끝에서 천천히',()=>N().ease,v=>N().ease=v),slider('자릿수 채우기',0,8,1,()=>N().pad||0,v=>N().pad=v,v=>v?v+'자리':'안 함'));
    cn.append(h('p','hint','걸리는 시간이 0이면 클립 길이에 맞춰 셉니다. 숫자가 1씩 바뀔 때마다 아래에서 위로 굴러 올라옵니다.'));}
  el.append(cn);
  const ka=section('노래방 자막');
  ka.append(check('사용',()=>C().kara,v=>C().kara=v));
  if(c.kara){
    ka.append(color('채움 색',()=>C().karaC,v=>C().karaC=v));
    const d=dur(c);
    ka.append(numIn('채움 시작(초)',0,.1,()=>C().k0!=null?C().k0:Math.min(.3,d*.1),v=>C().k0=Math.min(v,dur(C())-.1)),
      numIn('채움 끝(초)',.1,.1,()=>C().k1!=null?C().k1:Math.max(.4,d-.3),v=>C().k1=Math.min(v,dur(C()))));
    ka.append(h('p','hint','자막 클립 시작부터 센 시간입니다. 가사 길이에 맞춰 글자가 왼쪽부터 차오릅니다.'));
  }
  el.append(ka);
  const an=section('애니메이션');const ab=h('button',null,'애니메이션 고르기 →');ab.onclick=()=>{gfxTab='anim';renderPanels();};
  an.append(choice('등장',IN_ANIMS,()=>C().ain,v=>C().ain=v),slider('등장 속도',.05,3,.05,()=>C().ainD,v=>C().ainD=v,sec,()=>renderTimeline()),
    choice('퇴장',OUT_ANIMS,()=>C().aout,v=>C().aout=v),slider('퇴장 속도',.05,3,.05,()=>C().aoutD,v=>C().aoutD=v,sec,()=>renderTimeline()),
    choice('반복',LOOP_ANIMS,()=>C().loop||'none',v=>{C().loop=v;renderPanels();}),
    ...(c.loop&&c.loop!=='none'?[slider('반복 주기',.15,5,.05,()=>C().loopD||1.2,v=>C().loopD=v,sec),slider('반복 세기',10,300,5,()=>C().loopS==null?100:C().loopS,v=>C().loopS=v,pct)]:[]),
    h('p','hint','타임라인 자막 클립 아래 노란 막대가 등장·퇴장 구간입니다. 막대를 끌어도 속도가 바뀝니다. 짧을수록 빠릅니다.'),ab);el.append(an);
  const sty=section('트랙 스타일');
  const sb=h('button',null,`${c.tr} 트랙 자막 전체에 적용`);
  sb.onclick=()=>{const c=C();pushHistory();let n=0;for(const o of P.clips)if(o.kind==='text'&&o.tr===c.tr&&o!==c){for(const k of TXT_STYLE)o[k]=clone(c[k]);n++;}toast(`자막 ${n}개에 스타일을 적용했습니다.`);};
  sty.append(h('p','hint','이 자막의 글꼴·색·선·그림자·애니메이션을 같은 트랙의 모든 자막에 한 번에 입힙니다.'),sb);el.append(sty);
}
function panelSnd(el){
  const c=byId(selId);if(!need(el,c&&hasAudio(c),'소리 클립(A 트랙)을 선택하면 유형, 볼륨, 덕킹, 소음 줄이기를 설정합니다.'))return;
  const id=c.id,C=()=>byId(id);
  el.append(h('h3',null,'오디오 유형 · '+clipLabel(c)));
  const ch=h('div','chips');
  for(const[k,n]of [['dialog','대화'],['music','음악'],['sfx','효과음'],['none','지정 안 함']]){const b=h('button',c.atype===k?'on':'',n);
    b.onclick=()=>{const c=C();pushHistory();c.atype=k;if(k!=='music')c.duck=false;renderPanels();};ch.append(b);}
  el.append(ch);
  el.append(kfRow(id,'vol','볼륨',0,200,1,pct),check('음소거',()=>C().mute,v=>C().mute=v));
  el.append(slider('페이드 인',0,5,.1,()=>C().afi,v=>C().afi=v,sec),slider('페이드 아웃',0,5,.1,()=>C().afo,v=>C().afo=v,sec));
  {const fd=h('div','chips');
    for(const[n,fi,fo]of [['자연스럽게 줄어들며 끝 (2초)',null,2],['길게 줄어들며 끝 (4초)',null,4],['자연스럽게 커지며 시작 (1.5초)',1.5,null],['처음·끝 모두 부드럽게',1.5,3],['페이드 없음',0,0]]){
      const b=h('button',null,n);b.onclick=()=>{pushHistory();const l=selected().filter(hasAudio);for(const q of (l.length?l:[C()])){const d=dur(q);if(fi!=null)q.afi=Math.min(fi,d/2);if(fo!=null)q.afo=Math.min(fo,d/2);}renderPanels();toast(n);};fd.append(b);}
    el.append(h('p','hint','소리가 뚝 끊기지 않고 자연스럽게 작아지거나 커집니다 (부드러운 곡선). 여러 소리 클립을 선택하면 한 번에 적용됩니다.'),fd);}
  const rv=section('울림 효과 (리버브 · 메아리)'),ch2=h('div','chips');
  const EPRE=[['없음',{rev:0,echo:0}],['작은 방',{rev:25,revSize:'room',echo:0}],['콘서트홀',{rev:40,revSize:'hall',echo:0}],['성당',{rev:55,revSize:'church',echo:0}],
    ['동굴',{rev:45,revSize:'cave',echo:35,echoT:.45,echoFb:45}],['메아리 (산)',{rev:10,revSize:'hall',echo:55,echoT:.6,echoFb:50}],['노래방',{rev:35,revSize:'plate',echo:20,echoT:.18,echoFb:30}]];
  for(const[n,o]of EPRE){const b=h('button',null,n);b.onclick=()=>{pushHistory();Object.assign(C(),o);renderPanels();toast(`울림: ${n}`);};ch2.append(b);}
  rv.append(h('p','hint','소리에 공간 울림(리버브)과 메아리(에코)를 더합니다. 재생과 내보내기에 모두 들어갑니다.'),ch2,
    slider('공간 울림',0,100,1,()=>C().rev||0,v=>C().rev=v,pct),
    choice('공간 크기',Object.entries(ROOMS).map(([k,v])=>[k,v[0]]),()=>C().revSize||'hall',v=>C().revSize=v),
    slider('메아리',0,100,1,()=>C().echo||0,v=>C().echo=v,pct),
    slider('메아리 간격',.05,1.5,.05,()=>C().echoT||.3,v=>C().echoT=v,v=>(+v).toFixed(2)+'초'),
    slider('메아리 반복',0,85,1,()=>C().echoFb==null?40:C().echoFb,v=>C().echoFb=v,pct));
  el.append(rv);
  const s=section('복구');s.append(check('저음 잡음 줄이기',()=>C().dn,v=>C().dn=v));
  s.append(h('p','hint','에어컨·바람 같은 낮은 웅웅거림을 걸러 냅니다.'));el.append(s);
  if(c.atype==='music'){const d=section('덕킹');
    d.append(check('덕킹 사용',()=>C().duck,v=>C().duck=v));
    if(c.duck)d.append(slider('줄인 볼륨',0,90,1,()=>C().duckTo,v=>C().duckTo=v,pct));
    d.append(h('p','hint','유형이 대화인 클립이 나오는 동안 이 음악이 자동으로 작아집니다.'));el.append(d);}
}

/* ================= 아래쪽 탭 ================= */
/* ---- 보관함 폴더 ---- */
const BIN=()=>{if(!P.bin)P.bin={folders:[],map:{},del:[]};const b=P.bin;b.folders=b.folders||[];b.map=b.map||{};b.del=b.del||[];return b;};
function askName(title,val,cb){
  modal(b=>{b.append(h('h3',null,title));const i=h('input');i.type='text';i.value=val||'';b.append(row('이름',i));
    const a=h('div','acts'),x=h('button',null,'취소'),g=h('button','primary','확인');x.onclick=closeModal;
    const ok=()=>{const v=i.value.trim();if(!v)return;closeModal();cb(v);};g.onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok();};
    a.append(x,g);b.append(a);setTimeout(()=>{i.focus();i.select();},30);});
}
function addFolder(){askName('새 폴더',`폴더 ${BIN().folders.length+1}`,v=>{pushHistory();BIN().folders.push({id:uid(),name:v,open:true});renderPanels();});}
function moveToFolder(sid,fid){const b=BIN();if(fid)b.map[sid]=fid;else delete b.map[sid];renderPanels();}
function removeSource(sid){
  const s=S[sid];if(!s)return;const n=P.clips.filter(c=>c.src===sid).length;
  pushHistory();const b=BIN();if(!b.del.includes(sid))b.del.push(sid);delete b.map[sid];
  P.clips=P.clips.filter(c=>c.src!==sid);if(srcId===sid)srcId=null;selIds.clear();selId=null;
  refresh(true);toast(`'${s.name}'을(를) 보관함에서 지웠습니다${n?` (타임라인 클립 ${n}개 포함)`:''}. 되돌리기(Ctrl+Z)로 복구되고, 영상 저장고에도 남아 있습니다.`);
}
function deleteFolder(fid,withFiles){
  const b=BIN(),ids=Object.keys(b.map).filter(k=>b.map[k]===fid);pushHistory();
  if(withFiles){for(const sid of ids){if(!b.del.includes(sid))b.del.push(sid);delete b.map[sid];}P.clips=P.clips.filter(c=>!ids.includes(c.src));selIds.clear();selId=null;}
  else for(const sid of ids)delete b.map[sid];
  b.folders=b.folders.filter(f=>f.id!==fid);refresh(true);
}
function srcMenu(s){
  const b=BIN(),cur=b.map[s.id]||'',items=[{n:'소스 모니터에서 열기',f:()=>{srcId=s.id;topTab='src';renderPanels();}},{n:'타임라인 끝에 붙이기',f:()=>appendSource(s.id)},
    {n:'이름 바꾸기',f:()=>askName('이름 바꾸기',s.name,v=>{s.name=v;renderPanels();})},null];
  if(b.folders.length){items.push({head:'폴더로 옮기기'});for(const f of b.folders)items.push({n:(cur===f.id?'✓ ':'　')+f.name,f:()=>moveToFolder(s.id,f.id)});}
  items.push({n:'새 폴더 만들어 넣기',f:()=>askName('새 폴더',`폴더 ${b.folders.length+1}`,v=>{pushHistory();const id=uid();b.folders.push({id,name:v,open:true});b.map[s.id]=id;renderPanels();})});
  if(cur)items.push({n:'폴더 밖으로 꺼내기',f:()=>{pushHistory();moveToFolder(s.id,'');}});
  items.push(null,{n:'삭제',cls:'danger',f:()=>removeSource(s.id)});return items;
}
function folderMenu(f){
  return[{n:'이름 바꾸기',f:()=>askName('폴더 이름',f.name,v=>{pushHistory();f.name=v;renderPanels();})},
    {n:f.open?'접기':'펼치기',f:()=>{f.open=!f.open;renderPanels();}},null,
    {n:'폴더만 삭제 (안의 파일은 밖으로)',f:()=>deleteFolder(f.id,false)},
    {n:'폴더와 안의 파일 모두 삭제',cls:'danger',f:()=>deleteFolder(f.id,true)}];
}
function panelProject(el){
  const bar=h('div');bar.id='binBar';
  const b1=h('button',null,'가져오기'),bf=h('button',null,'＋ 폴더'),b2=h('button',binGrid?'':'on','목록'),b3=h('button',binGrid?'on':'','아이콘');
  b1.onclick=()=>pickFiles();bf.onclick=addFolder;b2.onclick=()=>{binGrid=false;renderPanels();};b3.onclick=()=>{binGrid=true;renderPanels();};
  const bv=h('button',null,'🎞 저장고');bv.title='전에 가져온 영상을 꺼내 넣기';bv.onclick=vaultDialog;bar.append(b1,bv,bf,b2,b3);el.append(bar);
  const bin=BIN(),list=h('div',binGrid?'grid':'');list.id='binList';list.dataset.fid='';
  const mkItem=s=>{
    const it=h('div','src'+(s.id===srcId?' cur':'')+(s.offline?' off':''));it.title='두 번 누르면 소스 모니터, 끌어서 타임라인에 놓기 · 폴더 위로 끌면 폴더에 들어감 · 우클릭: 삭제·이름·폴더';
    it.dataset.fid=bin.map[s.id]||'';
    const th=h('div','th',s.type==='audio'?'♪':s.type==='sample'?'예시':s.type==='adj'?'조정':'');
    if(s.thumb)th.style.backgroundImage=`url(${s.thumb})`;else if(s.type==='sample')th.style.background=`linear-gradient(135deg,${s.c1},${s.c2})`;
    const st=s.offline?(s.handle?'오프라인 · 눌러서 원본 다시 연결':'오프라인 · 같은 파일을 다시 가져오세요'):s.uploading?'공유 저장소에 올리는 중…':s.type==='image'?'사진':s.type==='adj'?'색 보정용':tcf(s.duration);
    const tx=h('div');tx.append(h('div','nm',s.name),h('div','meta num',st));
    const add=h('button','mini','＋');add.title='트랙 끝에 붙이기';add.onpointerdown=e=>e.stopPropagation();add.onclick=e=>{e.stopPropagation();appendSource(s.id);};
    it.append(th,tx,add);
    if(s.offline&&s.handle)it.onclick=()=>relinkHandles();
    it.ondblclick=()=>{srcId=s.id;topTab='src';renderPanels();};
    it.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();ctxMenu(e,srcMenu(s));};
    it.onpointerdown=e=>{if(e.button)return;const g=$('ghost');let on=false;
      const mv=ev=>{if(!on&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<6)return;on=true;g.textContent=s.name;g.style.display='block';g.style.left=(ev.clientX+10)+'px';g.style.top=(ev.clientY+10)+'px';};
      const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);g.style.display='none';if(!on)return;
        const r=$('tlScroll').getBoundingClientRect(),tr=rowAt(ev.clientY);
        if(tr&&ev.clientX>=r.left&&ev.clientX<=r.right){addFromSource(s.id,'over',tr,snap(timeAt(ev)));return;}
        const tg=document.elementFromPoint(ev.clientX,ev.clientY),fe=tg&&tg.closest('[data-fid]');
        if(fe&&(fe.dataset.fid||'')!==(bin.map[s.id]||'')){pushHistory();if(fe.dataset.fid)bin.map[s.id]=fe.dataset.fid;else delete bin.map[s.id];
          if(fe.dataset.fid){const f=bin.folders.find(z=>z.id===fe.dataset.fid);if(f)f.open=true;}renderPanels();}};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);};
    return it;};
  const vis=Object.values(S).filter(s=>!bin.del.includes(s.id));
  for(const f of bin.folders){
    const mem=vis.filter(s=>bin.map[s.id]===f.id);
    const box=h('div','bfolder');box.dataset.fid=f.id;
    const hd=h('div','bfh'),tg=h('span','bft',f.open?'▾':'▸'),nm=h('span','bfn','📁 '+f.name),ct=h('span','bfc',String(mem.length));
    hd.append(tg,nm,ct);hd.title='누르면 접기/펼치기 · 파일을 끌어다 놓으면 들어감 · 우클릭: 이름·삭제';
    hd.onclick=()=>{f.open=!f.open;renderPanels();};hd.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();ctxMenu(e,folderMenu(f));};
    box.append(hd);
    if(f.open){const inner=h('div','bfi'+(binGrid?' grid':''));for(const s of mem)inner.append(mkItem(s));if(!mem.length)inner.append(h('div','bfe','비어 있음 — 파일을 끌어다 놓으세요'));box.append(inner);}
    list.append(box);
  }
  const loose=vis.filter(s=>!bin.map[s.id]||!bin.folders.some(f=>f.id===bin.map[s.id]));
  if(bin.folders.length&&loose.length)list.append(h('div','bfl','폴더 밖'));
  for(const s of loose)list.append(mkItem(s));
  if(!vis.length)list.append(h('p','hint','가져오기를 눌러 영상·사진·오디오를 넣으세요.'));
  el.append(list);
}
function panelEffects(el){
  el.append(h('p','hint','클립을 선택한 뒤 적용을 누릅니다. 세부 값은 효과 컨트롤에서 바꿉니다.'));
  {const sec0=h('div');sec0.append(h('h3',null,'트랙 효과 (매드무비)'),h('p','hint','카드를 누르면 재생 헤드 위치의 위쪽 트랙에 효과 클립이 들어가고, 그 구간 동안 아래 화면 전체에 걸립니다. 컷이 바뀌는 순간이나 박자에 맞춰 놓아 보세요.'));
    const g0=h('div','gal');for(const[k,n]of TFX)g0.append(drawCard(n,tfxPreview(k),()=>addTrackFx(k)));sec0.append(g0);el.append(sec0);}
  const sec1=h('div');sec1.append(h('h3',null,'비디오 전환'),h('p','hint','카드를 누르면 선택한 클립의 시작에 들어갑니다. "끝" 카드는 클립이 끝날 때 사라지는 전환입니다.'));
  {const g1=h('div','gal');for(const[k,n]of TRANS)g1.append(drawCard(n,transDraw(k,false),()=>applyTransition(k,'in')));
    for(const[k,n]of TRANS)if(k==='dissolve'||k==='dip'||k==='white')g1.append(drawCard(n+' (끝)',transDraw(k,true),()=>applyTransition(k,'out')));sec1.append(g1);}
  el.append(sec1);
  const sec2=section('비디오 효과');
  const FX=[['선명하게',c=>c.fx.sharp=c.fx.sharp||50],['흐리게 (가우시안 블러)',c=>c.fx.blur=c.fx.blur||25],['채색 (색 입히기)',c=>{c.fx.tint=c.fx.tint||'#ff9a3c';c.fx.tintA=c.fx.tintA||50;}],['흑백',c=>c.fx.gray=true],['좌우 뒤집기',c=>c.fx.flip=!c.fx.flip],
    ['자르기(위아래 레터박스)',c=>{c.fx.ct=c.fx.cb=12;}],['비네팅',c=>c.lum.vig=c.lum.vig||55],['효과 모두 지우기',c=>{c.fx=baseV().fx;c.lum=baseV().lum;}]];
  for(const[n,fn]of FX){const d=h('div','fxItem');d.append(h('span',null,n));const a=h('button','mini','적용');
    a.onclick=()=>{const cs=selected().filter(c=>isVis(c)&&c.kind!=='adj'&&(n.startsWith('흐리게')||!isGfx(c)));if(!cs.length){toast('효과를 넣을 클립을 먼저 선택하세요.');return;}pushHistory();cs.forEach(fn);topTab=n==='비네팅'?'lum':'fx';refresh(true);};
    d.append(a);sec2.append(d);}
  el.append(sec2);
  const sec3=section('오디오');
  const d=h('div','fxItem');d.append(h('span',null,'지속 가감속(페이드 인·아웃)'));const a=h('button','mini','적용');
  a.onclick=()=>{const cs=selected().filter(hasAudio);if(!cs.length){toast('소리 클립을 먼저 선택하세요.');return;}pushHistory();cs.forEach(c=>{c.afi=c.afo=Math.min(1,dur(c)/3);});topTab='snd';refresh(true);};
  d.append(a);sec3.append(d);
  const d2=h('div','fxItem');d2.append(h('span',null,'영상에서 오디오 분리'));const a2=h('button','mini','적용');
  a2.onclick=()=>{const c=selected().find(c=>c.kind==='video'&&!c.link);if(!c){toast('소리가 붙어 있는 영상 클립을 선택하세요. 새로 넣은 영상은 이미 분리되어 있습니다.');return;}detachAudio(c);};
  d2.append(a2);sec3.append(d2);
  {const d3=h('div','fxItem');d3.append(h('span',null,'음성 나누기 · 고르기 (음성이 여러 개인 영상)'));const a3=h('button','mini','적용');a3.onclick=()=>splitAudioTracks();d3.append(a3);sec3.append(d3);}
  el.append(sec3);
  const sec4=section('내 애니메이션');
  const sv=h('button','primary','＋ 선택한 클립의 움직임 저장');sv.onclick=saveAnimPreset;
  const fit=h('input');fit.type='checkbox';fit.checked=lsGet('cutroom.fitAnim',true);fit.onchange=()=>lsSet('cutroom.fitAnim',fit.checked);
  sec4.append(h('p','hint','키프레임(⏱)·등장/퇴장 애니메이션·전환을 이름 붙여 저장하고, 다른 클립을 선택한 뒤 카드를 눌러 적용합니다. 우클릭 메뉴로도 적용할 수 있습니다.'),sv,row('클립 길이에 맞추기',fit));
  const list=animPresets();
  if(!list.length)sec4.append(h('p','hint','아직 저장한 애니메이션이 없습니다.'));
  const g=h('div','gal');
  for(const p of list){const w=h('div','preset');w.append(previewCard(p.name,()=>presetPreviewClip(p),()=>applyPreset(p)));
    const pa=h('div','pa'),rn=h('button',null,'이름'),dl=h('button','danger','삭제');
    rn.onclick=()=>renamePreset(p);dl.onclick=()=>{const l=animPresets().filter(x=>x.id!==p.id);lsSet('cutroom.anims',l);renderPanels();toast(`'${p.name}'을(를) 삭제했습니다.`);};
    pa.append(rn,dl);w.append(pa);g.append(w);}
  sec4.append(g);el.append(sec4);
  /* 효과음·배경음 생성 */
  const sec5=section('배경음');
  sec5.append(h('p','hint','▶는 미리 듣기, 이름을 누르면 재생 헤드 위치에 들어갑니다. 효과음은 기본 그래픽 → 효과음 탭의 보관함에 있습니다.'));
  sndGallery(sec5,SND_LIST());
  el.append(sec5);
}
const TOOLS=[['V','선택'],['A','트랙 선택'],['B','잔물결'],['C','자르기'],['T','문자']];
function renderTools(){const el=$('tools');el.textContent='';
  for(const[k,n]of TOOLS){const b=h('button',tool===k?'on':'');b.title=`${n} 도구 (${k})`;b.append(h('b',null,k),document.createTextNode(n));b.onclick=()=>setTool(k);el.append(b);}}

/* ================= 프로그램 모니터 조작 ================= */
// 선택한 클립 하나의 모서리 네모를 끌어 크기를 바꾼다(글자는 글자 크기, 그 밖은 비율)
/* 선택한 것 가운데 화면에 보이는 클립이 하나면 그것(영상을 고르면 연결된 소리도 같이 선택되므로 개수로 판단하면 안 된다) */
function oneVis(){let r=null;for(const id of selIds){const c=byId(id);if(c&&isVis(c)){if(r)return null;r=c;}}return r;}
function resizable(){if(playing||exporting||tool==='T')return null;const c=oneVis();if(!c||!boxes.has(c.id)||(P.lock&&P.lock[c.tr]))return null;
  return c;}
function handlePts(b){const m=W*.008,cx=x=>clamp(x,m,W-m),cy=y=>clamp(y,m,H-m);   // 화면 밖으로 나간 모서리는 화면 안쪽에 붙여 보여 준다(크게 키운 뒤에도 다시 줄일 수 있게)
  return [[cx(b.x),cy(b.y),0],[cx(b.x+b.w),cy(b.y),1],[cx(b.x),cy(b.y+b.h),1],[cx(b.x+b.w),cy(b.y+b.h),0]];}
function cornerAt(x,y,kx){const c=resizable();if(!c)return null;const b=boxes.get(c.id),tol=11*kx;
  for(const[px,py,k]of handlePts(b))if(Math.abs(x-px)<=tol&&Math.abs(y-py)<=tol)return {c,b,px,py,k};return null;}
cv.addEventListener('pointermove',e=>{if(e.buttons||exporting)return;const r=cv.getBoundingClientRect(),kx=W/r.width;
  const cn=cornerAt((e.clientX-r.left)*kx,(e.clientY-r.top)*(H/r.height),kx);cv.style.cursor=cn?(cn.k?'nesw-resize':'nwse-resize'):'';});
cv.addEventListener('pointerdown',e=>{
  if(exporting||e.button)return;const r=cv.getBoundingClientRect(),kx=W/r.width,ky=H/r.height;
  const x=(e.clientX-r.left)*kx,y=(e.clientY-r.top)*ky;
  {const cn=cornerAt(x,y,kx);if(cn&&!trackPick){e.preventDefault();e.stopPropagation();setPlaying(false);
    const c=cn.c,id=c.id,cx=cn.b.x+cn.b.w/2,cy=cn.b.y+cn.b.h/2,d0=Math.max(8,Math.hypot(cn.px-cx,cn.py-cy));
    const isT=c.kind==='text',v0=isT?c.size:val(c,'scale',uOf(c));let moved=false;busy++;
    const mv=ev=>{const px=(ev.clientX-r.left)*kx,py=(ev.clientY-r.top)*ky,f=Math.hypot(px-cx,py-cy)/d0;if(!moved){moved=true;pushHistory();}
      const cc=byId(id);if(!cc)return;
      if(isT)cc.size=clamp(Math.round(v0*f),6,900);else setVal(cc,'scale',clamp(Math.round(v0*f),5,1000));};
    const up=()=>{busy--;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(moved)renderPanels();};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);return;}}
  if(trackPick){e.preventDefault();setPlaying(false);busy++;const x0=x,y0=y;
    const mv=ev=>{const x1=(ev.clientX-r.left)*kx,y1=(ev.clientY-r.top)*ky;trackPick.box={x:Math.min(x0,x1),y:Math.min(y0,y1),w:Math.abs(x1-x0),h:Math.abs(y1-y0)};};
    const up=()=>{busy--;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
      const b=trackPick.box;if(!b||b.w<W*.012||b.h<H*.012){trackPick.box=null;toast('따라갈 대상을 네모로 크게 감싸 주세요.');return;}
      const tp=trackPick;trackPick=null;document.body.classList.remove('picking');startTracking(tp.id,tp.vid,b);};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);return;}
  let hit=null;
  if(tool==='T'){setPlaying(false);
    for(const tr of [...VT].reverse()){const c=clipAt(tr,Math.min(t,Math.max(0,total-.02)));if(!c||P.off[tr]||c.kind!=='text')continue;const b=boxes.get(c.id);
      if(b&&x>=b.x-6&&x<=b.x+b.w+6&&y>=b.y-6&&y<=b.y+b.h+6){hit=c;break;}}
    if(hit){editOnCanvas(hit.id);return;}
    addTextAt(+(x/W*100).toFixed(1),+(y/H*100).toFixed(1),null,true);const nid=selId;newTextId=nid;setTimeout(()=>editOnCanvas(nid,true),40);return;}
  /* 화면에서 바로 잡기: 맨 위에 보이는 개체부터 찾는다. 자막·도형·작은 영상은 누르면 선택되고 그대로 끌면 옮겨진다.
     화면을 가득 채운 배경 영상은 누르면 선택만 되고, 끌면 여러 개를 한 번에 잡는 네모가 그려진다(이미 선택돼 있으면 끌어서 옮긴다). */
  let bg=null;
  for(const tr of [...VT].reverse()){const c=clipAt(tr,Math.min(t,Math.max(0,total-.02)));if(!c||P.off[tr]||!isVis(c)||c.kind==='adj')continue;const b=boxes.get(c.id);
    if(!b||x<b.x||x>b.x+b.w||y<b.y||y>b.y+b.h)continue;
    const full=b.w>=W*.97&&b.h>=H*.97;
    // 가득 찬 배경은, 화면에 다른 개체가 있으면 끌 때 네모 선택이 우선이다(Alt를 누르고 끌면 배경을 옮긴다). 다른 개체가 없고 이미 선택돼 있으면 끌어서 옮긴다.
    if(full&&!e.altKey&&(!selIds.has(c.id)||[...boxes.entries()].some(([k,bb])=>k!==c.id&&!(bb.w>=W*.97&&bb.h>=H*.97)))){if(!bg)bg=c;continue;}
    if(P.lock&&P.lock[c.tr]){continue;}
    hit=c;break;}
  if(!hit){canvasMarquee(e,x,y,kx,ky,bg);return;}
  setPlaying(false);
  if(e.shiftKey){if(selIds.has(hit.id)){selIds.delete(hit.id);selId=[...selIds].pop()||null;}else{selIds.add(hit.id);selId=hit.id;}afterSelect();return;}
  if(!selIds.has(hit.id)){selectOnly(hit.id);afterSelect();}else selId=hit.id;
  const moving=[...selIds].map(byId).filter(c=>c&&isVis(c)&&boxes.has(c.id));
  const start=moving.map(c=>({id:c.id,ox:val(c,'x',uOf(c)),oy:val(c,'y',uOf(c))}));
  const b0=unionBox(moving.map(c=>boxes.get(c.id))),others=[...boxes.entries()].filter(([k,b])=>!selIds.has(k)&&b.w<W*.97).map(([,b])=>b);
  const sx=e.clientX,sy=e.clientY;let moved=false;busy++;
  const mv=ev=>{if(!moved){moved=true;pushHistory();}
    let dx=(ev.clientX-sx)*kx,dy=(ev.clientY-sy)*ky;guides=[];
    if(b0&&!(ev.ctrlKey||ev.metaKey)){const thr=8*kx;
      const xs=[0,W/2,W,W*.05,W*.95],ys=[0,H/2,H,H*.05,H*.95];for(const o of others){xs.push(o.x,o.x+o.w/2,o.x+o.w);ys.push(o.y,o.y+o.h/2,o.y+o.h);}
      const fit=(pos,lines,len)=>{let best=null;for(const p0 of [pos,pos+len/2,pos+len])for(const L of lines){const d=L-p0;if(Math.abs(d)<thr&&(!best||Math.abs(d)<Math.abs(best.d)))best={d,L};}return best;};
      const fx=fit(b0.x+dx,xs,b0.w),fy=fit(b0.y+dy,ys,b0.h);
      if(fx){dx+=fx.d;guides.push({v:1,p:fx.L,c:fx.L===W/2?'#ff3dbb':'#ff4d6d'});}
      if(fy){dy+=fy.d;guides.push({v:0,p:fy.L,c:fy.L===H/2?'#ff3dbb':'#ff4d6d'});}
      // 같은 간격 안내: 화면 가운데 맞춤일 때 좌우 여백 표시
    }
    for(const s0 of start){const c=byId(s0.id);if(!c)continue;setVal(c,'x',+(s0.ox+dx/W*100).toFixed(2));setVal(c,'y',+(s0.oy+dy/H*100).toFixed(2));}
  };
  const up=()=>{busy--;guides=[];removeEventListener('pointermove',mv);removeEventListener('pointerup',up);if(moved)renderPanels();};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
});
let guides=[],cvMarq=null;
function unionBox(bs){bs=bs.filter(Boolean);if(!bs.length)return null;const x=Math.min(...bs.map(b=>b.x)),y=Math.min(...bs.map(b=>b.y));
  return {x,y,w:Math.max(...bs.map(b=>b.x+b.w))-x,h:Math.max(...bs.map(b=>b.y+b.h))-y};}
function canvasMarquee(e,x0,y0,kx,ky,bg){
  const r=cv.getBoundingClientRect(),add=e.shiftKey,base=new Set(add?selIds:[]);let moved=false;busy++;
  const mv=ev=>{const x=(ev.clientX-r.left)*kx,y=(ev.clientY-r.top)*ky;if(!moved&&Math.hypot(x-x0,y-y0)<6*kx)return;moved=true;
    cvMarq={x:Math.min(x,x0),y:Math.min(y,y0),w:Math.abs(x-x0),h:Math.abs(y-y0)};
    const ids=new Set(base);for(const[id,b]of boxes){if(b.w>=W*.97&&b.h>=H*.97)continue;
      if(b.x<cvMarq.x+cvMarq.w&&b.x+b.w>cvMarq.x&&b.y<cvMarq.y+cvMarq.h&&b.y+b.h>cvMarq.y)ids.add(id);}
    selIds=ids;selId=[...ids].pop()||null;};
  const up=()=>{busy--;cvMarq=null;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
    if(!moved){if(bg){if(add){if(selIds.has(bg.id))selIds.delete(bg.id);else selIds.add(bg.id);selId=[...selIds].pop()||null;}else selectOnly(bg.id);}else if(!add)selectOnly(null);}afterSelect();};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
}
cv.addEventListener('contextmenu',e=>{
  e.preventDefault();const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let hit=null;
  for(const tr of [...VT].reverse()){const c=clipAt(tr,Math.min(t,Math.max(0,total-.02)));if(!c||P.off[tr])continue;const b=boxes.get(c.id);if(b&&x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){hit=c;break;}}
  if(!hit){ctxMenu(e,[{n:'여기에 자막 추가',f:()=>addTextAt(+(x/W*100).toFixed(1),+(y/H*100).toFixed(1))},{n:'붙여넣기',k:kl('paste'),f:()=>pasteClips(),off:!clipBoard}]);return;}
  if(!selIds.has(hit.id)){selectOnly(hit.id);afterSelect();}ctxMenu(e,clipMenu(hit,t));
});
cv.addEventListener('dblclick',()=>{const c=byId(selId);if(c&&c.kind==='text')editOnCanvas(c.id);});

/* ================= 저장소: 내 컴퓨터(IndexedDB) · 클라우드(db · assets) ================= */
const store={mode:'local',db:null,user:null,assets:null,uid:null,me:null};
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open('cutroom',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');
  r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}catch(e){rej(e);}});}
async function idbDo(mode,fn){const db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('files',mode),st=tx.objectStore('files'),rq=fn(st);
  tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=tx.onabort=()=>rej(tx.error);});}
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
async function initStore(){
  try{
    if(!(window.claude&&window.claude.use))return;
    const [db,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
    if(!db||!u)return;const id=await u.id();if(!id)return;
    store.db=db;store.user=u;store.uid=id;store.mode='cloud';store.me=await u.me();
    try{store.assets=await window.claude.use('assets');}catch(e){}
  }catch(e){}
}
const myDoc=pid=>store.db.collection('data/users/'+store.uid).doc(pid);
const sharedDoc=pid=>store.db.collection('projects').doc(pid);
let projects={mine:[],shared:[]},unsubs=[];
function listen(){
  unsubs.forEach(f=>f());unsubs=[];
  if(store.mode==='fb'){const ref=fb.db.ref('userProjects/'+fb.user.uid),cb=ref.on('value',snap=>{const v=snap.val()||{};const all=Object.values(v);
      projects.mine=all.filter(r=>!r.collab);projects.shared=all.filter(r=>r.collab).map(r=>Object.assign({},r,{members:[fb.user.uid]}));renderHome();},()=>toast('작품 목록을 불러오지 못했습니다.'));
    unsubs.push(()=>ref.off('value',cb));return;}
  if(store.mode!=='cloud'){projects.mine=Object.values(lsGet('cutroom.projects',{}));projects.shared=[];renderHome();return;}
  const tm=setTimeout(()=>{$('who').append(h('span',null,' · 저장소에 아직 연결되지 않았습니다'));},10000);
  unsubs.push(store.db.collection('data/users/'+store.uid).onSnapshot(s=>{clearTimeout(tm);projects.mine=s.docs.map(d=>d.data());renderHome();},e=>{clearTimeout(tm);toast('작품 목록을 불러오지 못했습니다.');}));
  unsubs.push(store.db.collection('projects').onSnapshot(s=>{projects.shared=s.docs.map(d=>d.data());renderHome();},()=>{}));
}
function mediaMeta(){return Object.values(S).filter(s=>s.type!=='adj').map(s=>({id:s.id,name:s.name,fname:s.fname,type:s.type,duration:s.duration,w:s.w,h:s.h,thumb:s.thumb,c1:s.c1,c2:s.c2,asset:s.asset||null}));}
function recordOf(){
  return Object.assign({},cur,{P,media:mediaMeta(),updatedAt:Date.now(),rev:Date.now(),sess:SESSION,updatedBy:store.uid||null});
}
let lastSaved='',saving=false,again=false,appliedRev=0,remoteUnsub=null,pendingRemote=null;
async function saveNow(force){
  if(!cur)return;const snap=JSON.stringify({P,m:mediaMeta(),n:cur.name});
  if(!force&&snap===lastSaved)return;
  if(saving){again=true;return;}
  saving=true;lastSaved=snap;$('saveState').textContent='저장 중…';
  const rec=recordOf();appliedRev=rec.rev;
  if(net.role)p2pSend({type:'state',P:rec.P,media:rec.media,name:rec.name,sess:SESSION,rev:rec.rev,by:(prof()||{}).name});
  try{
    if(store.mode==='fb')await fbWrite(rec,false);
    else if(cur.collab&&store.mode==='cloud')await sharedDoc(cur.id).set(rec);
    else if(store.mode==='cloud')await myDoc(cur.id).set(rec);
    else{const all=lsGet('cutroom.projects',{});all[cur.id]=rec;if(!lsSet('cutroom.projects',all))throw new Error('full');}
    $('saveState').textContent='저장됨 '+new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'});
  }catch(e){
    lastSaved='';const q=e&&e.code==='quota_exceeded';
    $('saveState').textContent=q?'저장 공간이 가득 찼습니다':'저장하지 못했습니다';
    if(e&&e.code==='invalid_argument')toast('이 작품을 바꿀 권한이 없습니다. 작품 주인에게 편집 권한을 요청하세요.');
  }
  saving=false;if(again){again=false;saveNow();}
}
setInterval(()=>{if(cur&&!exporting&&!busy)saveNow();},1500);
function thumbNow(){try{const c=document.createElement('canvas');c.width=192;c.height=Math.round(192*H/W);c.getContext('2d').drawImage(cv,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6);}catch(e){return null;}}

/* 미디어 파일 */
function thumbOf(src,w,hh){try{const c=document.createElement('canvas');c.width=160;c.height=90;const g=c.getContext('2d');
  const k=Math.max(160/w,90/hh);g.drawImage(src,(160-w*k)/2,(90-hh*k)/2,w*k,hh*k);return c.toDataURL('image/jpeg',.7);}catch(e){return null;}}
function typeOf(file){
  const ext=(file.name.split('.').pop()||'').toLowerCase();
  return file.type.startsWith('video')?'video':file.type.startsWith('audio')?'audio':file.type.startsWith('image')?'image':
    ['mp4','mov','webm','mkv','m4v'].includes(ext)?'video':['mp3','wav','ogg','m4a','aac','flac'].includes(ext)?'audio':['png','jpg','jpeg','gif','webp'].includes(ext)?'image':null;
}
function probe(file,onp){
  return new Promise(res0=>{let pel=null;const res=x=>{try{if(pel){pel.onprogress=null;pel.removeAttribute('src');pel.load();}}catch(e){}res0(x);};
    const type=typeOf(file);if(!type){res(null);return;}
    const url=URL.createObjectURL(file),base={id:rid('m'),name:file.name.replace(/\.[^.]+$/,''),fname:file.name,type,url,file};
    if(type==='image'){const img=new Image();img.onload=()=>res({...base,img,w:img.naturalWidth,h:img.naturalHeight,duration:3600,thumb:thumbOf(img,img.naturalWidth,img.naturalHeight)});
      img.onerror=()=>res(null);img.src=url;return;}
    const el=document.createElement(type);pel=el;el.preload='auto';el.muted=true;el.playsInline=true;let done=false;
    el.onprogress=()=>{try{if(onp&&el.buffered.length&&isFinite(el.duration))onp(el.buffered.end(el.buffered.length-1)/el.duration);}catch(e){}};
    const fin=x=>{if(done)return;done=true;const d=isFinite(el.duration)&&el.duration>0?el.duration:0;if(!d){res(null);return;}
      res({...base,duration:d,w:el.videoWidth||0,h:el.videoHeight||0,...x});};
    el.onerror=()=>{if(!done){done=true;res(null);}};
    el.onloadedmetadata=()=>{
      if(!isFinite(el.duration)){el.currentTime=1e7;el.ontimeupdate=()=>{if(isFinite(el.duration)){el.ontimeupdate=null;el.onloadedmetadata();}};return;}
      if(type==='audio'){fin();return;}
      el.onseeked=()=>fin({thumb:thumbOf(el,el.videoWidth,el.videoHeight)});el.currentTime=Math.min(.5,el.duration/2);setTimeout(()=>fin(),Math.min(30000,2500+file.size/1048576*40));};
    el.src=url;setTimeout(()=>{if(!done){done=true;res(null);}},Math.min(180000,8000+file.size/1048576*120));
  });
}
const objUrls=new Map();
function shortUrl(u){if(!u||u.length<200||!u.startsWith('data:'))return u;let o=objUrls.get(u);if(o)return o;
  try{const i=u.indexOf(','),mime=u.slice(5,u.indexOf(';')),bin=atob(u.slice(i+1)),a=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)a[j]=bin.charCodeAt(j);
    o=URL.createObjectURL(new Blob([a],{type:mime}));}catch(e){o=u;}
  if(objUrls.size>3000){for(const v of objUrls.values())try{URL.revokeObjectURL(v);}catch(e){}objUrls.clear();}
  objUrls.set(u,o);return o;}
function stripAt(s,tt){const a=s.strip;if(!a||!a.length)return shortUrl(s.thumb);let lo=0,hi=a.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(a[m].t<tt)lo=m;else hi=m;}const best=Math.abs(a[lo].t-tt)<=Math.abs(a[hi].t-tt)?a[lo]:a[hi];return shortUrl(best.u);}
let stripBusy=false;
async function queueStrips(){
  if(stripBusy)return;stripBusy=true;
  try{for(const s of Object.values(S)){
    if(!s.url||s.offline)continue;
    if(s.type==='video'&&!s.strip){s.strip=[];await buildStrip(s);if(cur)renderTimeline();}
    if((s.type==='video'||s.type==='audio')&&!s.peaks&&!s.noPeaks){await buildPeaks(s);if(cur)renderTimeline();}
  }}catch(e){}
  stripBusy=false;
}
function buildStrip(s){
  return new Promise(res=>{
    const v=document.createElement('video');v.muted=true;v.preload='auto';v.playsInline=true;v.src=s.url;
    const n=Math.max(2,Math.min(60,Math.ceil(s.duration/1.5))),out=[];let i=0;
    const cv2=document.createElement('canvas');cv2.width=160;cv2.height=90;const g=cv2.getContext('2d');
    const next=()=>{if(i>=n){s.strip=out;v.removeAttribute('src');v.load();res();return;}if(playing||exporting){setTimeout(next,400);return;}v.currentTime=Math.min(s.duration-.05,(i+.5)*s.duration/n);};
    v.onseeked=()=>{try{const k=Math.max(160/v.videoWidth,90/v.videoHeight);g.drawImage(v,(160-v.videoWidth*k)/2,(90-v.videoHeight*k)/2,v.videoWidth*k,v.videoHeight*k);
      out.push({t:v.currentTime,u:cv2.toDataURL('image/jpeg',.62)});}catch(e){}i++;next();};
    v.onloadedmetadata=next;v.onerror=()=>{s.strip=[];res();};setTimeout(()=>{if(i<n){s.strip=out;try{v.removeAttribute('src');v.load();}catch(e){}res();}},180000);
  });
}
async function buildPeaks(s){
  if(!actx||!s.file||s.file.size>100*1048576||s.duration>2400){s.noPeaks=true;return;}
  try{const buf=await actx.decodeAudioData(await s.file.arrayBuffer());const rate=100,n=Math.ceil(buf.duration*rate),pk=new Float32Array(n);
    const chs=[];for(let ch=0;ch<Math.min(2,buf.numberOfChannels);ch++)chs.push(buf.getChannelData(ch));
    const step=buf.sampleRate/rate;
    for(let i=0;i<n;i++){let m=0;const a=Math.floor(i*step),b=Math.min(buf.length,Math.floor((i+1)*step));for(const d2 of chs)for(let j=a;j<b;j+=4){const v2=Math.abs(d2[j]);if(v2>m)m=v2;}pk[i]=m;}
    s.peaks=pk;s.peakRate=rate;}catch(e){s.noPeaks=true;}
}
const waveCache=new Map();
function waveCanvas(c,s,d,L,R){
  if(!s||!s.peaks)return null;
  const full=Math.max(4,Math.round(d*pps));let a=0,b=full;
  if(full>6000){a=clamp(Math.floor((L||0)/1000)*1000,0,full);b=clamp(Math.ceil((R==null?6000:R)/1000)*1000,a,full);if(b-a<4)return null;}
  const wkey=[s.id,s.peaks.length,c.in,c.speed,d.toFixed(3),pps,typeof c.vol==='number'?c.vol:'k',RH.A,a,b].join('|');
  const old=waveCache.get(c.id);if(old&&old.key===wkey)return old.el;
  const el=waveCanvas0(c,s,d,a,b-a);if(waveCache.size>400)waveCache.clear();waveCache.set(c.id,{key:wkey,el});return el;
}
function waveCanvas0(c,s,d,a,w){
  const hh=RH.A-22,cv3=document.createElement('canvas');cv3.className='wv';cv3.style.left=a+'px';
  const dpr=Math.min(2,window.devicePixelRatio||1);cv3.width=Math.round(w*dpr);cv3.height=Math.round(hh*dpr);cv3.style.width=w+'px';cv3.style.height=hh+'px';
  const g=cv3.getContext('2d');g.scale(dpr,dpr);g.fillStyle=s.type==='audio'?'#7ec8ff':'#7ec8ff';
  const vol=(typeof c.vol==='number'?c.vol:100)/100;
  for(let x=0;x<w;x++){const t0=c.in+((a+x)/pps)*c.speed,t1=c.in+((a+x+1)/pps)*c.speed;let m=0;
    for(let i=Math.floor(t0*s.peakRate);i<=Math.ceil(t1*s.peakRate)&&i<s.peaks.length;i++)if(s.peaks[i]>m)m=s.peaks[i];
    const y=Math.min(1,Math.sqrt(m)*vol)*(hh-2);g.fillRect(x,hh-y,1,y);}
  return cv3;
}
const BIG_COPY=1024*1048576; // 1GB가 넘으면 브라우저 저장소에 복사하지 않는다(30GB 원본도 버티도록)
const IS_HANDLE=x=>x&&typeof x==='object'&&x.kind==='file'&&typeof x.getFile==='function';
async function rememberFile(id,f,hd){
  try{if(hd){await idbDo('readwrite',st=>st.put(hd,id));return;}
    if(f.size<=BIG_COPY)await idbDo('readwrite',st=>st.put(f,id));else await idbDo('readwrite',st=>st.delete(id));}catch(e){}
}
async function recallFile(s,ask){
  let v=null;try{v=await idbDo('readonly',st=>st.get(s.id));}catch(e){}
  if(v&&!IS_HANDLE(v))return v;
  const bk=()=>vaultBackup(s).catch(()=>null);if(!v)return bk();
  s.handle=v;
  try{let q=await v.queryPermission({mode:'read'});if(q!=='granted'&&ask)q=await v.requestPermission({mode:'read'});if(q==='granted'){const f=await v.getFile();await f.slice(0,1).arrayBuffer();return f;}}catch(e){}
  return bk();   // 원본이 없거나 읽을 허락이 없으면 저장고의 복사본을 쓴다
}
async function relinkHandles(){
  let n=0;for(const s of Object.values(S)){if(!s.offline||!s.handle)continue;const f=await recallFile(s,true);if(f){attach(s,f);n++;}}
  if(n){refresh(true);toast(`원본 파일 ${n}개를 다시 연결했습니다.`);}
}
async function pickFiles(){
  if(window.showOpenFilePicker){
    let hs;try{hs=await showOpenFilePicker({multiple:true,types:[{description:'영상·소리·사진',accept:{'video/*':['.mp4','.mov','.webm','.mkv','.m4v'],'audio/*':['.mp3','.wav','.ogg','.m4a','.aac','.flac'],'image/*':['.png','.jpg','.jpeg','.gif','.webp']}}]});}
    catch(e){if(e&&e.name==='AbortError')return;$('file').click();return;}
    const fs=[];for(const hd of hs){try{const f=await hd.getFile();f._h=hd;fs.push(f);}catch(e){}}
    importFiles(fs);return;}
  $('file').click();
}
function attach(s,blob){
  s.file=blob;s.url=URL.createObjectURL(blob);s.offline=false;s.strip=null;s.peaks=null;s.noPeaks=false;
  if(s.type==='image'){const img=new Image();img.onload=()=>{s.img=img;s.w=img.naturalWidth;s.h=img.naturalHeight;};img.src=s.url;}
}
const UPLOADABLE={mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp'};
async function shareMedia(s){
  if(!store.assets||s.asset||!s.file||s.uploading)return;
  const ext=(s.fname||'').split('.').pop().toLowerCase(),tp=UPLOADABLE[ext];
  if(!tp||s.file.size>20*1048576){s.noShare=true;return;}
  s.uploading=true;
  try{const r=await store.assets.upload(s.file,{type:tp});s.asset=r.id;}catch(e){s.noShare=true;}
  s.uploading=false;if(cur&&botTab==='proj')renderPanels();
}
async function loadMediaFor(rec){
  S={adj:ADJ};
  for(const m of rec.media||[]){S[m.id]=Object.assign({},m);}
  if(rec.demo){Object.assign(S,demoProject.samples());}
  for(const s of Object.values(S)){
    if(!['video','audio','image'].includes(s.type))continue;
    let f=await recallFile(s,false);
    if(!f&&s.asset){try{const r=await fetch('/_blob/'+s.asset);if(r.ok){f=await r.blob();try{await idbDo('readwrite',st=>st.put(f,s.id));}catch(e){}}}catch(e){}}
    if(f)attach(s,f);else s.offline=true;
  }
}
demoProject.samples=()=>({s1:{id:'s1',name:'예시 클립 A',type:'sample',duration:20,c1:'#1f4fa8',c2:'#18b3a4'},s2:{id:'s2',name:'예시 클립 B',type:'sample',duration:20,c1:'#a8324f',c2:'#f09a3e'}});
async function importFiles(files){
  files=[...files];if(!files.length||!cur)return;let bad=0,relinked=0,bigNoKeep=0;const added=[];
  let lbar=null,ltxt=null,lname=null;
  modal(b=>{b.append(h('h3',null,'불러오는 중…'));lname=h('p','hint','');b.append(lname);const bar=h('div','bar');lbar=h('i');bar.append(lbar);b.append(bar);ltxt=h('p','hint num','0%');b.append(ltxt);});
  const setP=(i,f,r)=>{const tot=(i+Math.min(1,r||0))/files.length;if(lbar)lbar.style.width=(tot*100).toFixed(1)+'%';if(ltxt)ltxt.textContent=`${Math.round(tot*100)}% · ${i+1}/${files.length}`;if(lname)lname.textContent=f.name+' ('+(f.size/1048576).toFixed(1)+'MB)';};
  for(const[fi,f]of files.entries()){setP(fi,f,0);
    const off=Object.values(S).find(s=>s.offline&&s.fname===f.name);
    if(off){attach(off,f);rememberFile(off.id,f,f._h).then(()=>vaultAdd(off));if(net.role)p2pSend({type:'have',id:off.id});relinked++;continue;}
    const s=await probe(f,r=>setP(fi,f,r*.9));setP(fi,f,1);if(s){S[s.id]=s;added.push(s);rememberFile(s.id,f,f._h).then(()=>vaultAdd(s));if(!f._h&&f.size>BIG_COPY)bigNoKeep++;}else bad++;
  }
  if(added.length&&!P.clips.some(c=>c.kind!=='text')){
    pushHistory();
    for(const s of added){if(s.type==='audio')continue;const at=Math.max(0,...P.clips.filter(c=>c.tr==='V1').map(end));mkPair(s.id,'V1',at).forEach(c=>P.clips.push(c));}
    for(const s of added){if(s.type!=='audio')continue;const tr=freeTrack(AT,0,s.duration)||AT[AT.length-1];P.clips.push(mkClip(s.id,tr,0));}
    relayout();fitZoom();
  }
  closeModal();botTab='proj';refresh(true);
  if(relinked)toast(`오프라인 미디어 ${relinked}개를 다시 연결했습니다.`);
  else if(bad)toast(`${bad}개 파일은 이 브라우저에서 열 수 없는 형식입니다. MP4(H.264)나 WebM으로 바꿔 다시 가져오세요.`);
  else if(bigNoKeep)toast(`${added.length}개 파일을 가져왔습니다. 1GB가 넘는 파일은 복사하지 않고 원본을 바로 씁니다 — 작품을 다시 열 때 같은 파일을 한 번 더 가져오면 연결됩니다.`);
  else toast(`${added.length}개 파일을 가져왔습니다.`);
  if(cur.collab)for(const s of added)shareMedia(s);
  if(net.role)for(const s of added)p2pSendFile(s);
}
$('file').onchange=e=>{importFiles(e.target.files);e.target.value='';};
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',async e=>{e.preventDefault();if(!cur||!e.dataTransfer)return;const dt=e.dataTransfer,fl=[...dt.files];
  const items=[...dt.items||[]].filter(i=>i.kind==='file'&&i.getAsFileSystemHandle).map(i=>i.getAsFileSystemHandle());
  if(items.length===fl.length&&items.length){try{const hs=await Promise.all(items);fl.forEach((f,i)=>{if(hs[i]&&hs[i].kind==='file')f._h=hs[i];});}catch(e){}}
  importFiles(fl);});

/* ================= 작품 열기 · 만들기 · 공동 작업 ================= */
function newRecord(name,w,hh,extra){
  return Object.assign({id:rid('p'),name,w,h:hh,owner:store.uid||null,collab:false,members:store.uid?[store.uid]:[],createdAt:Date.now(),updatedAt:Date.now(),
    P:{w,h:hh,fps:60,clips:[],off:{}},media:[]},extra||{});
}
function nextName(){const n=projects.mine.length+1;return `내 작품 ${n}`;}
async function createProject(opts){
  opts=opts||{};const [w,hh]=(opts.size||$('aspect').value).split('x').map(Number);
  const rec=newRecord(opts.name||nextName(),w,hh);
  if(opts.demo){const p=demoProject();p.w=w;p.h=hh;rec.P=p;rec.demo=true;rec.name='예시 프로젝트';}
  await openProject(rec,true);
  if(opts.template){addTextAt(null,null,opts.template);}
  if(opts.importNow)setTimeout(()=>pickFiles(),50);
}
async function openProject(rec,isNew){
  dropMedia();
  cur={id:rec.id,name:rec.name,owner:rec.owner,collab:!!rec.collab,members:rec.members||[],createdAt:rec.createdAt,demo:!!rec.demo,thumb:rec.thumb||null};
  P=clone(rec.P||{clips:[]});P.off=P.off||{};P.fps=P.fps||30;P.clips=(P.clips||[]).map(c=>c.kind==='text'?normText(c):c);
  W=P.w||rec.w||1920;H=P.h||rec.h||1080;
  cur.atkSeen={};for(const c of P.clips)if(c.kind==='video')cur.atkSeen[c.id]=1;   // 이미 편집해 둔 작품의 영상은 자동 음성 나누기 대상에서 뺀다(새로 넣는 영상만)
  hist.length=0;fut.length=0;selIds=new Set();selId=null;t=0;srcId=null;topTab='src';botTab='proj';gfxTab='edit';
  $('home').hidden=true;$('app').hidden=false;$('pname').value=cur.name;$('saveState').textContent='불러오는 중…';
  await loadMediaFor(rec);
  applySize();renderTools();relayout();renderPanels();updBtns();fitZoom();
  P.clips.filter(c=>c.kind==='text').forEach(loadFont);
  lastSaved=isNew?'':JSON.stringify({P,m:mediaMeta(),n:cur.name});appliedRev=rec.rev||0;
  if(isNew){if(store.mode==='fb'){try{await fbWrite(recordOf(),true);}catch(e){}}saveNow(true);}else $('saveState').textContent='저장됨';
  watchRemote();renderCollabBar();
  if(Object.values(S).some(s=>s.offline&&s.handle)){modal(b=>{b.append(h('h3',null,'원본 파일 다시 연결'),h('p','hint','큰 영상은 복사하지 않고 원본 파일을 바로 씁니다. 다시 열 때는 파일을 읽어도 되는지 한 번 허락해 주세요.'));
    const a2=h('div','acts'),no=h('button',null,'나중에'),ok=h('button','primary','허용하고 연결');no.onclick=closeModal;ok.onclick=async()=>{closeModal();await relinkHandles();};a2.append(no,ok);b.append(a2);});}
  else if(Object.values(S).some(s=>s.offline))toast('일부 미디어가 이 기기에 없습니다(빨간 표시). 같은 파일을 가져오면 자동으로 연결됩니다.');
  if(cur.collab)Object.values(S).forEach(shareMedia);
}
function watchRemote(){
  if(remoteUnsub){remoteUnsub();remoteUnsub=null;}
  if(store.mode==='fb'){fbWatch();return;}
  if(!cur||!cur.collab||store.mode!=='cloud')return;
  remoteUnsub=sharedDoc(cur.id).onSnapshot(snap=>{
    if(!snap.exists){toast('이 공동 작업 작품이 삭제되었습니다.');goHome();return;}
    const d=snap.data();cur.members=d.members||[];cur.name=d.name;if(document.activeElement!==$('pname'))$('pname').value=d.name;renderCollabBar(d.updatedBy);
    if(d.sess===SESSION||(d.rev||0)<=appliedRev)return;
    if(busy||exporting){pendingRemote=d;return;}applyRemote(d);
  },()=>{});
}
setInterval(()=>{if(pendingRemote&&!busy&&!exporting){const d=pendingRemote;pendingRemote=null;applyRemote(d);}},500);
async function applyRemote(d){
  appliedRev=d.rev||0;if(d.name&&cur){cur.name=d.name;if(document.activeElement!==$('pname'))$('pname').value=d.name;}P=clone(d.P);P.clips=P.clips.map(c=>c.kind==='text'?normText(c):c);
  let fresh=false;
  for(const m of d.media||[]){if(!S[m.id]){S[m.id]=Object.assign({},m);fresh=true;}else if(m.asset&&!S[m.id].asset)S[m.id].asset=m.asset;}
  if(fresh){for(const s of Object.values(S)){if(s.url||!['video','audio','image'].includes(s.type))continue;
    let f=await recallFile(s,false);
    if(!f&&s.asset){try{const r=await fetch('/_blob/'+s.asset);if(r.ok)f=await r.blob();}catch(e){}}
    if(f)attach(s,f);else s.offline=true;}}
  if(P.w!==W||P.h!==H){W=P.w;H=P.h;applySize();}
  lastSaved=JSON.stringify({P,m:mediaMeta(),n:cur.name});
  selIds=new Set([...selIds].filter(byId));if(!byId(selId))selId=null;
  refresh(true);if(net.role)p2pNeedMedia();
}
async function renderCollabBar(lastBy){
  const el=$('collabBar');el.textContent='';
  $('bCollab').textContent=net.role?(net.role==='host'?'🖧 서버 열림':'🖧 참여 중'):cur&&cur.collab?'👥 공동 작업 중':store.mode==='fb'?'👥 공동 작업':CAN_P2P?'🖧 서버 열기':'공동 작업';
  if(net.role){for(const p of Object.values(net.people)){if(!p)continue;const s2=h('span','pchip',p.name||'참여자');s2.style.borderColor=s2.style.color=p.color||'#2fd5c5';el.append(s2);}return;}
  if(store.mode==='fb'&&cur&&cur.collab){for(const u of cur.members||[]){const p=(await fb.db.ref('profiles/'+u).get().catch(()=>null));const v=p&&p.val()||{};const s2=h('span','pchip',(v.name||'참여자')+(u===lastBy&&u!==fb.user.uid?' · 방금 수정':''));s2.style.borderColor=s2.style.color=v.color||'#2fd5c5';el.append(s2);}return;}
  if(!cur||!cur.collab||!store.user)return;
  const ps=await store.user.profiles(cur.members||[]);
  for(const id of cur.members||[]){const p=ps[id];if(!p)continue;const i=h('img');i.src=p.avatarUrl;i.alt=p.name||'참여자';i.title=(p.name||'참여자')+(id===lastBy?' · 방금 수정':'');i.style.borderColor=p.color;el.append(i);}
  if(lastBy&&lastBy!==store.uid&&ps[lastBy])el.append(h('span',null,(ps[lastBy].name||'누군가')+'님이 수정'));
}
async function goHome(){
  endCanvasEdit();
  if(cur){setPlaying(false);const th=thumbNow();if(th)cur.thumb=th;await saveNow(true);}
  if(remoteUnsub){remoteUnsub();remoteUnsub=null;}
  fb.offs.forEach(f=>f());fb.offs=[];fbStopPeer();clearCursors();
  if(net.role){toast(net.role==='host'?'서버를 닫았습니다.':'공동 작업에서 나왔습니다.');p2pReset();}
  $('monFrame').classList.remove('max');dropMedia();srcVid.pause();cur=null;$('app').hidden=true;$('home').hidden=false;
  if(store.mode!=='cloud')projects.mine=Object.values(lsGet('cutroom.projects',{}));renderHome();
}
const SITE_APP='https://yoonslog.github.io/cutroom/app/';
function siteLogin(){
  modal(b=>{b.append(h('h3',null,'Velo 계정으로 로그인'),h('p','hint','이 페이지에서는 계정 서버에 연결할 수 없어 작품이 이 브라우저에만 저장됩니다. 회원가입·로그인과 공동 작업은 Velo 사이트나 Windows 앱에서 할 수 있습니다.'));
    const a2=h('a',null,SITE_APP);a2.href=SITE_APP;a2.target='_blank';a2.rel='noopener';const p2=h('p');p2.append(a2);b.append(p2);
    const a=h('div','acts'),c=h('button','primary','확인');c.onclick=closeModal;a.append(c);b.append(a);});
}
function needLogin(){if(!IS_APP&&!CAN_P2P&&!fb.on){siteLogin();return;}
  modal(b=>{b.append(h('h3',null,'공동 작업은 로그인이 필요합니다'));
    b.append(h('p','hint',IS_APP?'PC 앱에서는 작품이 이 컴퓨터에만 저장됩니다. 공동 작업은 Velo 웹 사이트에서 로그인한 뒤 할 수 있습니다.':'Claude 계정으로 로그인하면 작품이 계정에 저장되고 공동 작업을 할 수 있습니다. 계정이 없으면 claude.ai에서 무료로 가입한 뒤 이 페이지를 다시 열어 주세요.'));
    const a=h('div','acts'),c=h('button','primary','확인');c.onclick=closeModal;a.append(c);b.append(a);});
}
async function startCollab(rec){
  if(store.mode==='fb'){if(!cur||cur.id!==rec.id){await fbOpen(rec);}fbCollabDialog();return;}
  if(fb.on&&!fb.user){fbAuthDialog('login');return;}
  if(store.mode!=='cloud'){needLogin();return;}
  if(rec.collab){showCollabHelp();return;}
  const open=cur&&cur.id===rec.id;
  if(open){await saveNow(true);rec=recordOf();}
  const d=Object.assign({},rec,{collab:true,owner:store.uid,members:[store.uid],rev:Date.now(),sess:SESSION});
  try{await sharedDoc(rec.id).set(d);await myDoc(rec.id).delete();}
  catch(e){toast(e&&e.code==='quota_exceeded'?'저장 공간이 가득 차서 공동 작업으로 옮기지 못했습니다.':'공동 작업을 시작하지 못했습니다. 이 페이지의 편집 권한이 있는지 확인해 주세요.');return;}
  if(open){cur.collab=true;cur.owner=store.uid;cur.members=[store.uid];appliedRev=d.rev;watchRemote();renderCollabBar();
    const big=Object.values(S).filter(s=>s.file&&s.file.size>20*1048576).length;
    Object.values(S).forEach(shareMedia);if(big)toast(`20MB가 넘는 파일 ${big}개는 공유되지 않습니다. 함께하는 사람도 같은 파일을 가져오면 자동으로 연결됩니다.`);}
  showCollabHelp();
}
function showCollabHelp(){
  modal(b=>{b.append(h('h3',null,'👥 공동 작업이 켜졌습니다'));
    const ol=h('ol');
    ['이 페이지 오른쪽 위의 공유 메뉴에서 함께할 사람을 초대하세요. 편집하려면 편집자(Editor) 또는 기여자(Contributor) 권한이 필요합니다.',
     '초대받은 사람이 Claude 계정으로 로그인해 이 링크를 열면, 첫 화면 "내 작품"에 이 작품이 "참여하기"로 보입니다.',
     '누가 고치든 1~2초 안에 모두의 화면에 반영되고, 상단에 참여자 얼굴이 보입니다.',
     '영상·사진(20MB 이하 MP4·WebM·PNG·JPG)은 자동으로 공유됩니다. 음악 파일과 더 큰 파일은 각자 같은 파일을 가져오면 연결됩니다.'].forEach(s=>ol.append(h('li',null,s)));
    b.append(ol);const a=h('div','acts'),c=h('button','primary','확인');c.onclick=closeModal;a.append(c);b.append(a);});
}
async function joinProject(rec){
  try{if(!(rec.members||[]).includes(store.uid))await sharedDoc(rec.id).update({members:[...(rec.members||[]),store.uid]});}
  catch(e){toast('참여하지 못했습니다. 작품 주인에게 편집 권한을 요청하세요.');return;}
  rec=Object.assign({},rec,{members:[...(rec.members||[]),store.uid]});openProject(rec,false);
}
async function deleteProjectNow(rec){   // 묻지 않고 지운다(확인은 부르는 쪽에서)
  if(store.mode==='fb'){const d=(await fb.db.ref('projects/'+rec.id).get()).val();const up={};
    if(d&&d.owner===fb.user.uid){up['projects/'+rec.id]=null;for(const u of memList(d.members))up[`userProjects/${u}/${rec.id}`]=null;}
    else{up[`projects/${rec.id}/members/${fb.user.uid}`]=null;up[`userProjects/${fb.user.uid}/${rec.id}`]=null;}
    await fb.db.ref().update(up);return;}
  if(rec.collab)await sharedDoc(rec.id).delete();else if(store.mode==='cloud')await myDoc(rec.id).delete();
  else{const all=lsGet('cutroom.projects',{});delete all[rec.id];lsSet('cutroom.projects',all);projects.mine=Object.values(all);}
}
async function deleteProject(rec){
  modal(b=>{b.append(h('h3',null,`'${rec.name}' 삭제`));
    b.append(h('p','hint',rec.collab?'공동 작업 작품을 지우면 모든 참여자에게서 사라집니다. 원본 영상 파일은 그대로 남습니다.':'작품이 지워집니다. 원본 영상 파일은 그대로 남습니다.'));
    const a=h('div','acts'),c=h('button',null,'취소'),g=h('button','primary','삭제');c.onclick=closeModal;
    g.onclick=async()=>{closeModal();try{await deleteProjectNow(rec);renderHome();toast('삭제했습니다.');}catch(e){toast('삭제하지 못했습니다.');}};
    a.append(c,g);b.append(a);});
}
/* 내 작품 여러 개 고르기 */
let homeSel=null;   // null: 고르기 꺼짐, Set: 고른 작품 id
let homeShown=[];
function homeSelMode(on){homeSel=on?(homeSel||new Set()):null;renderHome();}
function homeSelBar(n,total){const bar=$('selBar');bar.hidden=!homeSel;bar.style.display=homeSel?'flex':'none';$('bSel').hidden=!!homeSel;if(!homeSel)return;
  $('selCnt').textContent=`${n}개 선택`;$('selDel').disabled=!n;$('selAll').textContent=n&&n===total?'모두 해제':'모두 선택';}
function homeSelDelete(){
  const all=[...projects.mine,...projects.shared],recs=all.filter(r=>homeSel&&homeSel.has(r.id)),can=recs.filter(r=>projects.mine.includes(r)||r.owner===store.uid),skip=recs.length-can.length;
  if(!can.length){toast('지울 수 있는 작품이 없습니다. 다른 사람이 만든 공동 작업은 메뉴의 "나가기"를 쓰세요.');return;}
  modal(b=>{b.append(h('h3',null,`작품 ${can.length}개 삭제`));
    const ul=h('p','hint',can.slice(0,8).map(r=>'· '+(r.name||'제목 없음')).join('\n')+(can.length>8?`\n… 외 ${can.length-8}개`:''));ul.style.whiteSpace='pre-line';b.append(ul);
    b.append(h('p','hint','지운 작품은 되돌릴 수 없습니다. 원본 영상 파일은 그대로 남습니다.'+(can.some(r=>r.collab)?' 공동 작업 작품은 모든 참여자에게서 사라집니다.':'')+(skip?` 다른 사람이 만든 작품 ${skip}개는 지우지 않습니다.`:'')));
    const a=h('div','acts'),c=h('button',null,'취소'),g=h('button','primary',`${can.length}개 삭제`);c.onclick=closeModal;
    g.onclick=async()=>{closeModal();let ok=0,bad=0;for(const r of can){try{await deleteProjectNow(r);ok++;}catch(e){bad++;}}
      homeSel=null;renderHome();toast(`작품 ${ok}개를 삭제했습니다.`+(bad?` ${bad}개는 지우지 못했습니다.`:''));};
    a.append(c,g);b.append(a);});
}
async function leaveProject(rec){
  if(store.mode==='fb'){const up={};up[`projects/${rec.id}/members/${fb.user.uid}`]=null;up[`userProjects/${fb.user.uid}/${rec.id}`]=null;try{await fb.db.ref().update(up);toast('공동 작업에서 나왔습니다.');}catch(e){toast('나가지 못했습니다.');}return;}
  try{await sharedDoc(rec.id).update({members:(rec.members||[]).filter(x=>x!==store.uid)});toast('공동 작업에서 나왔습니다.');}catch(e){toast('나가지 못했습니다.');}
}
function renameProject(rec){
  modal(b=>{b.append(h('h3',null,'이름 바꾸기'));const i=h('input');i.type='text';i.value=rec.name;i.style.width='100%';b.append(i);
    const a=h('div','acts'),c=h('button',null,'취소'),g=h('button','primary','확인');c.onclick=closeModal;
    const ok=async()=>{const n=i.value.trim();if(!n)return;closeModal();
      try{if(store.mode==='fb'){const d=(await fb.db.ref('projects/'+rec.id).get()).val();const up={};up[`projects/${rec.id}/name`]=n;for(const u of memList(d&&d.members))up[`userProjects/${u}/${rec.id}/name`]=n;await fb.db.ref().update(up);}
        else if(rec.collab)await sharedDoc(rec.id).update({name:n});else if(store.mode==='cloud')await myDoc(rec.id).update({name:n});
        else{const all=lsGet('cutroom.projects',{});if(all[rec.id])all[rec.id].name=n;lsSet('cutroom.projects',all);projects.mine=Object.values(all);renderHome();}}
      catch(e){toast('이름을 바꾸지 못했습니다.');}};
    g.onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok();};a.append(c,g);b.append(a);setTimeout(()=>{i.focus();i.select();},0);});
}
async function dupProject(rec){
  if(store.mode==='fb'){try{const d=(await fb.db.ref('projects/'+rec.id).get()).val(),x=JSON.parse(d.data||'{}');const n=newRecord(rec.name+' 사본',d.w,d.h,{P:x.P,media:x.media,thumb:d.thumb});await fbWrite(n,true);toast('사본을 만들었습니다.');}catch(e){toast('사본을 만들지 못했습니다.');}return;}
  const n=newRecord(rec.name+' 사본',rec.w||1920,rec.h||1080,{P:clone(rec.P),media:clone(rec.media||[]),thumb:rec.thumb});
  try{if(store.mode==='cloud')await myDoc(n.id).set(n);else{const all=lsGet('cutroom.projects',{});all[n.id]=n;lsSet('cutroom.projects',all);projects.mine=Object.values(all);renderHome();}toast('사본을 만들었습니다.');}
  catch(e){toast('사본을 만들지 못했습니다.');}
}
function exportProjectFile(rec){
  const data=JSON.stringify({cutroom:1,name:rec.name,w:rec.w,h:rec.h,P:rec.P,media:(rec.media||[]).map(m=>Object.assign({},m,{asset:null}))});
  saveBlob(new Blob([data],{type:'application/json'}),(rec.name||'작품')+'.cutroom.json');
}
$('openFile').onclick=()=>$('projFile').click();
$('projFile').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const d=JSON.parse(await f.text());if(!d.P||!Array.isArray(d.P.clips))throw 0;
    const rec=newRecord(d.name||f.name.replace(/\..*$/,''),d.w||d.P.w||1920,d.h||d.P.h||1080,{P:d.P,media:d.media||[]});await openProject(rec,true);}
  catch(err){toast('Velo 프로젝트 파일(.cutroom.json)이 아닙니다.');}
};

/* ================= 홈 화면 ================= */
let homeQ='',homeList=false;
const ICONS={
  import:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4-2.5z"/></svg>',
  shorts:'<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 9.5v5l3.5-2.5z"/></svg>',
  kara:'<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
  text:'<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
  demo:'<svg viewBox="0 0 24 24"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/></svg>',
  more:'<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></svg>'};
const QUICK=[
  ['import','영상 가져와 시작',()=>createProject({importNow:true})],
  ['shorts','쇼츠 만들기 9:16',()=>createProject({size:'1080x1920',name:'쇼츠 '+(projects.mine.length+1),template:TPL('굵은 쇼츠 자막')})],
  ['kara','노래방 자막',()=>createProject({name:'노래방 자막',template:TPL('노래방 가사')})],
  ['text','자막 템플릿 둘러보기',async()=>{await createProject({});topTab='gfx';gfxTab='tpl';renderPanels();}],
  ['demo','예시로 둘러보기',()=>createProject({demo:true})],
  ['more','단축키 설정',()=>showKeys()]];
function renderQuick(){const q=$('quick');q.textContent='';for(const[ic,n,fn]of QUICK){const b=h('button');b.innerHTML=ICONS[ic];b.append(h('span',null,n));b.onclick=fn;q.append(b);}}

const SIDE=[
  ['노래방 · 쇼츠 자막','글자가 차오르는 노래방 자막과 쇼츠 강조 자막, 자막바를 템플릿으로 바로 넣으세요.','템플릿 열기',()=>QUICK[3][2]()],
  ['함께 편집하기',IS_APP?'작품을 열고 "서버 열기"를 누르면 6자리 코드가 나옵니다. 다른 사람은 앱의 "서버 참여"에 코드를 넣으면 같은 타임라인을 함께 편집합니다.':'작품에서 공동 작업을 켜면 로그인한 사람끼리 같은 타임라인을 실시간으로 편집합니다.',IS_APP?'서버 참여':'방법 보기',()=>IS_APP?p2pDialog():showCollabHelp()],
  ['PC 앱으로 쓰기','Windows용 Velo 앱을 받아 브라우저 없이 쓸 수 있습니다. 작품은 그 컴퓨터에 저장됩니다.','Windows 앱 받기',()=>downloadApp()]];
let sideI=0,sideT=performance.now();
function renderSide(){
  const ds=$('sideDots');ds.textContent='';SIDE.forEach((_,i)=>{const b=h('button',i===sideI?'on':'');b.setAttribute('aria-label',`${i+1}번째 소식`);b.onclick=()=>{sideI=i;sideT=performance.now();renderSide();};ds.append(b);});
  const s=SIDE[sideI],tx=$('sideTxt');tx.textContent='';tx.append(h('h3',null,s[0]),h('p',null,s[1]));
  if(!(IS_APP&&sideI===2)){const b=h('button','primary',s[2]);b.onclick=s[3];tx.append(b);}
}
function drawSide(now){
  if($('home').hidden)return;
  if(now-sideT>6000){sideI=(sideI+1)%SIDE.length;sideT=now;renderSide();}
  const c=$('sideArt'),g=c.getContext('2d'),w=c.width,hh=c.height,tt=now/1000;
  g.fillStyle='#000';g.fillRect(0,0,w,hh);
  for(let i=0;i<5;i++){g.globalAlpha=.25;g.fillStyle=['#25f0d8','#4f7dff','#2fd5c5','#8c76d6','#22d0e6'][i];g.beginPath();
    g.arc(w/2+Math.sin(tt*.6+i*1.3)*90,hh/2+Math.cos(tt*.5+i)*35,26+i*6,0,7);g.fill();}
  g.globalAlpha=1;g.font='700 30px "Black Han Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';
  const txt=['노래방 자막','공동 작업','PC 앱'][sideI],tw=g.measureText(txt).width,p=clamp(((tt*1000-sideT/1)%6000)/2500,0,1);
  g.lineWidth=8;g.strokeStyle='#000';g.lineJoin='round';g.strokeText(txt,w/2,hh/2);g.fillStyle='#fff';g.fillText(txt,w/2,hh/2);
  if(sideI===0){g.save();g.beginPath();g.rect(w/2-tw/2,0,tw*p,hh);g.clip();g.fillStyle='#ffe14a';g.fillText(txt,w/2,hh/2);g.restore();}
}
function fmtDate(ts){if(!ts)return'';const d=new Date(ts),n=new Date();return d.toDateString()===n.toDateString()?'오늘 '+d.toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('ko-KR');}
async function renderHome(){
  if(cur)return;
  const who=$('who');who.textContent='';
  if(store.mode==='fb'&&fb.profile){const d=h('span');d.style.cssText=`width:22px;height:22px;border-radius:50%;background:${fb.profile.color}`;who.append(d,h('span',null,`${fb.profile.name} (@${fb.profile.id}) · 작품이 계정에 저장됩니다`));}
  else if(store.mode==='cloud'&&store.me){const i=h('img');i.src=store.me.avatarUrl;i.alt='';who.append(i,h('span',null,(store.me.name||'로그인됨')+' · 작품이 계정에 저장됩니다'));}
  else if(IS_APP&&prof()){const d=h('span');d.style.cssText=`width:22px;height:22px;border-radius:50%;background:${prof().color}`;who.append(d,h('span',null,prof().name+' · 작품이 이 컴퓨터에 저장됩니다'));}
  else who.append(h('span',null,IS_APP?'PC 앱 · 작품이 이 컴퓨터에 저장됩니다':'로그인하지 않음 · 작품이 이 브라우저에만 저장됩니다'));
  paintLoginBtn();
  $('bJoin').hidden=!CAN_P2P;
  if(IS_APP){const u=h('button','mini','v'+(window.NL_APPVERSION||VELO_VERSION)+' · 업데이트 확인');u.onclick=()=>checkUpdate(true);who.append(u);}
  {const pn=h('button','mini','📋 패치 노트');pn.onclick=()=>showPatchNotes();who.append(pn);}
  const grid=$('projGrid');grid.className=homeList?'list':'';grid.textContent='';
  const q=homeQ.trim().toLowerCase();
  const mine=projects.mine.map(r=>({r,kind:'mine'}));
  const shared=projects.shared.map(r=>({r,kind:store.mode==='fb'?'collab':(r.members||[]).includes(store.uid)?'collab':'join'}));
  let all=[...mine,...shared].filter(x=>!q||String(x.r.name).toLowerCase().includes(q)).sort((a,b)=>(b.r.updatedAt||0)-(a.r.updatedAt||0));
  if(homeSel){const ok=new Set(all.map(x=>x.r.id));for(const id of [...homeSel])if(!ok.has(id))homeSel.delete(id);}
  homeSelBar(homeSel?homeSel.size:0,all.length);homeShown=all.map(x=>x.r.id);
  if(!all.length){
    const e=h('div','empty');e.innerHTML='<svg viewBox="0 0 120 100" fill="#3a404d"><rect x="18" y="38" width="84" height="52" rx="8"/><path d="M30 38l10-14h40l10 14z" fill="#4a5160"/><rect x="44" y="44" width="32" height="10" rx="4" fill="#23262e"/><path d="M60 4v14M38 10l6 10M82 10l-6 10" stroke="#4a5160" stroke-width="6" stroke-linecap="round"/></svg>';
    e.append(h('div',null,q?'검색한 작품이 없습니다':'아직 작품이 없습니다. 위의 "프로젝트 생성"으로 시작해 보세요.'));grid.append(e);return;
  }
  const ids=[...new Set(all.flatMap(x=>x.r.members||[]))];
  const ps=store.user&&ids.length?await store.user.profiles(ids):{};
  for(const{r,kind}of all){
    const c=h('div','pcard');c.tabIndex=0;c.setAttribute('role','button');
    const th=h('div','pth',r.thumb?'':(r.w>r.h?'16:9':r.w<r.h?'9:16':'1:1'));if(r.thumb)th.style.backgroundImage=`url(${r.thumb})`;
    const inf=h('div','pinfo');inf.append(h('div','pname',r.name||'제목 없음'));
    const meta=h('div','pmeta');meta.append(h('span',null,fmtDate(r.updatedAt)));
    if(kind!=='mine'){meta.append(h('span','tag'+(kind==='join'?' join':''),kind==='join'?'참여하기':'공동 작업'));
      const av=h('span','avs');for(const id of (r.members||[]).slice(0,5)){const p=ps[id];if(!p)continue;const i=h('img');i.src=p.avatarUrl;i.alt=p.name||'';i.title=p.name||'참여자';av.append(i);}meta.append(av);}
    inf.append(meta);
    const more=h('button','more','⋯');more.title='작품 메뉴';more.setAttribute('aria-label',(r.name||'작품')+' 메뉴');
    more.onclick=e=>{e.stopPropagation();openMenu(e,r,kind);};
    c.append(th,inf,more);
    const go=()=>store.mode==='fb'?fbOpen(r):kind==='join'?joinProject(r):openProject(r,false);
    const tog=()=>{if(!homeSel)homeSel=new Set();if(homeSel.has(r.id))homeSel.delete(r.id);else homeSel.add(r.id);renderHome();};
    if(homeSel){const on=homeSel.has(r.id),pk=h('span','pick',on?'✓':'');c.classList.toggle('picked',on);c.setAttribute('aria-pressed',on);c.prepend(pk);more.hidden=true;}
    c.onclick=e=>{if(homeSel||e.ctrlKey||e.metaKey){e.preventDefault();tog();}else go();};c.onkeydown=e=>{if(e.key==='Enter'||(homeSel&&e.key===' ')){e.preventDefault();homeSel?tog():go();}};
    grid.append(c);
  }
}
function openMenu(e,r,kind){
  const m=$('menu');m.textContent='';
  const it=(n,fn,cls)=>{const b=h('button',cls||'',n);b.onclick=()=>{m.style.display='none';fn();};m.append(b);};
  it(kind==='join'?'참여해서 열기':'열기',()=>store.mode==='fb'?fbOpen(r):kind==='join'?joinProject(r):openProject(r,false));
  if(store.mode==='fb')it('👥 아이디로 초대해 공동 작업',()=>startCollab(r));
  else if(kind==='mine'&&!CAN_P2P)it('👥 공동 작업 시작',()=>startCollab(r));
  if(kind==='mine'&&CAN_P2P)it('🖧 서버 열어 공동 작업 (코드)',async()=>{store.mode==='fb'?await fbOpen(r):await openProject(r,false);p2pHost();});
  if(kind!=='mine')it('공동 작업 안내',showCollabHelp);
  if(kind!=='join')it('이름 바꾸기',()=>renameProject(r));
  it('사본 만들기',()=>dupProject(r));
  it('프로젝트 파일로 저장',()=>exportProjectFile(r));
  if((kind==='collab'||(store.mode==='fb'&&r.collab))&&r.owner!==store.uid)it('공동 작업에서 나가기',()=>leaveProject(r));
  if(kind==='mine'||r.owner===store.uid)it('삭제',()=>deleteProject(r),'danger');
  m.style.display='block';const R=m.getBoundingClientRect();
  m.style.left=Math.min(e.clientX,innerWidth-R.width-8)+'px';m.style.top=Math.min(e.clientY,innerHeight-R.height-8)+'px';
}
addEventListener('pointerdown',e=>{if(!$('menu').contains(e.target))$('menu').style.display='none';});
$('create').onclick=()=>createProject({});
$('bSearch').onclick=()=>{const q=$('q');q.hidden=!q.hidden;if(!q.hidden)q.focus();};
$('q').oninput=e=>{homeQ=e.target.value;renderHome();};
$('bRefresh').onclick=()=>{listen();toast('목록을 새로 불러왔습니다.');};
$('bView').onclick=()=>{homeList=!homeList;renderHome();};
$('bSel').onclick=()=>homeSelMode(true);$('selOff').onclick=()=>homeSelMode(false);
$('selAll').onclick=()=>{if(!homeSel)return;if(homeSel.size===homeShown.length)homeSel.clear();else homeSel=new Set(homeShown);renderHome();};
$('selDel').onclick=homeSelDelete;

/* ================= 앱: 로그인 · 서버 열기(P2P 공동 작업) ================= */
const prof=()=>fb.profile||lsGet('cutroom.profile',null);
function appLogin(after){accountDialog('login',after);}
let net={peer:null,role:null,conns:[],host:null,code:null,people:{},asked:new Set()};
const peerOK=()=>typeof window.Peer==='function';
function p2pReset(){clearCursors();p2pRx.clear();p2pWait.clear();try{net.peer&&net.peer.destroy();}catch(e){}net={peer:null,role:null,conns:[],host:null,code:null,people:{},asked:new Set()};p2pRxUi(true);chatPaint();if(cur)renderCollabBar();}
function p2pSend(msg,except){
  try{if(net.role==='host')net.conns.forEach(c=>{if(c!==except&&c.open)c.send(msg);});
  else if(net.role==='guest'&&net.host&&net.host.open)net.host.send(msg);}catch(e){}
}
function p2pPeople(){p2pSend({type:'people',people:net.people});renderCollabBar();}
async function p2pSendFile(s,to){   // 옛 버전 앱과 함께 쓸 때만: 한 번에 통째로 보낸다
  if(!s||!s.file)return;if(s.file.size>300*1048576){toast(`${s.name}: 상대방 앱이 옛 버전이라 300MB가 넘는 영상은 보낼 수 없습니다. 상대방 앱을 껐다 켜 달라고 해 주세요.`);return;}
  const msg={type:'file',id:s.id,meta:Object.assign({},mediaMeta().find(m=>m.id===s.id)),mime:s.file.type,buf:await s.file.arrayBuffer()};
  try{if(to)to.send(msg);else p2pSend(msg);}catch(e){}
}
function p2pNeedMedia(){for(const s of Object.values(S)){if(s.offline&&!net.asked.has(s.id)){net.asked.add(s.id);p2pSend({type:'need',id:s.id,v:2});}}}
function p2pHost(){
  if(!cur){toast('먼저 작품을 열어 주세요.');return;}
  if(!fb.profile&&!prof()){fb.on?fbAuthDialog('login'):appLogin(p2pHost);return;}
  if(!peerOK()){toast('공동 작업 모듈을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 앱을 다시 켜 주세요.');return;}
  if(net.role){p2pDialog();return;}
  const code=String(Math.floor(100000+Math.random()*900000)),peer=new Peer('cutroom-kr-'+code,window.PEER_OPTS);
  toast('서버를 여는 중…');
  peer.on('open',()=>{net.peer=peer;net.role='host';net.code=code;net.people={me:prof()};chatInit();renderCollabBar();p2pDialog();});
  peer.on('connection',conn=>{
    conn.on('data',d=>p2pOnData(conn,d));
    conn.on('close',()=>{const p=net.people[conn.peer];net.conns=net.conns.filter(c=>c!==conn);p2pLost(conn);delete net.people[conn.peer];p2pPeople();if(p)toast(p.name+'님이 나갔습니다.');});
  });
  peer.on('error',e=>{if(e.type==='unavailable-id'){peer.destroy();p2pHost();return;}if(net.role!=='host')peer.destroy();toast('서버 오류: '+(e.type==='network'||e.type==='server-error'?'인터넷 연결을 확인해 주세요.':e.type));});
}
function p2pJoin(code){
  code=String(code||'').replace(/\D/g,'');
  if(code.length!==6){toast('6자리 숫자 코드를 입력하세요.');return;}
  if(!fb.profile&&!prof()){fb.on?fbAuthDialog('login'):appLogin(()=>p2pJoin(code));return;}
  if(!peerOK()){toast('공동 작업 모듈을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 앱을 다시 켜 주세요.');return;}
  if(net.role)p2pReset();
  toast('서버에 연결하는 중…');
  const peer=new Peer(window.PEER_OPTS);
  peer.on('open',()=>{
    const conn=peer.connect('cutroom-kr-'+code,{reliable:true});
    const tm=setTimeout(()=>{if(net.role!=='guest'){toast('서버에 연결하지 못했습니다. 코드와, 서버를 연 사람의 앱이 켜져 있는지 확인하세요.');try{peer.destroy();}catch(e){}}},15000);
    conn.on('open',()=>{clearTimeout(tm);net.peer=peer;net.role='guest';net.host=conn;net.code=code;conn.send({type:'join',prof:prof()});});
    conn.on('data',d=>p2pOnData(conn,d));
    conn.on('close',()=>{if(net.role==='guest'){toast('서버 연결이 끊겼습니다. 작품과 다 받은 영상은 이 컴퓨터에 남아 있습니다.');p2pReset();}});
  });
  peer.on('error',e=>{toast(e.type==='peer-unavailable'?'그 코드로 열린 서버가 없습니다.':'연결 오류: '+e.type);try{peer.destroy();}catch(x){}});
}
async function p2pOnData(conn,d){
  if(!d||!d.type)return;
  if(d.type==='join'&&net.role==='host'){
    net.conns.push(conn);net.people[conn.peer]=d.prof;
    await saveNow(true);conn.send({type:'hello',rec:recordOf(),people:net.people,chat:chatLog});p2pPeople();toast((d.prof&&d.prof.name||'누군가')+'님이 들어왔습니다.');
  }else if(d.type==='hello'&&net.role==='guest'){
    const keep=net;net.people=d.people;
    await openProject(Object.assign({},d.rec,{collab:false}),true);net=keep;
    chatInit(d.chat);renderCollabBar();p2pNeedMedia();toast(Object.values(S).some(s=>s.offline)?'공동 작업에 참여했습니다. 영상 파일을 받는 중…':'공동 작업에 참여했습니다.');closeModal();
  }else if(d.type==='state'){
    if(net.role==='host')p2pSend(d,conn);
    if(d.sess===SESSION||!cur)return;
    if(busy||exporting){pendingRemote=d;return;}
    await applyRemote(d);
  }else if(d.type==='people'){net.people=d.people;renderCollabBar();}
  else if(d.type==='cur'){if(net.role==='host')p2pSend(d,conn);if(d.sess!==SESSION)gotCursor(d.sess,d.c);}
  else if(d.type==='need'){const s=S[d.id];
    if(s&&s.file){if(d.v>=2)p2pServe(conn,d.id);else p2pSendFile(s,conn);}
    else if(net.role==='host'&&d.v>=2){const l=p2pWait.get(d.id)||[];if(!l.includes(conn))l.push(conn);p2pWait.set(d.id,l);p2pSend({type:'need',id:d.id,v:2},conn);}}   // 서버를 연 사람에게 없으면 다른 참여자에게서 구해 준다
  else if(d.type==='chat'){if(net.role==='host')p2pSend(d,conn);chatAdd(d.m);}
  else if(p2pFileMsg(conn,d)){}
  else if(d.type==='file'){
    if(net.role==='host')p2pSend(d,conn);
    let s=S[d.id];if(!s&&d.meta){s=S[d.id]=Object.assign({},d.meta);}if(!s||(s.file&&!s.offline))return;
    await p2pGot(d.id,new Blob([d.buf],{type:d.mime||''}),d.meta);
  }
}
function p2pDialog(){
  if(!fb.profile&&!prof()){fb.on?fbAuthDialog('login'):appLogin(p2pDialog);return;}
  modal(b=>{
    if(net.role==='host'){
      b.append(h('h3',null,'🖧 서버가 열렸습니다'),h('p','hint','함께할 사람에게 이 코드를 알려 주세요. 그 사람은 Velo 앱 첫 화면의 "서버 참여"에 코드를 넣으면 됩니다.'),h('div','code',net.code));
      const ppl=h('div','chips');for(const p of Object.values(net.people)){if(!p)continue;const s2=h('span','pchip',p.name);s2.style.borderColor=s2.style.color=p.color;ppl.append(s2);}b.append(ppl);
      b.append(h('p','hint','이 앱이 켜져 있고 이 작품이 열려 있는 동안만 서버가 유지됩니다. 영상 파일은 크기와 상관없이 참여자에게 직접 전송되고, 받은 영상은 서버를 닫아도 그 사람 컴퓨터에 남습니다. 위쪽 💬 채팅으로 대화할 수 있습니다.'));
      const a=h('div','acts'),x=h('button','danger','서버 닫기'),cp=h('button',null,'코드 복사'),ok=h('button','primary','확인');
      x.onclick=()=>{p2pReset();closeModal();toast('서버를 닫았습니다.');};cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(net.code).then(()=>toast('코드를 복사했습니다.'),()=>{});};ok.onclick=closeModal;
      a.append(x,cp,ok);b.append(a);return;
    }
    if(net.role==='guest'){
      b.append(h('h3',null,'🖧 공동 작업 참여 중'),h('div','code',net.code));
      const a=h('div','acts'),x=h('button','danger','나가기'),ok=h('button','primary','확인');x.onclick=()=>{p2pReset();closeModal();toast('공동 작업에서 나왔습니다.');};ok.onclick=closeModal;a.append(x,ok);b.append(a);return;
    }
    b.append(h('h3',null,'공동 작업'));
    if(cur){const o=h('button','primary','🖧 이 작품으로 서버 열기');o.style.width='100%';o.onclick=()=>{closeModal();p2pHost();};
      b.append(h('p','hint','서버를 열면 6자리 코드가 나옵니다. 같은 코드를 넣은 사람과 이 작품을 실시간으로 함께 편집합니다.'),o,h('div','sec'));}
    const i=h('input');i.type='text';i.inputMode='numeric';i.maxLength=7;i.placeholder='123456';
    b.append(h('p','hint','다른 사람이 연 서버에 참여하기'),row('참여 코드',i));
    const a=h('div','acts'),c=h('button',null,'취소'),g=h('button',cur?'':'primary','참여');c.onclick=closeModal;g.onclick=()=>p2pJoin(i.value);
    i.onkeydown=e=>{if(e.key==='Enter')p2pJoin(i.value);};a.append(c,g);b.append(a);
  });
}


/* ================= 영상 저장고 =================
   가져온 영상·소리·사진을 작품과 따로 보관한다. 작품이나 보관함에서 지워도, 컴퓨터에서 원본을 지워도 여기에는 복사본이 남는다.
   st: 'idb'(브라우저 저장소에 파일이 있음) · 'opfs'(저장고 폴더에 복사본이 있음) · 'link'(원본 위치만 기억: 아직 복사본 없음) */
const VAULT_AUTO=2*1024*1048576;let vault=null,vaultHide=new Set(),vaultQ='',vaultJob=Promise.resolve(),vaultLoading=null;
const vaultLoad=()=>vault?Promise.resolve(vault):vaultLoading||(vaultLoading=(async()=>{let d=null;try{d=await idbDo('readonly',st=>st.get('vault:index'));}catch(e){}vaultHide=new Set(d&&d.hide||[]);return vault=d&&d.list||[];})());
const vaultSave=()=>idbDo('readwrite',st=>st.put({list:vault,hide:[...vaultHide]},'vault:index')).catch(()=>{});
const vaultDir=async()=>(await navigator.storage.getDirectory()).getDirectoryHandle('velo-vault',{create:true});
const vaultFn=e=>e.id.replace(/[^\w-]/g,'_')+'.'+((/\.([a-z0-9]+)$/i.exec(e.fname||'')||[0,'bin'])[1]);
async function vaultFile(e,ask){
  try{if(e.st==='opfs')return await(await(await vaultDir()).getFileHandle(vaultFn(e))).getFile();}catch(x){}
  try{const c=await idbDo('readonly',st=>st.get('vault:'+e.id));if(c)return c;}catch(x){}
  let v=null;try{v=await idbDo('readonly',st=>st.get(e.id));}catch(x){}
  if(v&&!IS_HANDLE(v))return v;
  if(v){try{let q=await v.queryPermission({mode:'read'});if(q!=='granted'&&ask)q=await v.requestPermission({mode:'read'});if(q==='granted')return await v.getFile();}catch(x){}}
  const s=S[e.id];return s&&s.file||null;
}
async function vaultCopy(e,onp,force){
  const f=await vaultFile(e,true);if(!f)throw new Error('원본 파일을 찾을 수 없습니다');
  try{const q=await navigator.storage.estimate();if(q.quota-q.usage<f.size*1.05+200*1048576)throw new Error('space');}catch(x){if(x.message==='space')throw new Error('저장 공간이 부족합니다');}
  if(navigator.storage&&navigator.storage.getDirectory){
    const dir=await vaultDir(),h2=await dir.getFileHandle(vaultFn(e),{create:true}),w=await h2.createWritable();
    try{for(let o=0;o<f.size;o+=8*1048576){while(!force&&(playing||exporting))await new Promise(r=>setTimeout(r,500));   // 재생·내보내기 중에는 디스크를 양보한다
        await w.write(await f.slice(o,o+8*1048576).arrayBuffer());if(onp)onp(Math.min(1,(o+8*1048576)/f.size));}
      await w.close();}catch(x){try{await w.abort();}catch(y){}try{await dir.removeEntry(vaultFn(e));}catch(y){}throw x;}
    if((await h2.getFile()).size!==f.size)throw new Error('복사가 끝까지 되지 않았습니다');
    e.st='opfs';}
  else{await idbDo('readwrite',st=>st.put(f,'vault:'+e.id));e.st='idb';}
  await vaultSave();
}
async function vaultAdd(s){   // 가져온 파일을 저장고에 올린다
  try{
    await vaultLoad();if(!s||!s.file||!['video','audio','image'].includes(s.type))return;
    const old=vault.find(x=>x.id===s.id||(x.fname===s.fname&&x.size===s.file.size&&x.st!=='link'));if(old)return;
    let v=null;try{v=await idbDo('readonly',st=>st.get(s.id));}catch(e){}
    const e={id:s.id,name:s.name,fname:s.fname||s.name,type:s.type,duration:s.duration,w:s.w,h:s.h,thumb:s.thumb||null,size:s.file.size,at:Date.now(),st:v&&!IS_HANDLE(v)?'idb':'link'};
    vaultHide.delete(e.id);vault.unshift(e);await vaultSave();
    if(!vaultAdd.p){vaultAdd.p=1;try{navigator.storage.persist&&navigator.storage.persist();}catch(x){}}
    if(e.st==='link'&&e.size<=VAULT_AUTO)vaultJob=vaultJob.then(()=>vault.includes(e)?vaultCopy(e):0).catch(x=>{toast(`'${e.name}'을(를) 저장고에 복사하지 못했습니다: ${x.message}`);});
  }catch(e){console.warn(e);}
}
async function vaultBackup(s){   // 원본을 못 찾을 때 저장고 복사본으로 되살린다
  await vaultLoad();const e=vault.find(x=>x.id===s.id&&x.st!=='link')||vault.find(x=>x.fname===s.fname&&x.st!=='link'&&Math.abs((x.duration||0)-(s.duration||0))<.05);
  return e?vaultFile(e,false):null;
}
async function vaultScan(){   // 저장고가 생기기 전에 가져온 파일도 찾아 올린다
  await vaultLoad();let keys=[];try{keys=await idbDo('readonly',st=>st.getAllKeys());}catch(e){}
  const meta={};for(const r of [...projects.mine,...projects.shared])for(const m of r.media||[])meta[m.id]=m;let n=0;
  for(const k of keys){if(typeof k!=='string'||k.includes(':')||vaultHide.has(k)||vault.some(x=>x.id===k))continue;
    let v=null;try{v=await idbDo('readonly',st=>st.get(k));}catch(e){}if(!v)continue;
    const m=meta[k],hd=IS_HANDLE(v),fname=m&&m.fname||v.name||'';if(!fname||/ · (음성 \d|기본 \()/.test(fname))continue;
    const type=m?m.type:/^video/.test(v.type)?'video':/^audio/.test(v.type)?'audio':/^image/.test(v.type)?'image':typeOf({name:fname,type:v.type||''});if(!['video','audio','image'].includes(type))continue;
    vault.push({id:k,name:m&&m.name||fname.replace(/\.[^.]+$/,''),fname,type,duration:m&&m.duration||0,w:m&&m.w,h:m&&m.h,thumb:m&&m.thumb||null,size:hd?0:v.size,at:v.lastModified||0,st:hd?'link':'idb'});n++;}
  if(n)await vaultSave();
}
async function vaultInsert(e){
  const f=await vaultFile(e,true);if(!f){toast('파일을 찾을 수 없습니다. 원본이 지워졌고 복사본도 없습니다.');return;}
  const s=S[e.id];
  if(s){const b=BIN();if(b.del.includes(e.id)){pushHistory();b.del=b.del.filter(x=>x!==e.id);}if(s.offline||!s.file)attach(s,f);}
  else{const file=f instanceof File&&f.name===e.fname?f:new File([f],e.fname,{type:f.type});
    if(!e.duration||!e.thumb&&e.type==='video'){const p=await probe(file);if(p){URL.revokeObjectURL(p.url);Object.assign(e,{duration:p.duration,w:p.w,h:p.h,thumb:p.thumb||null,size:f.size});vaultSave();}}
    const n=S[e.id]={id:e.id,name:e.name,fname:e.fname,type:e.type,duration:e.duration||(e.type==='image'?3600:1),w:e.w,h:e.h,thumb:e.thumb};attach(n,file);if(cur.collab)shareMedia(n);}
  botTab='proj';if(!P.clips.some(c=>c.src===e.id)&&!P.clips.length)appendSource(e.id);
  refresh(true);if(net.role)p2pSend({type:'have',id:e.id});toast(`'${e.name}'을(를) 이 작품에 넣었습니다.`);
}
async function vaultRemove(list){
  for(const e of list){
    try{await(await vaultDir()).removeEntry(vaultFn(e));}catch(x){}
    try{await idbDo('readwrite',st=>st.delete('vault:'+e.id));}catch(x){}
    const used=(cur&&S[e.id])||[...projects.mine,...projects.shared].some(r=>(r.media||[]).some(m=>m.id===e.id));
    if(!used){try{await idbDo('readwrite',st=>st.delete(e.id));}catch(x){}}
    vaultHide.add(e.id);vault=vault.filter(x=>x!==e);}
  await vaultSave();
}
const fmtSize=n=>!n?'':n>=1073741824?(n/1073741824).toFixed(1)+'GB':n>=1048576?(n/1048576).toFixed(n<1e8?1:0)+'MB':Math.max(1,Math.round(n/1024))+'KB';
async function vaultDialog(){
  setPlaying(false);await vaultScan();
  let url=null;const drop=()=>{if(url){URL.revokeObjectURL(url);url=null;}};let sel=new Set();
  modal(b=>{
    b.style.width='min(1000px,100%)';b.append(h('h3',null,'🎞 영상 저장고'),h('p','hint','가져온 영상·소리·사진이 모이는 곳입니다. 작품이나 보관함에서 지워도, 컴퓨터에서 원본을 지워도 "보관됨"인 파일은 여기에 남습니다. 2GB가 넘는 파일은 자동으로 복사하지 않으니 "복사해 두기"를 눌러 주세요.'));
    const top=h('div','chips'),q=h('input');q.type='text';q.placeholder='이름으로 찾기';q.value=vaultQ;q.setAttribute('aria-label','저장고에서 찾기');q.style.flex='1';
    const info=h('span','val num'),del=h('button','danger','고른 것 지우기');info.style.minWidth='auto';top.style.alignItems='center';top.append(q,info,del);b.append(top);
    const pv=h('div');b.append(pv);const g=h('div','vgrid');b.append(g);
    const head=()=>{const own=vault.filter(e=>e.st!=='link');info.textContent=`${vault.length}개 · 보관 ${fmtSize(own.reduce((a,e)=>a+(e.size||0),0))||'0MB'}`;del.hidden=!sel.size;del.textContent=`고른 ${sel.size}개 지우기`;};
    const askDel=list=>{drop();modal(b2=>{b2.append(h('h3',null,`저장고에서 ${list.length}개 지우기`),h('p','hint','저장고의 복사본이 지워지며 되돌릴 수 없습니다. 지금 이 파일을 쓰는 작품은 그대로 두지만, 원본까지 지워졌다면 그 작품에서도 영상이 보이지 않게 될 수 있습니다.'));
      const a=h('div','acts'),c=h('button',null,'취소'),k=h('button','primary','지우기');c.onclick=vaultDialog;k.onclick=async()=>{k.disabled=true;await vaultRemove(list);toast(`${list.length}개를 저장고에서 지웠습니다.`);vaultDialog();};a.append(c,k);b2.append(a);});};
    del.onclick=()=>askDel(vault.filter(e=>sel.has(e.id)));
    const fill=()=>{g.textContent='';head();const k=vaultQ.trim().toLowerCase(),L=vault.filter(e=>!k||e.name.toLowerCase().includes(k));
      if(!L.length){g.append(h('p','hint',vault.length?'찾는 이름의 파일이 없습니다.':'아직 비어 있습니다. 작품에 영상을 가져오면 자동으로 여기에도 남습니다.'));return;}
      for(const e of L){
        const c=h('div','vitem'+(sel.has(e.id)?' on':'')),th=h('div','vth',e.type==='audio'?'♪':e.type==='image'?'사진':'▶');if(e.thumb)th.style.backgroundImage=`url(${e.thumb})`;
        const ck=h('input');ck.type='checkbox';ck.checked=sel.has(e.id);ck.setAttribute('aria-label',e.name+' 고르기');ck.onchange=()=>{ck.checked?sel.add(e.id):sel.delete(e.id);c.classList.toggle('on',ck.checked);head();};
        const nm=h('div','nm',e.name);nm.title=e.fname;
        const mt=h('div','meta num',[e.type==='image'?'':e.duration?tcf(e.duration):'',fmtSize(e.size)].filter(Boolean).join(' · ')),bd=h('span','vst'+(e.st==='link'?' no':''),e.st==='link'?'원본만 연결됨':'✓ 보관됨');
        const act=h('div','vact'),bt=(n,f,cl)=>{const x=h('button','mini'+(cl?' '+cl:''),n);x.onclick=()=>f(x);act.append(x);return x;};
        if(cur)bt('＋ 넣기',async()=>{drop();closeModal();await vaultInsert(e);},'primary');
        else bt('새 작품으로',async()=>{drop();closeModal();await createProject({name:e.name});await vaultInsert(e);fitZoom();},'primary');
        if(e.type!=='image')bt('▶',async()=>{const f=await vaultFile(e,true);if(!f){toast('파일을 찾을 수 없습니다.');return;}drop();pv.textContent='';url=URL.createObjectURL(f);const v=h(e.type==='audio'?'audio':'video');v.controls=true;v.autoplay=true;v.src=url;v.style.width='100%';pv.append(v);b.scrollTop=0;}).title='여기서 바로 보기';
        if(e.st==='link')bt('복사해 두기',async x=>{x.disabled=true;try{await vaultCopy(e,p=>{x.textContent='복사 중 '+Math.round(p*100)+'%';},true);toast(`'${e.name}'을(를) 저장고에 복사했습니다.`);}catch(er){toast('복사하지 못했습니다: '+er.message);}if(g.isConnected)fill();});
        bt('⤓',async()=>{const f=await vaultFile(e,true);if(!f){toast('파일을 찾을 수 없습니다.');return;}await saveBlob(f,e.fname);}).title='내 컴퓨터에 파일로 저장';
        bt('✕',()=>askDel([e]),'ghost').title='저장고에서 지우기';
        th.prepend(ck);c.append(th,nm,mt,bd,act);g.append(c);}
    };
    q.oninput=()=>{vaultQ=q.value;fill();};fill();
  });
}

/* ================= 공동 작업: 파일 전송 (크기 제한 없이 조각내어 보낸다) =================
   need(요청) → fstart · fpart… · fend. 서버를 연 사람에게 파일이 없으면 가진 사람에게서 받아 전달한다. 받은 파일은 이 컴퓨터에 저장되어 서버가 닫혀도 남는다. */
const p2pRx=new Map(),p2pWait=new Map();let p2pUiAt=0;
function p2pRxUi(force){const n=performance.now();if(!force&&n-p2pUiAt<400)return;p2pUiAt=n;const el=$('netInfo');if(!el)return;
  if(!p2pRx.size){el.textContent='';return;}let g=0,z=0;for(const r of p2pRx.values()){g+=r.got;z+=r.size;}el.textContent=`영상 받는 중 ${p2pRx.size}개 · ${Math.floor(g/Math.max(1,z)*100)}%`;}
async function p2pDrain(conn){
  const dc=conn.dataChannel;while(conn.open&&((dc&&dc.bufferedAmount>4*1048576)||conn.bufferSize>0))
    await new Promise(r=>{let to;const f=()=>{clearTimeout(to);if(dc)dc.removeEventListener('bufferedamountlow',f);r();};if(dc)dc.addEventListener('bufferedamountlow',f);to=setTimeout(f,60);});
}
function p2pServe(conn,id){conn._q=(conn._q||Promise.resolve()).then(()=>p2pStream(conn,id)).catch(e=>console.warn(e));}
async function p2pStream(conn,id){
  const s=S[id];if(!s||!conn.open)return;let f=s.file;
  try{if(f)await f.slice(0,16).arrayBuffer();}catch(e){f=null;}
  if(!f)f=await vaultBackup(s).catch(()=>null);if(!f)return;
  conn._stop=conn._stop||new Set();conn._stop.delete(id);
  conn.send({type:'fstart',id,meta:Object.assign({},mediaMeta().find(m=>m.id===id)),mime:f.type,size:f.size});
  const CH=256*1024;
  for(let o=0;o<f.size;o+=CH){if(!conn.open||conn._stop.has(id))return;conn.send({type:'fpart',id,off:o,buf:await f.slice(o,o+CH).arrayBuffer()});await p2pDrain(conn);}
  conn.send({type:'fend',id,size:f.size});
}
async function p2pGot(id,blob,meta){
  let s=S[id];if(!s&&meta)s=S[id]=Object.assign({},meta);if(!s||(s.file&&!s.offline))return;
  const file=new File([blob],s.fname||s.name||id,{type:blob.type});attach(s,file);
  let kept=true;try{await idbDo('readwrite',st=>st.put(file,id));}catch(e){kept=false;}
  if(kept)await vaultAdd(s);
  if(cur){renderPanels();renderTimeline();draw();}
  toast(kept?`'${s.name}' 영상을 받아 이 컴퓨터에 저장했습니다.`:`'${s.name}' 영상을 받았지만 저장 공간이 부족해 이번에만 쓸 수 있습니다.`);
  for(const c of p2pWait.get(id)||[])if(c.open)p2pServe(c,id);p2pWait.delete(id);
  p2pSend({type:'have',id});
}
function p2pFileMsg(conn,d){
  if(d.type==='fstart'){const s=S[d.id],r=p2pRx.get(d.id);if((s&&s.file&&!s.offline)||(r&&r.conn!==conn)){conn.send({type:'fstop',id:d.id});return true;}
    p2pRx.set(d.id,{conn,meta:d.meta,mime:d.mime||'',size:d.size,got:0,parts:[],small:[],sm:0});p2pRxUi(true);return true;}
  if(d.type==='fpart'){const r=p2pRx.get(d.id);if(!r||r.conn!==conn)return true;const n=d.buf.byteLength;
    if(d.off!==r.got){p2pRx.delete(d.id);net.asked.delete(d.id);conn.send({type:'fstop',id:d.id});p2pRxUi(true);setTimeout(p2pNeedMedia,500);return true;}
    r.small.push(d.buf);r.sm+=n;r.got+=n;if(r.sm>8*1048576){r.parts.push(new Blob(r.small));r.small=[];r.sm=0;}p2pRxUi();return true;}
  if(d.type==='fend'){const r=p2pRx.get(d.id);if(!r||r.conn!==conn)return true;p2pRx.delete(d.id);p2pRxUi(true);
    if(r.got===r.size)p2pGot(d.id,new Blob([...r.parts,...r.small],{type:r.mime}),r.meta);else{net.asked.delete(d.id);p2pNeedMedia();}return true;}
  if(d.type==='fstop'){(conn._stop=conn._stop||new Set()).add(d.id);return true;}
  if(d.type==='have'){if(net.role==='host')p2pSend(d,conn);const s=S[d.id];if(s&&s.offline&&!p2pRx.has(d.id)){net.asked.delete(d.id);p2pNeedMedia();}return true;}
  return false;
}
function p2pLost(conn){for(const[id,r]of p2pRx)if(!conn||r.conn===conn){p2pRx.delete(id);net.asked.delete(id);}for(const[id,l]of p2pWait)p2pWait.set(id,l.filter(c=>c!==conn));p2pRxUi(true);if(conn&&net.role==='host')p2pNeedMedia();}

/* ================= 공동 작업: 채팅 ================= */
let chatLog=[],chatOpen=false,chatNew=0;
const chatKey=()=>'velo.chat.'+(cur?cur.id:'');
function chatInit(more){const m=new Map();for(const x of [...lsGet(chatKey(),[]),...(more||[])])if(x&&x.id)m.set(x.id,x);chatLog=[...m.values()].sort((a,b)=>a.ts-b.ts).slice(-300);lsSet(chatKey(),chatLog);chatNew=0;chatPaint();}
function chatAdd(m){
  if(!m||!m.id||chatLog.some(x=>x.id===m.id))return;
  m={id:String(m.id),sess:m.sess,name:String(m.name||'참여자').slice(0,30),color:/^#[0-9a-f]{3,8}$/i.test(m.color||'')?m.color:'#2fd5c5',text:String(m.text||'').slice(0,1000),ts:+m.ts||Date.now()};
  chatLog.push(m);if(chatLog.length>300)chatLog.shift();lsSet(chatKey(),chatLog);
  if(!chatOpen&&m.sess!==SESSION){chatNew++;toast(`💬 ${m.name}: ${m.text.slice(0,60)}`);}chatPaint();
}
function chatPaint(){
  const on=!!net.role,b=$('bChat'),box=$('chatBox');b.hidden=!on;if(!on)chatOpen=false;box.hidden=!chatOpen;
  b.textContent='💬 채팅'+(chatNew?` (${chatNew})`:'');b.classList.toggle('on',chatOpen||chatNew>0);if(!chatOpen)return;
  const l=$('chatList');l.textContent='';if(!chatLog.length)l.append(h('p','hint','첫 메시지를 보내 보세요. 대화는 이 작품에 함께 남습니다.'));
  for(const m of chatLog){const me=m.sess===SESSION,r=h('div','cmsg'+(me?' me':'')),w=h('div','cw');const n=h('b',null,m.name);n.style.color=m.color;w.append(n,h('span','num',new Date(m.ts).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})));r.append(w,h('div','ct',m.text));l.append(r);}
  l.scrollTop=l.scrollHeight;
}
function chatToggle(v){chatOpen=v==null?!chatOpen:v;if(chatOpen)chatNew=0;chatPaint();if(chatOpen)$('chatIn').focus();}
function chatSend(){const i=$('chatIn'),x=i.value.trim();if(!x||!net.role)return;i.value='';const p=myProfile(),m={id:rid('c'),sess:SESSION,name:p.name,color:p.color,text:x.slice(0,1000),ts:Date.now()};chatAdd(m);p2pSend({type:'chat',m});}
$('bChat').onclick=()=>chatToggle();$('chatX').onclick=()=>chatToggle(false);$('chatGo').onclick=chatSend;
$('chatIn').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing){e.preventDefault();chatSend();}else if(e.key==='Escape')chatToggle(false);});
$('bVault').onclick=()=>vaultDialog();

/* ================= 공동 작업자 마우스 ================= */
const rcur={};let curSent=0,lastCur=null;
function myCursorInfo(e){
  const tl=$('tlInner'),r=cv.getBoundingClientRect();
  if(tl&&tl.isConnected&&tl.contains(e.target)){const tr=rowAt(e.clientY);if(tr){const el=tl.querySelector(`.track[data-tr="${tr}"]`).getBoundingClientRect();return {a:'tl',tm:+timeAt(e).toFixed(3),tr,fy:+((e.clientY-el.top)/el.height).toFixed(3)};}}
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)return {a:'cv',x:+((e.clientX-r.left)/r.width).toFixed(4),y:+((e.clientY-r.top)/r.height).toFixed(4)};
  return {a:'none'};
}
addEventListener('pointermove',e=>{
  if(!cur)return;const n=performance.now();if(n-curSent<70)return;curSent=n;
  const info=myCursorInfo(e),key=JSON.stringify(info);if(key===lastCur)return;lastCur=key;
  const me=myProfile();info.name=me.name;info.color=me.color;info.ts=Date.now();
  if(net.role)p2pSend({type:'cur',sess:SESSION,c:info});
  if(fb.on&&cur.collab&&fb.user)fbCursor(info);
});
function gotCursor(id,c){if(!c){delete rcur[id];return;}rcur[id]=Object.assign({},c,{seen:Date.now()});}
function drawCursors(){
  const now=Date.now(),live=new Set();
  for(const[id,c]of Object.entries(rcur)){
    if(now-c.seen>8000||c.a==='none'){continue;}
    let x=null,y=null;
    if(c.a==='cv'){const r=cv.getBoundingClientRect();x=r.left+c.x*r.width;y=r.top+c.y*r.height;}
    else if(c.a==='tl'){const tl=$('tlInner'),tr=tl&&tl.querySelector(`.track[data-tr="${c.tr}"]`);if(tr){const ir=tl.getBoundingClientRect(),er=tr.getBoundingClientRect(),sr=$('tlScroll').getBoundingClientRect();
      x=ir.left+c.tm*pps;y=er.top+c.fy*er.height;if(x<sr.left||x>sr.right)x=null;}}
    if(x==null)continue;live.add(id);
    let el=document.getElementById('rc-'+id);
    if(!el){el=h('div','rcur');el.id='rc-'+id;el.innerHTML='<svg viewBox="0 0 18 18"><path d="M2 1l13 7-6 1.5L6.5 16z" stroke="#fff" stroke-width="1.2"/></svg>';el.append(h('span'));document.body.append(el);}
    el.querySelector('path').setAttribute('fill',c.color||'#ff3dbb');const sp=el.querySelector('span');sp.textContent=c.name||'참여자';sp.style.background=c.color||'#ff3dbb';
    el.style.left=x+'px';el.style.top=y+'px';
  }
  document.querySelectorAll('.rcur').forEach(el=>{if(!live.has(el.id.slice(3)))el.remove();});
}
function clearCursors(){for(const k in rcur)delete rcur[k];document.querySelectorAll('.rcur').forEach(e=>e.remove());}

/* ================= Firebase: Velo 계정 · 작품 저장 · 공동 작업 ================= */
const fb={on:false,user:null,db:null,auth:null,profile:null,peer:null,asked:new Set(),offs:[]};
const FBV='10.12.2';
function loadScript(src){return new Promise((res,rej)=>{const s2=document.createElement('script');s2.src=src;s2.onload=res;s2.onerror=rej;document.head.append(s2);});}
async function initFirebase(){
  const cfg=window.CUTROOM_FB;if(!cfg||!cfg.apiKey)return false;
  try{
    if(!window.firebase)for(const m of ['app','auth','database'])await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`);
    firebase.initializeApp(cfg);fb.auth=firebase.auth();fb.db=firebase.database();fb.on=true;
    await new Promise(r=>{const un=fb.auth.onAuthStateChanged(u=>{un();r();});});
    if(fb.auth.currentUser)await fbAfterLogin(fb.auth.currentUser,true);
    return true;
  }catch(e){console.warn('firebase',e);fb.on=false;return false;}
}
const fbEmail=id=>id.toLowerCase()+'@users.cutroom.app';
async function fbAfterLogin(u,silent){
  fb.user=u;const snap=await fb.db.ref('profiles/'+u.uid).get();fb.profile=snap.val()||{name:u.email.split('@')[0],color:'#2fd5c5',id:u.email.split('@')[0]};
  store.mode='fb';store.uid=u.uid;store.me=null;
  if(!silent){toast(fb.profile.name+'님, 환영합니다.');offerMigrate();}
  listen();
}
function myProfile(){if(fb.profile)return fb.profile;const p=prof();if(p)return p;if(store.me)return {name:store.me.name||'참여자',color:store.me.color||'#2fd5c5'};return {name:'참여자',color:'#2fd5c5'};}
const FB_ERR={'auth/invalid-credential':'아이디 또는 비밀번호가 맞지 않습니다.','auth/wrong-password':'아이디 또는 비밀번호가 맞지 않습니다.','auth/user-not-found':'없는 아이디입니다.',
  'auth/email-already-in-use':'이미 있는 아이디입니다.','auth/weak-password':'비밀번호는 6자 이상이어야 합니다.','auth/too-many-requests':'시도가 너무 많습니다. 잠시 뒤 다시 해 주세요.','auth/network-request-failed':'인터넷 연결을 확인해 주세요.'};
/* ---- 계정: 회원가입(아이디·비밀번호·닉네임) · 아이디 중복 확인 · 로그인 · 프로필 ---- */
const ID_RE=/^[a-z0-9_]{3,20}$/;
const accts=()=>lsGet('velo.accounts',{});
async function pwHash(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},k,256);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function avatarFrom(file){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),m=Math.min(im.width,im.height);
  g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,96,96);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8));};im.onerror=()=>rej();im.src=u;});}
const AUTH={
  async idFree(id){if(fb.on)return !(await fb.db.ref('usernames/'+id).get()).exists();return !accts()[id];},
  async signup(id,pw,prof2){
    if(fb.on){const cr=await fb.auth.createUserWithEmailAndPassword(fbEmail(id),pw);
      await fb.db.ref('usernames/'+id).set(cr.user.uid);await fb.db.ref('profiles/'+cr.user.uid).set(Object.assign({id},prof2));await fbAfterLogin(cr.user);return;}
    const a=accts(),salt=rid('s');a[id]={salt,hash:await pwHash(pw,salt),p:prof2};lsSet('velo.accounts',a);lsSet('cutroom.profile',Object.assign({id,local:true},prof2));},
  async login(id,pw){
    if(fb.on){const cr=await fb.auth.signInWithEmailAndPassword(fbEmail(id),pw);await fbAfterLogin(cr.user);return;}
    const x=accts()[id];if(!x)throw {code:'auth/user-not-found'};if(await pwHash(pw,x.salt)!==x.hash)throw {code:'auth/wrong-password'};
    lsSet('cutroom.profile',Object.assign({id,local:true},x.p));},
  async save(p2){
    if(fb.on){fb.profile=Object.assign({},fb.profile,p2);await fb.db.ref('profiles/'+fb.user.uid).set(fb.profile);return;}
    const me=lsGet('cutroom.profile',{}),a=accts();if(a[me.id])a[me.id].p=p2;lsSet('velo.accounts',a);lsSet('cutroom.profile',Object.assign({},me,p2));},
  async changePw(oldPw,newPw){
    if(fb.on){const cred=firebase.auth.EmailAuthProvider.credential(fb.user.email,oldPw);await fb.user.reauthenticateWithCredential(cred);await fb.user.updatePassword(newPw);return;}
    const me=lsGet('cutroom.profile',{}),a=accts(),x=a[me.id];if(!x||await pwHash(oldPw,x.salt)!==x.hash)throw {code:'auth/wrong-password'};
    x.salt=rid('s');x.hash=await pwHash(newPw,x.salt);lsSet('velo.accounts',a);},
  async logout(){setTimeout(mirrorSave,50);if(fb.on&&fb.user){await fb.auth.signOut();fb.user=null;fb.profile=null;store.mode='local';store.uid=null;listen();}try{localStorage.removeItem('cutroom.profile');}catch(e){}}
};
function avatarEl(p,sz){const d=h('span');d.style.cssText=`display:inline-grid;place-items:center;width:${sz}px;height:${sz}px;border-radius:50%;overflow:hidden;background:${p.color||'#2fd5c5'};color:#0b1a18;font-weight:700;font-size:${sz*.45}px;flex:none;vertical-align:middle`;
  if(p.avatar){const i=h('img');i.src=p.avatar;i.style.cssText='width:100%;height:100%;object-fit:cover';d.append(i);}else d.textContent=(p.name||'?').slice(0,1).toUpperCase();return d;}
function paintLoginBtn(){const b=$('bLogin');if(!b)return;b.hidden=false;const p=prof();b.textContent='';
  if(p){b.append(avatarEl(p,20),document.createTextNode(' '+p.name));}else b.textContent='👤 로그인 / 회원가입';}
function accountDialog(mode,after){
  const me=prof();
  if(me&&(fb.on?fb.user:true)){
    modal(b=>{b.append(h('h3',null,'내 프로필'));
      let av=me.avatar||'';const pv=h('div');pv.style.cssText='display:flex;align-items:center;gap:12px;margin:6px 0 10px';
      const paint=()=>{pv.textContent='';pv.append(avatarEl({name:n.value||me.name,color:col.value,avatar:av},56));
        const f=h('input');f.type='file';f.accept='image/*';f.hidden=true;f.onchange=async()=>{if(f.files[0]){try{av=await avatarFrom(f.files[0]);paint();}catch(e){toast('사진을 열지 못했습니다.');}}};
        const up=h('button','mini','사진 바꾸기');up.onclick=()=>f.click();const rm=h('button','mini','사진 지우기');rm.onclick=()=>{av='';paint();};pv.append(up,rm,f);};
      b.append(h('p','hint',`아이디: ${me.id}`+(fb.on?'':' · 이 브라우저(기기)에만 저장되는 계정')));
      const n=h('input');n.type='text';n.value=me.name||'';n.maxLength=20;const col=h('input');col.type='color';col.value=me.color||'#2fd5c5';
      const bio=h('textarea');bio.value=me.bio||'';bio.maxLength=120;bio.rows=2;bio.placeholder='한 줄 소개 (120자)';bio.style.cssText='width:100%;resize:none';
      b.append(pv,row('닉네임',n),row('내 색',col),row('소개',bio));n.oninput=col.oninput=paint;paint();
      const msg=h('p','hint');msg.style.color='var(--danger)';b.append(msg);
      const pw0=h('input'),pw1=h('input');pw0.type=pw1.type='password';pw0.placeholder='현재 비밀번호';pw1.placeholder='새 비밀번호 (6자 이상)';
      const chg=h('button','mini','비밀번호 변경');chg.onclick=async()=>{msg.style.color='var(--danger)';msg.textContent='';
        if(pw1.value.length<6){msg.textContent='새 비밀번호는 6자 이상이어야 합니다.';return;}
        try{await AUTH.changePw(pw0.value,pw1.value);pw0.value=pw1.value='';msg.style.color='var(--ok,#4cd964)';msg.textContent='비밀번호를 바꿨습니다.';}catch(e){msg.textContent=(e&&FB_ERR[e.code])||'현재 비밀번호가 맞지 않습니다.';}};
      b.append(row('비밀번호',pw0),row('새 비밀번호',pw1),chg);
      const a=h('div','acts'),o=h('button','danger','로그아웃'),c=h('button',null,'닫기'),g=h('button','primary','저장');
      o.onclick=async()=>{await AUTH.logout();closeModal();renderHome();if(cur)renderCollabBar();toast('로그아웃했습니다.');};
      c.onclick=closeModal;g.onclick=async()=>{const nm=n.value.trim();if(!nm){msg.textContent='닉네임을 입력하세요.';return;}
        try{await AUTH.save({name:nm,color:col.value,bio:bio.value.trim(),avatar:av});closeModal();renderHome();if(cur)renderCollabBar();toast('프로필을 저장했습니다.');}catch(e){msg.textContent='저장하지 못했습니다. 인터넷 연결을 확인해 주세요.';}};
      a.append(o,c,g);b.append(a);});return;
  }
  mode=mode||'login';
  modal(b=>{
    const tabs=h('div','subtabs');for(const[k,n]of [['login','로그인'],['signup','회원가입']]){const t2=h('button',mode===k?'on':'',n);t2.onclick=()=>accountDialog(k,after);tabs.append(t2);}
    b.append(h('h3',null,'Velo 계정'),tabs);
    const id=h('input');id.type='text';id.placeholder='영문 소문자·숫자·_ 3~20자';id.autocomplete='username';id.maxLength=20;
    const pw=h('input');pw.type='password';pw.placeholder='6자 이상';pw.autocomplete=mode==='login'?'current-password':'new-password';
    const msg=h('p','hint');msg.style.color='var(--danger)';
    let pw2,nick,col,okId=null;
    if(mode==='signup'){
      const chk=h('button','mini','중복 확인'),idMsg=h('span','hint');idMsg.style.marginLeft='8px';
      const check=async()=>{const v=id.value.trim().toLowerCase();okId=null;idMsg.style.color='var(--danger)';
        if(!ID_RE.test(v)){idMsg.textContent='영문 소문자·숫자·_ 3~20자로 입력하세요.';return false;}
        chk.disabled=true;idMsg.style.color='';idMsg.textContent='확인 중…';
        try{const free=await AUTH.idFree(v);okId=free?v:null;idMsg.style.color=free?'#4cd964':'var(--danger)';idMsg.textContent=free?'사용할 수 있는 아이디입니다.':'이미 있는 아이디입니다.';return free;}
        catch(e){idMsg.style.color='var(--danger)';idMsg.textContent='확인하지 못했습니다. 인터넷 연결을 확인해 주세요.';return false;}finally{chk.disabled=false;}};
      chk.onclick=check;id.oninput=()=>{okId=null;idMsg.textContent='';};
      const rw=row('아이디',id);rw.append(chk);b.append(rw,idMsg);
      pw2=h('input');pw2.type='password';pw2.autocomplete='new-password';nick=h('input');nick.type='text';nick.maxLength=20;nick.placeholder='다른 사람에게 보일 이름';
      col=h('input');col.type='color';col.value=['#2fd5c5','#ff5fa2','#ffb02e','#7c8cff','#4cd964'][Math.floor(Math.random()*5)];
      b.append(row('비밀번호',pw),row('비밀번호 확인',pw2),row('닉네임',nick),row('내 색',col));b.__check=check;
    }else b.append(row('아이디',id),row('비밀번호',pw));
    b.append(msg);
    b.append(h('p','hint',fb.on?'계정을 만들면 웹과 PC 앱 어디서든 같은 작품을 열고, 아이디로 다른 사람을 공동 작업에 초대할 수 있습니다.':'지금은 계정 서버가 연결되어 있지 않아, 이 계정은 이 기기의 이 브라우저(또는 앱)에만 저장됩니다. 다른 기기에서는 쓸 수 없어요.'));
    const a=h('div','acts'),c=h('button',null,'취소'),g=h('button','primary',mode==='login'?'로그인':'가입하고 로그인');c.onclick=closeModal;
    const go=async()=>{
      const uid0=id.value.trim().toLowerCase();msg.textContent='';
      if(!ID_RE.test(uid0)){msg.textContent='아이디는 영문 소문자·숫자·밑줄(_) 3~20자로 입력하세요.';return;}
      if(pw.value.length<6){msg.textContent='비밀번호는 6자 이상이어야 합니다.';return;}
      g.disabled=true;
      try{
        if(mode==='signup'){
          if(pw.value!==pw2.value)throw {code:'x',message:'비밀번호 확인이 다릅니다.'};
          if(!nick.value.trim())throw {code:'x',message:'닉네임을 입력하세요.'};
          if(okId!==uid0&&!(await b.__check()))throw {code:'x',message:'아이디 중복 확인을 통과해야 합니다.'};
          await AUTH.signup(uid0,pw.value,{name:nick.value.trim(),color:col.value,bio:'',avatar:''});
          closeModal();renderHome();if(cur)renderCollabBar();toast(nick.value.trim()+'님, 가입을 환영합니다.');if(fb.on)offerMigrate();after&&after();
        }else{await AUTH.login(uid0,pw.value);closeModal();renderHome();if(cur)renderCollabBar();toast((prof()||{}).name+'님으로 로그인했습니다.');after&&after();}
      }catch(e){msg.textContent=(e&&FB_ERR[e.code])||(e&&e.message)||'다시 시도해 주세요.';g.disabled=false;}
    };
    g.onclick=go;[id,pw,pw2,nick].forEach(x=>x&&(x.onkeydown=e=>{if(e.key==='Enter')go();}));a.append(c,g);b.append(a);setTimeout(()=>id.focus(),0);
  });
}
const fbAuthDialog=accountDialog;
function offerMigrate(){
  const local=Object.values(lsGet('cutroom.projects',{}));if(!local.length)return;
  modal(b=>{b.append(h('h3',null,'이 기기의 작품을 계정으로 옮길까요?'),h('p','hint',`이 기기에만 저장된 작품 ${local.length}개를 계정에 올립니다. 영상 원본은 이 기기에 그대로 있습니다.`));
    const a=h('div','acts'),c=h('button',null,'나중에'),g=h('button','primary','옮기기');c.onclick=closeModal;
    g.onclick=async()=>{closeModal();let n=0;for(const r of local){try{await fbWrite(Object.assign({},r,{owner:fb.user.uid,members:[fb.user.uid],collab:false}),true);n++;}catch(e){}}
      if(n===local.length){try{localStorage.removeItem('cutroom.projects');}catch(e){}}toast(`작품 ${n}개를 계정으로 옮겼습니다.`);};
    a.append(c,g);b.append(a);});
}
const summaryOf=r=>({id:r.id,name:r.name||'제목 없음',thumb:r.thumb||null,updatedAt:r.updatedAt||Date.now(),collab:!!r.collab,owner:r.owner||null,w:r.w||(r.P&&r.P.w)||1920,h:r.h||(r.P&&r.P.h)||1080});
const memList=m=>Array.isArray(m)?m:Object.keys(m||{});
async function fbWrite(r,isNew){
  const mem=memList(r.members);if(!mem.includes(fb.user.uid))mem.push(fb.user.uid);
  const body={id:r.id,name:r.name,owner:r.owner||fb.user.uid,collab:!!r.collab,w:r.w||r.P.w,h:r.h||r.P.h,thumb:r.thumb||null,createdAt:r.createdAt||Date.now(),
    updatedAt:Date.now(),rev:r.rev||Date.now(),sess:SESSION,updatedBy:fb.user.uid,data:JSON.stringify({P:r.P,media:r.media||[]})};
  const up={};
  if(isNew){body.members={};mem.forEach(u=>body.members[u]=true);up['projects/'+r.id]=body;}
  else for(const k in body)up[`projects/${r.id}/${k}`]=body[k];
  const sum=summaryOf(Object.assign({},body));for(const u of mem)up[`userProjects/${u}/${r.id}`]=sum;
  await fb.db.ref().update(up);
}
async function fbOpen(sum){
  try{const snap=await fb.db.ref('projects/'+sum.id).get();const d=snap.val();if(!d){toast('작품을 찾지 못했습니다. 삭제되었을 수 있습니다.');await fb.db.ref(`userProjects/${fb.user.uid}/${sum.id}`).remove();return;}
    const x=JSON.parse(d.data||'{}');openProject(Object.assign({},d,{P:x.P,media:x.media,members:memList(d.members)}),false);}
  catch(e){toast('작품을 열지 못했습니다. 권한이 없거나 인터넷 연결이 끊겼습니다.');}
}
function fbWatch(){
  fb.offs.forEach(f=>f());fb.offs=[];clearCursors();
  if(!cur||store.mode!=='fb')return;
  const ref=fb.db.ref('projects/'+cur.id),cb=ref.on('value',snap=>{
    const d=snap.val();if(!d){if(cur&&cur.collab){toast('이 작품이 삭제되었거나 공동 작업에서 빠졌습니다.');goHome();}return;}
    cur.members=memList(d.members);cur.collab=!!d.collab;renderCollabBar(d.updatedBy);
    if(d.sess===SESSION||(d.rev||0)<=appliedRev)return;
    const x=JSON.parse(d.data||'{}'),rem={P:x.P,media:x.media,name:d.name,rev:d.rev,sess:d.sess};
    if(busy||exporting){pendingRemote=rem;return;}applyRemote(rem);
  },()=>{});
  fb.offs.push(()=>ref.off('value',cb));
  if(cur.collab){
    const cref=fb.db.ref('cursors/'+cur.id),me=fb.db.ref(`cursors/${cur.id}/${fb.user.uid}`);
    me.onDisconnect().remove();
    const cc=cref.on('value',snap=>{const all=snap.val()||{};for(const k of Object.keys(rcur))if(!all[k])delete rcur[k];
      for(const[u,c]of Object.entries(all)){if(u===fb.user.uid)continue;gotCursor(u,c);if(c.peer)fbAskMedia(u,c.peer);}},()=>{});
    fb.offs.push(()=>{cref.off('value',cc);me.remove();});
    fbPeerStart();fbCursor({a:'none',name:myProfile().name,color:myProfile().color,ts:Date.now()});
  }
}
function fbCursor(info){if(!fb.user||!cur)return;info.peer=fb.peer&&fb.peer.id||null;fb.db.ref(`cursors/${cur.id}/${fb.user.uid}`).set(info).catch(()=>{});}
function fbPeerStart(){
  if(!peerOK()||fb.peer)return;
  try{fb.peer=new Peer(('crfb-'+cur.id+'-'+fb.user.uid).replace(/[^a-zA-Z0-9-]/g,'').slice(0,60),window.PEER_OPTS);
    fb.peer.on('connection',conn=>conn.on('data',d=>p2pOnData(conn,d)));fb.peer.on('error',()=>{});}catch(e){fb.peer=null;}
}
function fbAskMedia(uid,peerId){
  if(!fb.peer||!fb.peer.open)return;const miss=Object.values(S).filter(s=>s.offline&&!fb.asked.has(uid+s.id));if(!miss.length)return;
  miss.forEach(s=>fb.asked.add(uid+s.id));
  try{const conn=fb.peer.connect(peerId,{reliable:true});conn.on('open',()=>miss.forEach(s=>conn.send({type:'need',id:s.id,v:2})));conn.on('data',d=>p2pOnData(conn,d));}catch(e){}
}
function fbStopPeer(){try{fb.peer&&fb.peer.destroy();}catch(e){}fb.peer=null;fb.asked=new Set();}
function fbCollabDialog(){
  if(!cur)return;
  modal(async b=>{
    b.append(h('h3',null,'👥 공동 작업'));
    b.append(h('p','hint','함께할 사람의 Velo 아이디를 넣으면 그 사람의 "내 작품"에 이 작품이 생깁니다. 서로의 마우스가 보이고, 고친 내용은 1~2초 안에 반영됩니다. 영상 파일은 상대가 접속해 있을 때 컴퓨터끼리 바로 전송됩니다.'));
    const list=h('div','chips');b.append(list);
    const fill=async()=>{list.textContent='';for(const u of cur.members||[]){const p=(await fb.db.ref('profiles/'+u).get()).val()||{};const s2=h('span','pchip',(p.name||'참여자')+(p.id?' @'+p.id:'')+(u===cur.owner?' · 주인':''));s2.style.borderColor=s2.style.color=p.color||'#2fd5c5';list.append(s2);}};
    fill();
    const i=h('input');i.type='text';i.placeholder='초대할 아이디';b.append(row('아이디로 초대',i));
    const a=h('div','acts'),c=h('button',null,'닫기'),g=h('button','primary','초대');c.onclick=closeModal;
    const inv=async()=>{const id=i.value.trim().toLowerCase();if(!id)return;
      try{const u=(await fb.db.ref('usernames/'+id).get()).val();if(!u){toast('그런 아이디가 없습니다.');return;}
        if((cur.members||[]).includes(u)){toast('이미 함께하고 있습니다.');return;}
        await saveNow(true);
        const sum=summaryOf(Object.assign({},recordOf(),{collab:true,owner:cur.owner||fb.user.uid}));
        const up={};up[`projects/${cur.id}/members/${u}`]=true;up[`projects/${cur.id}/collab`]=true;up[`userProjects/${u}/${cur.id}`]=sum;
        for(const m of cur.members||[])up[`userProjects/${m}/${cur.id}/collab`]=true;
        await fb.db.ref().update(up);cur.collab=true;cur.members=[...(cur.members||[]),u];i.value='';fill();fbWatch();renderCollabBar();toast(id+'님을 초대했습니다.');}
      catch(e){toast('초대하지 못했습니다. 인터넷 연결을 확인해 주세요.');}};
    g.onclick=inv;i.onkeydown=e=>{if(e.key==='Enter')inv();};a.append(c,g);b.append(a);
  });
}

/* ================= 내보내기 ================= */
let rec=null,chunks=[],expMime=null,expUrl=null,expBlob=null,expCancel=false,progTimer=null;
const MIMES=[['video/mp4;codecs=avc1.640028,mp4a.40.2','mp4'],['video/mp4;codecs=avc1.42E01E,mp4a.40.2','mp4'],['video/mp4','mp4'],['video/webm;codecs=vp9,opus','webm'],['video/webm;codecs=vp8,opus','webm'],['video/webm','webm']];
function supported(){const out=[];if(!window.MediaRecorder||!cv.captureStream)return out;
  for(const[m,x]of MIMES){try{if(MediaRecorder.isTypeSupported(m)&&!out.find(o=>o.ext===x))out.push({mime:m,ext:x});}catch(e){}}return out;}
function modal(build){const b=$('box');b.textContent='';b.style.width='';build(b);if(!exporting){const x=h('button','x ghost','✕');x.title='닫기';x.setAttribute('aria-label','닫기');x.onclick=closeModal;b.append(x);}$('modal').classList.add('show');}
function closeModal(){$('modal').classList.remove('show');if(atkAud){try{atkAud.pause();}catch(e){}atkAud=null;}}
function sel2(opts,v){const s=h('select');for(const[a,n]of opts){const o=h('option',null,n);o.value=a;s.append(o);}s.value=v;return s;}
function openExport(){
  setPlaying(false);if(total<=0){toast('타임라인이 비어 있습니다. 먼저 클립을 넣어 주세요.');return;}
  const fm=supported();
  modal(b=>{
    b.append(h('h3',null,'내보내기'));
    const canFast=typeof VideoEncoder!=='undefined'&&typeof AudioEncoder!=='undefined',canWav=typeof OfflineAudioContext!=='undefined'&&!!actx;
    const opts=[];if(canFast)opts.push(['fast','MP4 영상 (빠른 내보내기)']);
    if(canWav)opts.push(['wav','소리만 · WAV (음질 손실 없음)']);if(canFast)opts.push(['m4a','소리만 · M4A (용량 작음)']);
    fm.forEach((f,i)=>opts.push(['r'+i,(f.ext==='mp4'?'MP4':'WebM')+' · 실시간 녹화 (예전 방식: 느리고 끊김·번쩍임이 생길 수 있음)']));
    if(!opts.length){b.append(h('p','hint','이 브라우저는 영상 내보내기를 지원하지 않습니다. 최신 Chrome이나 Edge에서 열어 주세요.'));
      const a=h('div','acts'),c=h('button',null,'닫기');c.onclick=closeModal;a.append(c);b.append(a);return;}
    const fs=sel2(opts,lsGet('velo.expKind',opts[0][0]));if(!opts.find(o=>o[0]===fs.value))fs.value=opts[0][0];
    // 화질: 화면 비율은 그대로 두고 크기만 바꾼다
    const qs=[];for(const[q,n]of [[2160,'4K'],[1440,'2K (1440p)'],[1080,'1080p'],[720,'720p']]){const k=Math.min(q/Math.min(W,H),q*16/9/Math.max(W,H)),a=Math.round(W*k/2)*2,b2=Math.round(H*k/2)*2;qs.push([`${a}x${b2}`,`${n} · ${a}×${b2}`]);}
    if(!qs.some(x=>x[0]===`${W}x${H}`))qs.unshift([`${W}x${H}`,`작품 크기 그대로 · ${W}×${H}`]);
    const rs=sel2(qs,`${W}x${H}`);
    const fr=sel2([[60,'60 (권장)'],[120,'120'],[30,'30'],[24,'24']],P.fps>=60?P.fps:60);if(![60,120,30,24].includes(+fr.value))fr.value=60;
    const br=h('input');br.type='number';br.min=1;br.max=80;br.step=1;const brv=()=>{const[a,b2]=rs.value.split('x').map(Number),px=a*b2,f=+fr.value>=50?1.5:1;return Math.min(80,Math.round((px>6e6?40:px>3e6?20:px>1.5e6?10:6)*f));};br.value=brv();
    const r1=row('화질',rs),r2=row('프레임 속도',fr),r3=row('비트레이트(Mbps)',br),hint=h('p','hint');
    b.append(row('형식',fs),r1,r2,r3,hint);
    const upd=()=>{const k=fs.value,au=k==='wav'||k==='m4a';r1.hidden=r2.hidden=r3.hidden=au;
      hint.textContent=`길이 ${tcf(total)}. `+(k==='fast'?'내보내기를 누르면 저장할 파일을 먼저 고르고, 만들어지는 대로 그 파일에 바로 씁니다. 재생하지 않고 프레임을 바로 계산하며, 다른 창을 봐도 계속 진행됩니다.'
        :au?'소리만 섞어서 파일로 만듭니다. 몇 분짜리도 몇 초면 끝납니다.':'처음부터 끝까지 한 번 재생하며 녹화하므로 영상 길이만큼 시간이 걸립니다. 끝날 때까지 이 창을 화면에 띄워 두세요.');};
    const up4=h('p','hint');b.append(up4);
    const qh=()=>{const[a,b2]=rs.value.split('x').map(Number),m=Math.max(0,...P.clips.filter(c=>c.kind==='video'&&S[c.src]&&S[c.src].w).map(c=>S[c.src].w*S[c.src].h));
      up4.hidden=r1.hidden||!m||a*b2<=m*1.2;up4.textContent='원본 영상보다 큰 화질입니다. 자막과 도형은 더 또렷해지지만, 영상 자체는 크게 늘린 것이라 없던 세밀함이 생기지는 않습니다.';};
    rs.onchange=fr.onchange=()=>{br.value=brv();qh();};fs.onchange=()=>{upd();qh();};upd();qh();
    const a=h('div','acts'),c=h('button',null,'취소'),go=h('button','primary','내보내기');
    c.onclick=closeModal;go.onclick=async()=>{const k=fs.value;lsSet('velo.expKind',k);
      const bps=clamp(parseFloat(br.value)||8,1,80)*1e6;
      const nm=(cur&&cur.name||'내 영상').replace(/[\\/:*?"<>|]/g,'_');
      if(k==='wav'||k==='m4a'){go.disabled=true;
        const sink=await pickSink(nm,k,k==='wav'?'audio/wav':'audio/mp4');if(!sink){go.disabled=false;return;}   // 저장할 파일을 먼저 정한다(취소하면 내보내지 않음)
        const caps=await fastCaps(W,H,P.fps,bps);
        if(k==='m4a'&&!caps.aac&&!caps.opus){if(!sink.mem)await sink.abort();toast('이 컴퓨터는 M4A 만들기를 지원하지 않습니다. WAV를 골라 주세요.');go.disabled=false;return;}
        fastExport(k,bps,caps,sink);return;}
      let sink=null;
      if(k==='fast'){go.disabled=true;sink=await pickSink(nm,'mp4','video/mp4');if(!sink){go.disabled=false;return;}}
      const[w,hh]=rs.value.split('x').map(Number);expPrev=[W,H,P.fps];W=w;H=hh;expQ=true;applySize();P.fps=+fr.value;   // 내보내는 동안만 바꾸고 끝나면 작품 크기로 되돌린다
      if(k==='fast'){const caps=await fastCaps(W,H,P.fps,bps);
        if(caps.video){
          // 그래픽 카드 인코더는 파일에 바로 쓰는 도중 실패하면 되돌릴 수 없으므로, 짧게 한 번 돌려 보고 정한다
          if(caps.hw&&!(await encProbe(caps.hw.cfg))){caps.hw=null;caps.video=caps.sw;}
          if(caps.video){fastExport('mp4',bps,caps,sink);return;}}
        if(!sink.mem)await sink.abort();
        if(!fm.length){expQ=false;applySize();toast('이 컴퓨터는 빠른 내보내기를 지원하지 않습니다.');closeModal();return;}
        toast('이 컴퓨터는 빠른 내보내기를 지원하지 않아 실시간 녹화로 내보냅니다.');startExport(fm[0],bps);return;}
      startExport(fm[+k.slice(1)],bps);};a.append(c,go);b.append(a);
  });
}
async function startExport(f,bps){
  wake();setPlaying(false);t=0;exporting=true;expCancel=false;expMime=f;chunks=[];
  modal(b=>{
    b.append(h('h3',null,'내보내는 중…'));const bar=h('div','bar'),i=h('i');bar.append(i);b.append(bar);
    const p=h('p','hint num','0%');b.append(p);const a=h('div','acts'),c=h('button',null,'중단');c.onclick=cancelExport;a.append(c);b.append(a);
    progTimer=setInterval(()=>{const r=total?t/total:0;i.style.width=(r*100)+'%';p.textContent=Math.round(r*100)+'% · '+tcf(t)+' / '+tcf(total);},200);
  });
  const until=performance.now()+3000;
  while(performance.now()<until){
    const bz=P.clips.some(c=>{if(c.kind!=='video'||!(0>=c.start&&0<end(c)))return false;const m=mediaFor(c);return m&&(m.el.readyState<2||m.el.seeking);});
    if(!bz)break;await new Promise(r=>setTimeout(r,60));}
  if(expCancel)return;
  try{
    const vs=cv.captureStream(P.fps),tracks=[...vs.getVideoTracks()];
    if(streamDest)tracks.push(...streamDest.stream.getAudioTracks());
    rec=new MediaRecorder(new MediaStream(tracks),{mimeType:f.mime,videoBitsPerSecond:bps,audioBitsPerSecond:192000});
  }catch(e){exporting=false;expQ=false;applySize();clearInterval(progTimer);closeModal();toast('녹화를 시작하지 못했습니다. 다른 형식을 골라 보세요.');return;}
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  rec.onstop=()=>{clearInterval(progTimer);expMime=Object.assign({},f,{dim:W+'×'+H});exporting=false;expQ=false;applySize();rec.stream.getVideoTracks().forEach(x=>x.stop());
    if(expCancel){closeModal();return;}
    expBlob=new Blob(chunks,{type:f.mime.split(';')[0]});if(expUrl)URL.revokeObjectURL(expUrl);expUrl=URL.createObjectURL(expBlob);showResult();};
  rec.start(1000);setPlaying(true);
}
function finishExport(){setTimeout(()=>{try{rec&&rec.state!=='inactive'&&rec.stop();}catch(e){}},200);}
function cancelExport(){expCancel=true;setPlaying(false);exporting=false;expQ=false;clearInterval(progTimer);setTimeout(applySize,50);
  try{if(rec&&rec.state!=='inactive')rec.stop();else closeModal();}catch(e){closeModal();}}
function showResult(){
  modal(b=>{
    const au=expMime.ext==='wav'||expMime.ext==='m4a',sz=expMime.size!=null?expMime.size:expBlob.size;
    b.append(h('h3',null,expMime.saved?'저장했습니다':'내보내기 완료'));
    let v=null;if(expUrl){v=h(au?'audio':'video');v.controls=true;v.src=expUrl;if(au)v.style.width='100%';b.append(v);}
    const name=h('input');name.type='text';name.value=cur?cur.name:'내 영상';
    if(expMime.saved)b.append(h('p','hint','고른 파일에 바로 저장했습니다: '+expMime.saved));
    else b.append(row('파일 이름',name,h('span','val','.'+expMime.ext)));
    b.append(h('p','hint num',`${(sz/1048576).toFixed(1)} MB · ${au?'소리만':expMime.dim||W+'×'+H} · ${tcf(total)}`+(expMime.fast?` · 만드는 데 ${expMime.took<90?expMime.took.toFixed(1)+'초':Math.round(expMime.took/60)+'분'} (실시간의 ${(total/Math.max(.1,expMime.took)).toFixed(1)}배 속도)`:'')));
    if(expMime.diag&&expMime.diag.enc){const d=expMime.diag;b.append(h('p','hint',`인코더: ${d.enc} · 영상 읽기: `+[d.wc?'직접 디코딩':'',d.mb?'Mediabunny':'',d.el?'느린 방식(프레임마다 찾기)':''].filter(Boolean).join(', ')));}
    if(expMime.silent)b.append(h('p','hint','소리를 읽지 못한 클립이 있어 그 부분은 소리 없이 만들어졌습니다. 형식에서 "실시간 녹화"를 고르면 들어갑니다.'));
    const a=h('div','acts'),c=h('button',expMime.saved?'primary':null,'닫기');c.onclick=()=>{if(v)v.pause();closeModal();};a.append(c);
    if(!expMime.saved){const s=h('button','primary','파일 저장');s.onclick=async()=>{s.disabled=true;await saveBlob(expBlob,(name.value.trim()||'내 영상')+'.'+expMime.ext);s.disabled=false;};a.append(s);}
    b.append(a);
  });
}
async function saveBlob(blob,filename){
  if(window.Neutralino&&Neutralino.os){
    // 큰 영상은 한 번에 보내면 실패하므로 4MB씩 이어서 쓴다
    let p=null;
    try{const ext=filename.split('.').pop();p=await Neutralino.os.showSaveDialog('저장',{defaultPath:filename,filters:[{name:ext.toUpperCase(),extensions:[ext]}]});
      if(!p)return;
      await Neutralino.filesystem.writeBinaryFile(p,new ArrayBuffer(0));
      const CH=4*1048576;let off=0;const tt=Date.now();
      while(off<blob.size){const buf=await blob.slice(off,off+CH).arrayBuffer();await Neutralino.filesystem.appendBinaryFile(p,buf);off+=CH;
        if(Date.now()-tt>1500)toast(`저장 중… ${Math.min(100,Math.round(off/blob.size*100))}%`);}
      const st=await Neutralino.filesystem.getStats(p);
      if(st.size!==blob.size)throw new Error('size '+st.size+'/'+blob.size);
      toast('저장했습니다: '+p);}
    catch(e){toast('저장하지 못했습니다: '+((e&&(e.message||e.code))||'디스크 공간과 폴더 권한을 확인해 주세요.')+' — 다른 폴더(문서·바탕화면)를 골라 다시 시도해 보세요.');}
    return;
  }
  let d=null;try{d=window.claude&&window.claude.use?await window.claude.use('downloads'):null;}catch(e){}
  if(d){
    try{await d.save({filename,data:blob});toast('저장했습니다.');}
    catch(e){const c=e&&e.code;
      toast(c==='declined'?'저장을 취소했습니다.':c==='rate_limited'?'잠시 뒤에 다시 눌러 주세요.':c==='too_large'?'파일이 너무 큽니다. 비트레이트를 낮춰 다시 내보내 주세요.':'여기서는 파일을 저장할 수 없습니다. 미리보기 영상의 ⋮ 메뉴에서 다운로드를 눌러 보세요.');}
    return;
  }
  try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('다운로드를 시작했습니다.');}
  catch(e){toast('저장하지 못했습니다.');}
}
/* mp4-muxer (MIT, Vanilagy) */
var Mp4Muxer=(()=>{var we=Object.defineProperty,at=Object.getOwnPropertyDescriptor,nt=Object.getOwnPropertyNames,ot=Object.prototype.hasOwnProperty,ht=(e,t)=>{for(var s in t)we(e,s,{get:t[s],enumerable:!0})},lt=(e,t,s,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of nt(t))!ot.call(e,a)&&a!==s&&we(e,a,{get:()=>t[a],enumerable:!(r=at(t,a))||r.enumerable});return e},ft=e=>lt(we({},"__esModule",{value:!0}),e),ve=(e,t,s)=>{if(!t.has(e))throw TypeError("Cannot "+s)},i=(e,t,s)=>(ve(e,t,"read from private field"),s?s.call(e):t.get(e)),d=(e,t,s)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,s)},C=(e,t,s,r)=>(ve(e,t,"write to private field"),r?r.call(e,s):t.set(e,s),s),ut=(e,t,s,r)=>({set _(a){C(e,t,a,s)},get _(){return i(e,t,r)}}),m=(e,t,s)=>(ve(e,t,"access private method"),s),Re={};ht(Re,{ArrayBufferTarget:()=>qe,FileSystemWritableFileStreamTarget:()=>Xe,Muxer:()=>vi,StreamTarget:()=>Te});var p=new Uint8Array(8),z=new DataView(p.buffer),y=e=>[(e%256+256)%256],c=e=>(z.setUint16(0,e,!1),[p[0],p[1]]),dt=e=>(z.setInt16(0,e,!1),[p[0],p[1]]),Pe=e=>(z.setUint32(0,e,!1),[p[1],p[2],p[3]]),n=e=>(z.setUint32(0,e,!1),[p[0],p[1],p[2],p[3]]),mt=e=>(z.setInt32(0,e,!1),[p[0],p[1],p[2],p[3]]),x=e=>(z.setUint32(0,Math.floor(e/2**32),!1),z.setUint32(4,e,!1),[p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7]]),ge=e=>(z.setInt16(0,2**8*e,!1),[p[0],p[1]]),A=e=>(z.setInt32(0,2**16*e,!1),[p[0],p[1],p[2],p[3]]),ye=e=>(z.setInt32(0,2**30*e,!1),[p[0],p[1],p[2],p[3]]),E=(e,t=!1)=>{let s=Array(e.length).fill(null).map((r,a)=>e.charCodeAt(a));return t&&s.push(0),s},se=e=>e&&e[e.length-1],Ce=e=>{let t;for(let s of e)(!t||s.presentationTimestamp>t.presentationTimestamp)&&(t=s);return t},O=(e,t,s=!0)=>{let r=e*t;return s?Math.round(r):r},Le=e=>{let t=e*(Math.PI/180),s=Math.cos(t),r=Math.sin(t);return[s,r,0,-r,s,0,0,0,1]},Ve=Le(0),je=e=>[A(e[0]),A(e[1]),ye(e[2]),A(e[3]),A(e[4]),ye(e[5]),A(e[6]),A(e[7]),ye(e[8])],X=e=>!e||typeof e!="object"?e:Array.isArray(e)?e.map(X):Object.fromEntries(Object.entries(e).map(([t,s])=>[t,X(s)])),V=e=>e>=0&&e<2**32,v=(e,t,s)=>({type:e,contents:t&&new Uint8Array(t.flat(10)),children:s}),w=(e,t,s,r,a)=>v(e,[y(t),Pe(s),r??[]],a),pt=e=>{let t=512;return e.fragmented?v("ftyp",[E("iso5"),n(t),E("iso5"),E("iso6"),E("mp41")]):v("ftyp",[E("isom"),n(t),E("isom"),e.holdsAvc?E("avc1"):[],E("mp41")])},Se=e=>({type:"mdat",largeSize:e}),ct=e=>({type:"free",size:e}),re=(e,t,s=!1)=>v("moov",null,[wt(t,e),...e.map(r=>vt(r,t)),s?Gt(e):null]),wt=(e,t)=>{let s=O(Math.max(0,...t.filter(l=>l.samples.length>0).map(l=>{const u=Ce(l.samples);return u.presentationTimestamp+u.duration})),Ae),r=Math.max(...t.map(l=>l.id))+1,a=!V(e)||!V(s),o=a?x:n;return w("mvhd",+a,0,[o(e),o(e),n(Ae),o(s),A(1),ge(1),Array(10).fill(0),je(Ve),Array(24).fill(0),n(r)])},vt=(e,t)=>v("trak",null,[gt(e,t),yt(e,t)]),gt=(e,t)=>{let s=Ce(e.samples),r=O(s?s.presentationTimestamp+s.duration:0,Ae),a=!V(t)||!V(r),o=a?x:n,l;return e.info.type==="video"?l=typeof e.info.rotation=="number"?Le(e.info.rotation):e.info.rotation:l=Ve,w("tkhd",+a,3,[o(t),o(t),n(e.id),n(0),o(r),Array(8).fill(0),c(0),c(0),ge(e.info.type==="audio"?1:0),c(0),je(l),A(e.info.type==="video"?e.info.width:0),A(e.info.type==="video"?e.info.height:0)])},yt=(e,t)=>v("mdia",null,[Ct(e,t),St(e.info.type==="video"?"vide":"soun"),Tt(e)]),Ct=(e,t)=>{let s=Ce(e.samples),r=O(s?s.presentationTimestamp+s.duration:0,e.timescale),a=!V(t)||!V(r),o=a?x:n;return w("mdhd",+a,0,[o(t),o(t),n(e.timescale),o(r),c(21956),c(0)])},St=e=>w("hdlr",0,0,[E("mhlr"),E(e),n(0),n(0),n(0),E("mp4-muxer-hdlr",!0)]),Tt=e=>v("minf",null,[e.info.type==="video"?bt():_t(),kt(),At(e)]),bt=()=>w("vmhd",0,1,[c(0),c(0),c(0),c(0)]),_t=()=>w("smhd",0,0,[c(0),c(0)]),kt=()=>v("dinf",null,[Et()]),Et=()=>w("dref",0,0,[n(1)],[zt()]),zt=()=>w("url ",0,1),At=e=>{const t=e.compositionTimeOffsetTable.length>1||e.compositionTimeOffsetTable.some(s=>s.sampleCompositionTimeOffset!==0);return v("stbl",null,[Ot(e),Vt(e),jt(e),$t(e),Ht(e),qt(e),t?Xt(e):null])},Ot=e=>w("stsd",0,0,[n(1)],[e.info.type==="video"?Mt(ri[e.info.codec],e):Rt(ni[e.info.codec],e)]),Mt=(e,t)=>v(e,[Array(6).fill(0),c(1),c(0),c(0),Array(12).fill(0),c(t.info.width),c(t.info.height),n(4718592),n(4718592),n(0),c(1),Array(32).fill(0),c(24),dt(65535)],[ai[t.info.codec](t),t.info.decoderConfig.colorSpace?Ut(t):null]),Bt={bt709:1,bt470bg:5,smpte170m:6},It={bt709:1,smpte170m:6,"iec61966-2-1":13},Dt={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Ut=e=>v("colr",[E("nclx"),c(Bt[e.info.decoderConfig.colorSpace.primaries]),c(It[e.info.decoderConfig.colorSpace.transfer]),c(Dt[e.info.decoderConfig.colorSpace.matrix]),y((e.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),xt=e=>e.info.decoderConfig&&v("avcC",[...new Uint8Array(e.info.decoderConfig.description)]),Wt=e=>e.info.decoderConfig&&v("hvcC",[...new Uint8Array(e.info.decoderConfig.description)]),Ft=e=>{if(!e.info.decoderConfig)return null;let t=e.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let s=t.codec.split("."),r=Number(s[1]),a=Number(s[2]),u=(Number(s[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return w("vpcC",1,0,[y(r),y(a),y(u),y(2),y(2),y(2),c(0)])},Nt=()=>{let s=(1<<7)+1;return v("av1C",[s,0,0,0])},Rt=(e,t)=>v(e,[Array(6).fill(0),c(1),c(0),c(0),n(0),c(t.info.numberOfChannels),c(16),c(0),c(0),A(t.info.sampleRate)],[oi[t.info.codec](t)]),Pt=e=>{let t=new Uint8Array(e.info.decoderConfig.description);return w("esds",0,0,[n(58753152),y(32+t.byteLength),c(1),y(0),n(75530368),y(18+t.byteLength),y(64),y(21),Pe(0),n(130071),n(130071),n(92307584),y(t.byteLength),...t,n(109084800),y(1),y(2)])},Lt=e=>{let t=3840,s=0;const r=e.info.decoderConfig?.description;if(r){if(r.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const a=ArrayBuffer.isView(r)?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(r);t=a.getUint16(10,!0),s=a.getInt16(14,!0)}return v("dOps",[y(0),y(e.info.numberOfChannels),c(t),n(e.info.sampleRate),ge(s),y(0)])},Vt=e=>w("stts",0,0,[n(e.timeToSampleTable.length),e.timeToSampleTable.map(t=>[n(t.sampleCount),n(t.sampleDelta)])]),jt=e=>{if(e.samples.every(s=>s.type==="key"))return null;let t=[...e.samples.entries()].filter(([,s])=>s.type==="key");return w("stss",0,0,[n(t.length),t.map(([s])=>n(s+1))])},$t=e=>w("stsc",0,0,[n(e.compactlyCodedChunkTable.length),e.compactlyCodedChunkTable.map(t=>[n(t.firstChunk),n(t.samplesPerChunk),n(1)])]),Ht=e=>w("stsz",0,0,[n(0),n(e.samples.length),e.samples.map(t=>n(t.size))]),qt=e=>e.finalizedChunks.length>0&&se(e.finalizedChunks).offset>=2**32?w("co64",0,0,[n(e.finalizedChunks.length),e.finalizedChunks.map(t=>x(t.offset))]):w("stco",0,0,[n(e.finalizedChunks.length),e.finalizedChunks.map(t=>n(t.offset))]),Xt=e=>w("ctts",0,0,[n(e.compositionTimeOffsetTable.length),e.compositionTimeOffsetTable.map(t=>[n(t.sampleCount),n(t.sampleCompositionTimeOffset)])]),Gt=e=>v("mvex",null,e.map(Zt)),Zt=e=>w("trex",0,0,[n(e.id),n(1),n(0),n(0),n(0)]),$e=(e,t)=>v("moof",null,[Kt(e),...t.map(Qt)]),Kt=e=>w("mfhd",0,0,[n(e)]),He=e=>{let t=0,s=0,r=0,a=0,o=e.type==="delta";return s|=+o,o?t|=1:t|=2,t<<24|s<<16|r<<8|a},Qt=e=>v("traf",null,[Jt(e),Yt(e),ei(e)]),Jt=e=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let s=e.currentChunk.samples[1]??e.currentChunk.samples[0],r={duration:s.timescaleUnitsToNextSample,size:s.size,flags:He(s)};return w("tfhd",0,t,[n(e.id),n(r.duration),n(r.size),n(r.flags)])},Yt=e=>w("tfdt",1,0,[x(O(e.currentChunk.startTimestamp,e.timescale))]),ei=e=>{let t=e.currentChunk.samples.map(D=>D.timescaleUnitsToNextSample),s=e.currentChunk.samples.map(D=>D.size),r=e.currentChunk.samples.map(He),a=e.currentChunk.samples.map(D=>O(D.presentationTimestamp-D.decodeTimestamp,e.timescale)),o=new Set(t),l=new Set(s),u=new Set(r),g=new Set(a),b=u.size===2&&r[0]!==r[1],U=o.size>1,ie=l.size>1,st=!b&&u.size>1,rt=g.size>1||[...g].some(D=>D!==0),L=0;return L|=1,L|=4*+b,L|=256*+U,L|=512*+ie,L|=1024*+st,L|=2048*+rt,w("trun",1,L,[n(e.currentChunk.samples.length),n(e.currentChunk.offset-e.currentChunk.moofOffset||0),b?n(r[0]):[],e.currentChunk.samples.map((D,ce)=>[U?n(t[ce]):[],ie?n(s[ce]):[],st?n(r[ce]):[],rt?mt(a[ce]):[]])])},ti=e=>v("mfra",null,[...e.map(ii),si()]),ii=(e,t)=>w("tfra",1,0,[n(e.id),n(63),n(e.finalizedChunks.length),e.finalizedChunks.map(r=>[x(O(r.startTimestamp,e.timescale)),x(r.moofOffset),n(t+1),n(1),n(1)])]),si=()=>w("mfro",0,0,[n(0)]),ri={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},ai={avc:xt,hevc:Wt,vp9:Ft,av1:Nt},ni={aac:"mp4a",opus:"Opus"},oi={aac:Pt,opus:Lt},hi=Symbol("isTarget"),ae=class{},qe=class extends ae{constructor(){super(...arguments),this.buffer=null}},Te=class extends ae{constructor(e){if(super(),this.options=e,typeof e!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(e.onData){if(typeof e.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(e.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(e.chunked!==void 0&&typeof e.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Xe=class extends ae{constructor(e,t){if(super(),this.stream=e,this.options=t,!(e instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},W,j,Ge=class{constructor(){this.pos=0,d(this,W,new Uint8Array(8)),d(this,j,new DataView(i(this,W).buffer)),this.offsets=new WeakMap}seek(e){this.pos=e}writeU32(e){i(this,j).setUint32(0,e,!1),this.write(i(this,W).subarray(0,4))}writeU64(e){i(this,j).setUint32(0,Math.floor(e/2**32),!1),i(this,j).setUint32(4,e,!1),this.write(i(this,W).subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)i(this,j).setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.write(i(this,W));e.length%8!==0&&this.write(i(this,W).subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.pos),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.write(e.contents);else{let t=this.pos;if(this.writeBoxHeader(e,0),e.contents&&this.write(e.contents),e.children)for(let a of e.children)a&&this.writeBox(a);let s=this.pos,r=e.size??s-t;this.seek(t),this.writeBoxHeader(e,r),this.seek(s)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.pos;this.seek(this.offsets.get(e)),this.writeBox(e),this.seek(t)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let s of e.children)s&&(t+=this.measureBox(s));return t}}};W=new WeakMap,j=new WeakMap;var ne,F,G,Z,oe,be,li=class extends Ge{constructor(e){super(),d(this,oe),d(this,ne,void 0),d(this,F,new ArrayBuffer(2**16)),d(this,G,new Uint8Array(i(this,F))),d(this,Z,0),C(this,ne,e)}write(e){m(this,oe,be).call(this,this.pos+e.byteLength),i(this,G).set(e,this.pos),this.pos+=e.byteLength,C(this,Z,Math.max(i(this,Z),this.pos))}finalize(){m(this,oe,be).call(this,this.pos),i(this,ne).buffer=i(this,F).slice(0,Math.max(i(this,Z),this.pos))}};ne=new WeakMap,F=new WeakMap,G=new WeakMap,Z=new WeakMap,oe=new WeakSet,be=function(e){let t=i(this,F).byteLength;for(;t<e;)t*=2;if(t===i(this,F).byteLength)return;let s=new ArrayBuffer(t),r=new Uint8Array(s);r.set(i(this,G),0),C(this,F,s),C(this,G,r)};var fi=2**24,ui=2,K,N,Q,B,_,he,_e,ke,Ze,Ee,Ke,J,le,ze=class extends Ge{constructor(e){super(),d(this,he),d(this,ke),d(this,Ee),d(this,J),d(this,K,void 0),d(this,N,[]),d(this,Q,void 0),d(this,B,void 0),d(this,_,[]),C(this,K,e),C(this,Q,e.options?.chunked??!1),C(this,B,e.options?.chunkSize??fi)}write(e){i(this,N).push({data:e.slice(),start:this.pos}),this.pos+=e.byteLength}flush(){if(i(this,N).length===0)return;let e=[],t=[...i(this,N)].sort((s,r)=>s.start-r.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let s=1;s<t.length;s++){let r=e[e.length-1],a=t[s];a.start<=r.start+r.size?r.size=Math.max(r.size,a.start+a.data.byteLength-r.start):e.push({start:a.start,size:a.data.byteLength})}for(let s of e){s.data=new Uint8Array(s.size);for(let r of i(this,N))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);i(this,Q)?(m(this,he,_e).call(this,s.data,s.start),m(this,J,le).call(this)):i(this,K).options.onData?.(s.data,s.start)}i(this,N).length=0}finalize(){i(this,Q)&&m(this,J,le).call(this,!0)}};K=new WeakMap,N=new WeakMap,Q=new WeakMap,B=new WeakMap,_=new WeakMap,he=new WeakSet,_e=function(e,t){let s=i(this,_).findIndex(u=>u.start<=t&&t<u.start+i(this,B));s===-1&&(s=m(this,Ee,Ke).call(this,t));let r=i(this,_)[s],a=t-r.start,o=e.subarray(0,Math.min(i(this,B)-a,e.byteLength));r.data.set(o,a);let l={start:a,end:a+o.byteLength};if(m(this,ke,Ze).call(this,r,l),r.written[0].start===0&&r.written[0].end===i(this,B)&&(r.shouldFlush=!0),i(this,_).length>ui){for(let u=0;u<i(this,_).length-1;u++)i(this,_)[u].shouldFlush=!0;m(this,J,le).call(this)}o.byteLength<e.byteLength&&m(this,he,_e).call(this,e.subarray(o.byteLength),t+o.byteLength)},ke=new WeakSet,Ze=function(e,t){let s=0,r=e.written.length-1,a=-1;for(;s<=r;){let o=Math.floor(s+(r-s+1)/2);e.written[o].start<=t.start?(s=o+1,a=o):r=o-1}for(e.written.splice(a+1,0,t),(a===-1||e.written[a].end<t.start)&&a++;a<e.written.length-1&&e.written[a].end>=e.written[a+1].start;)e.written[a].end=Math.max(e.written[a].end,e.written[a+1].end),e.written.splice(a+1,1)},Ee=new WeakSet,Ke=function(e){let s={start:Math.floor(e/i(this,B))*i(this,B),data:new Uint8Array(i(this,B)),written:[],shouldFlush:!1};return i(this,_).push(s),i(this,_).sort((r,a)=>r.start-a.start),i(this,_).indexOf(s)},J=new WeakSet,le=function(e=!1){for(let t=0;t<i(this,_).length;t++){let s=i(this,_)[t];if(!(!s.shouldFlush&&!e)){for(let r of s.written)i(this,K).options.onData?.(s.data.subarray(r.start,r.end),s.start+r.start);i(this,_).splice(t--,1)}}};var di=class extends ze{constructor(e){super(new Te({onData:(t,s)=>e.stream.write({type:"write",data:t,position:s}),chunked:!0,chunkSize:e.options?.chunkSize}))}},Ae=1e3,mi=["avc","hevc","vp9","av1"],pi=["aac","opus"],ci=2082844800,wi=["strict","offset","cross-track-offset"],h,f,fe,k,T,S,$,H,Oe,R,P,Y,Me,Qe,Be,Je,Ie,Ye,De,et,Ue,tt,ue,xe,M,I,We,it,ee,de,me,Fe,q,te,pe,Ne,vi=class{constructor(e){if(d(this,Me),d(this,Be),d(this,Ie),d(this,De),d(this,Ue),d(this,ue),d(this,M),d(this,We),d(this,ee),d(this,me),d(this,q),d(this,pe),d(this,h,void 0),d(this,f,void 0),d(this,fe,void 0),d(this,k,void 0),d(this,T,null),d(this,S,null),d(this,$,Math.floor(Date.now()/1e3)+ci),d(this,H,[]),d(this,Oe,1),d(this,R,[]),d(this,P,[]),d(this,Y,!1),m(this,Me,Qe).call(this,e),e.video=X(e.video),e.audio=X(e.audio),e.fastStart=X(e.fastStart),this.target=e.target,C(this,h,{firstTimestampBehavior:"strict",...e}),e.target instanceof qe)C(this,f,new li(e.target));else if(e.target instanceof Te)C(this,f,new ze(e.target));else if(e.target instanceof Xe)C(this,f,new di(e.target));else throw new Error(`Invalid target: ${e.target}`);m(this,De,et).call(this),m(this,Be,Je).call(this)}addVideoChunk(e,t,s,r){if(!(e instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(s!==void 0&&(!Number.isFinite(s)||s<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let a=new Uint8Array(e.byteLength);e.copyTo(a),this.addVideoChunkRaw(a,e.type,s??e.timestamp,e.duration,t,r)}addVideoChunkRaw(e,t,s,r,a,o){if(!(e instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(s)||s<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(r)||r<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(a&&typeof a!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(o!==void 0&&!Number.isFinite(o))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(m(this,pe,Ne).call(this),!i(this,h).video)throw new Error("No video track declared.");if(typeof i(this,h).fastStart=="object"&&i(this,T).samples.length===i(this,h).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${i(this,h).fastStart.expectedVideoChunks}).`);let l=m(this,ue,xe).call(this,i(this,T),e,t,s,r,a,o);if(i(this,h).fastStart==="fragmented"&&i(this,S)){for(;i(this,P).length>0&&i(this,P)[0].decodeTimestamp<=l.decodeTimestamp;){let u=i(this,P).shift();m(this,M,I).call(this,i(this,S),u)}l.decodeTimestamp<=i(this,S).lastDecodeTimestamp?m(this,M,I).call(this,i(this,T),l):i(this,R).push(l)}else m(this,M,I).call(this,i(this,T),l)}addAudioChunk(e,t,s){if(!(e instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(s!==void 0&&(!Number.isFinite(s)||s<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let r=new Uint8Array(e.byteLength);e.copyTo(r),this.addAudioChunkRaw(r,e.type,s??e.timestamp,e.duration,t)}addAudioChunkRaw(e,t,s,r,a){if(!(e instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(s)||s<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(r)||r<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(a&&typeof a!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(m(this,pe,Ne).call(this),!i(this,h).audio)throw new Error("No audio track declared.");if(typeof i(this,h).fastStart=="object"&&i(this,S).samples.length===i(this,h).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${i(this,h).fastStart.expectedAudioChunks}).`);let o=m(this,ue,xe).call(this,i(this,S),e,t,s,r,a);if(i(this,h).fastStart==="fragmented"&&i(this,T)){for(;i(this,R).length>0&&i(this,R)[0].decodeTimestamp<=o.decodeTimestamp;){let l=i(this,R).shift();m(this,M,I).call(this,i(this,T),l)}o.decodeTimestamp<=i(this,T).lastDecodeTimestamp?m(this,M,I).call(this,i(this,S),o):i(this,P).push(o)}else m(this,M,I).call(this,i(this,S),o)}finalize(){if(i(this,Y))throw new Error("Cannot finalize a muxer more than once.");if(i(this,h).fastStart==="fragmented"){for(let t of i(this,R))m(this,M,I).call(this,i(this,T),t);for(let t of i(this,P))m(this,M,I).call(this,i(this,S),t);m(this,me,Fe).call(this,!1)}else i(this,T)&&m(this,ee,de).call(this,i(this,T)),i(this,S)&&m(this,ee,de).call(this,i(this,S));let e=[i(this,T),i(this,S)].filter(Boolean);if(i(this,h).fastStart==="in-memory"){let t;for(let r=0;r<2;r++){let a=re(e,i(this,$)),o=i(this,f).measureBox(a);t=i(this,f).measureBox(i(this,k));let l=i(this,f).pos+o+t;for(let u of i(this,H)){u.offset=l;for(let{data:g}of u.samples)l+=g.byteLength,t+=g.byteLength}if(l<2**32)break;t>=2**32&&(i(this,k).largeSize=!0)}let s=re(e,i(this,$));i(this,f).writeBox(s),i(this,k).size=t,i(this,f).writeBox(i(this,k));for(let r of i(this,H))for(let a of r.samples)i(this,f).write(a.data),a.data=null}else if(i(this,h).fastStart==="fragmented"){let t=i(this,f).pos,s=ti(e);i(this,f).writeBox(s);let r=i(this,f).pos-t;i(this,f).seek(i(this,f).pos-4),i(this,f).writeU32(r)}else{let t=i(this,f).offsets.get(i(this,k)),s=i(this,f).pos-t;i(this,k).size=s,i(this,k).largeSize=s>=2**32,i(this,f).patchBox(i(this,k));let r=re(e,i(this,$));if(typeof i(this,h).fastStart=="object"){i(this,f).seek(i(this,fe)),i(this,f).writeBox(r);let a=t-i(this,f).pos;i(this,f).writeBox(ct(a))}else i(this,f).writeBox(r)}m(this,q,te).call(this),i(this,f).finalize(),C(this,Y,!0)}};return h=new WeakMap,f=new WeakMap,fe=new WeakMap,k=new WeakMap,T=new WeakMap,S=new WeakMap,$=new WeakMap,H=new WeakMap,Oe=new WeakMap,R=new WeakMap,P=new WeakMap,Y=new WeakMap,Me=new WeakSet,Qe=function(e){if(typeof e!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(e.target instanceof ae))throw new TypeError("The target must be provided and an instance of Target.");if(e.video){if(!mi.includes(e.video.codec))throw new TypeError(`Unsupported video codec: ${e.video.codec}`);if(!Number.isInteger(e.video.width)||e.video.width<=0)throw new TypeError(`Invalid video width: ${e.video.width}. Must be a positive integer.`);if(!Number.isInteger(e.video.height)||e.video.height<=0)throw new TypeError(`Invalid video height: ${e.video.height}. Must be a positive integer.`);const t=e.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(s=>typeof s!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(e.video.frameRate!==void 0&&(!Number.isInteger(e.video.frameRate)||e.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${e.video.frameRate}. Must be a positive integer.`)}if(e.audio){if(!pi.includes(e.audio.codec))throw new TypeError(`Unsupported audio codec: ${e.audio.codec}`);if(!Number.isInteger(e.audio.numberOfChannels)||e.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${e.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(e.audio.sampleRate)||e.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${e.audio.sampleRate}. Must be a positive integer.`)}if(e.firstTimestampBehavior&&!wi.includes(e.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${e.firstTimestampBehavior}`);if(typeof e.fastStart=="object"){if(e.video){if(e.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(e.fastStart.expectedVideoChunks)||e.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(e.audio){if(e.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(e.fastStart.expectedAudioChunks)||e.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(e.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(e.minFragmentDuration!==void 0&&(!Number.isFinite(e.minFragmentDuration)||e.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")},Be=new WeakSet,Je=function(){if(i(this,f).writeBox(pt({holdsAvc:i(this,h).video?.codec==="avc",fragmented:i(this,h).fastStart==="fragmented"})),C(this,fe,i(this,f).pos),i(this,h).fastStart==="in-memory")C(this,k,Se(!1));else if(i(this,h).fastStart!=="fragmented"){if(typeof i(this,h).fastStart=="object"){let e=m(this,Ie,Ye).call(this);i(this,f).seek(i(this,f).pos+e)}C(this,k,Se(!0)),i(this,f).writeBox(i(this,k))}m(this,q,te).call(this)},Ie=new WeakSet,Ye=function(){if(typeof i(this,h).fastStart!="object")return;let e=0,t=[i(this,h).fastStart.expectedVideoChunks,i(this,h).fastStart.expectedAudioChunks];for(let s of t)s&&(e+=8*Math.ceil(.6666666666666666*s),e+=4*s,e+=12*Math.ceil(.6666666666666666*s),e+=4*s,e+=8*s);return e+=4096,e},De=new WeakSet,et=function(){if(i(this,h).video&&C(this,T,{id:1,info:{type:"video",codec:i(this,h).video.codec,width:i(this,h).video.width,height:i(this,h).video.height,rotation:i(this,h).video.rotation??0,decoderConfig:null},timescale:i(this,h).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),i(this,h).audio&&(C(this,S,{id:i(this,h).video?2:1,info:{type:"audio",codec:i(this,h).audio.codec,numberOfChannels:i(this,h).audio.numberOfChannels,sampleRate:i(this,h).audio.sampleRate,decoderConfig:null},timescale:i(this,h).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),i(this,h).audio.codec==="aac")){let e=m(this,Ue,tt).call(this,2,i(this,h).audio.sampleRate,i(this,h).audio.numberOfChannels);i(this,S).info.decoderConfig={codec:i(this,h).audio.codec,description:e,numberOfChannels:i(this,h).audio.numberOfChannels,sampleRate:i(this,h).audio.sampleRate}}},Ue=new WeakSet,tt=function(e,t,s){let a=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),o=s,l="";l+=e.toString(2).padStart(5,"0"),l+=a.toString(2).padStart(4,"0"),a===15&&(l+=t.toString(2).padStart(24,"0")),l+=o.toString(2).padStart(4,"0");let u=Math.ceil(l.length/8)*8;l=l.padEnd(u,"0");let g=new Uint8Array(l.length/8);for(let b=0;b<l.length;b+=8)g[b/8]=parseInt(l.slice(b,b+8),2);return g},ue=new WeakSet,xe=function(e,t,s,r,a,o,l){let u=r/1e6,g=(r-(l??0))/1e6,b=a/1e6,U=m(this,We,it).call(this,u,g,e);return u=U.presentationTimestamp,g=U.decodeTimestamp,o?.decoderConfig&&(e.info.decoderConfig===null?e.info.decoderConfig=o.decoderConfig:Object.assign(e.info.decoderConfig,o.decoderConfig)),{presentationTimestamp:u,decodeTimestamp:g,duration:b,data:t,size:t.byteLength,type:s,timescaleUnitsToNextSample:O(b,e.timescale)}},M=new WeakSet,I=function(e,t){i(this,h).fastStart!=="fragmented"&&e.samples.push(t);const s=O(t.presentationTimestamp-t.decodeTimestamp,e.timescale);if(e.lastTimescaleUnits!==null){let a=O(t.decodeTimestamp,e.timescale,!1),o=Math.round(a-e.lastTimescaleUnits);if(e.lastTimescaleUnits+=o,e.lastSample.timescaleUnitsToNextSample=o,i(this,h).fastStart!=="fragmented"){let l=se(e.timeToSampleTable);l.sampleCount===1?(l.sampleDelta=o,l.sampleCount++):l.sampleDelta===o?l.sampleCount++:(l.sampleCount--,e.timeToSampleTable.push({sampleCount:2,sampleDelta:o}));const u=se(e.compositionTimeOffsetTable);u.sampleCompositionTimeOffset===s?u.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:s})}}else e.lastTimescaleUnits=0,i(this,h).fastStart!=="fragmented"&&(e.timeToSampleTable.push({sampleCount:1,sampleDelta:O(t.duration,e.timescale)}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:s}));e.lastSample=t;let r=!1;if(!e.currentChunk)r=!0;else{let a=t.presentationTimestamp-e.currentChunk.startTimestamp;if(i(this,h).fastStart==="fragmented"){let o=i(this,T)??i(this,S);const l=i(this,h).minFragmentDuration??1;e===o&&t.type==="key"&&a>=l&&(r=!0,m(this,me,Fe).call(this))}else r=a>=.5}r&&(e.currentChunk&&m(this,ee,de).call(this,e),e.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),e.currentChunk.samples.push(t)},We=new WeakSet,it=function(e,t,s){const r=i(this,h).firstTimestampBehavior==="strict",a=s.lastDecodeTimestamp===-1;if(r&&a&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(i(this,h).firstTimestampBehavior==="offset"||i(this,h).firstTimestampBehavior==="cross-track-offset"){s.firstDecodeTimestamp===void 0&&(s.firstDecodeTimestamp=t);let l;i(this,h).firstTimestampBehavior==="offset"?l=s.firstDecodeTimestamp:l=Math.min(i(this,T)?.firstDecodeTimestamp??1/0,i(this,S)?.firstDecodeTimestamp??1/0),t-=l,e-=l}if(t<s.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${s.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return s.lastDecodeTimestamp=t,{presentationTimestamp:e,decodeTimestamp:t}},ee=new WeakSet,de=function(e){if(i(this,h).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(e.currentChunk){if(e.finalizedChunks.push(e.currentChunk),i(this,H).push(e.currentChunk),(e.compactlyCodedChunkTable.length===0||se(e.compactlyCodedChunkTable).samplesPerChunk!==e.currentChunk.samples.length)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:e.currentChunk.samples.length}),i(this,h).fastStart==="in-memory"){e.currentChunk.offset=0;return}e.currentChunk.offset=i(this,f).pos;for(let t of e.currentChunk.samples)i(this,f).write(t.data),t.data=null;m(this,q,te).call(this)}},me=new WeakSet,Fe=function(e=!0){if(i(this,h).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[i(this,T),i(this,S)].filter(u=>u&&u.currentChunk);if(t.length===0)return;let s=ut(this,Oe)._++;if(s===1){let u=re(t,i(this,$),!0);i(this,f).writeBox(u)}let r=i(this,f).pos,a=$e(s,t);i(this,f).writeBox(a);{let u=Se(!1),g=0;for(let U of t)for(let ie of U.currentChunk.samples)g+=ie.size;let b=i(this,f).measureBox(u)+g;b>=4294967296&&(u.largeSize=!0,b=i(this,f).measureBox(u)+g),u.size=b,i(this,f).writeBox(u)}for(let u of t){u.currentChunk.offset=i(this,f).pos,u.currentChunk.moofOffset=r;for(let g of u.currentChunk.samples)i(this,f).write(g.data),g.data=null}let o=i(this,f).pos;i(this,f).seek(i(this,f).offsets.get(a));let l=$e(s,t);i(this,f).writeBox(l),i(this,f).seek(o);for(let u of t)u.finalizedChunks.push(u.currentChunk),i(this,H).push(u.currentChunk),u.currentChunk=null;e&&m(this,q,te).call(this)},q=new WeakSet,te=function(){i(this,f)instanceof ze&&i(this,f).flush()},pe=new WeakSet,Ne=function(){if(i(this,Y))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")},ft(Re)})();typeof module=="object"&&typeof module.exports=="object"&&Object.assign(module.exports,Mp4Muxer);

/* ================= 빠른 내보내기 (실시간 재생 없이 프레임을 바로 디코딩 → 그리기 → 인코딩) ================= */
let fastExp=false;const expF=new Map();
const fxYield=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0);});
const srcFile=async s=>s.file||(s._blob||(s._blob=await(await fetch(s.url)).blob()));
const mp4VCache=new WeakMap();
async function mp4Video(file){
  if(mp4VCache.has(file))return mp4VCache.get(file);
  let pos=0,moov=null;
  while(pos+8<=file.size){const d=new DataView(await file.slice(pos,pos+16).arrayBuffer());if(d.byteLength<8)break;let sz=d.getUint32(0);const ty=s4(d,4);
    if(sz===1&&d.byteLength>=16)sz=Number(d.getBigUint64(8));else if(sz===0)sz=file.size-pos;
    if(ty==='moov'){if(sz>600*1048576)throw new Error('moov too big');moov=new DataView(await file.slice(pos,pos+sz).arrayBuffer());break;}
    if(sz<8)break;pos+=sz;}
  if(!moov)throw new Error('no moov');
  const kids=(s,e)=>{const o=[];let p=s;while(p+8<=e){let sz=moov.getUint32(p),hd=8;const ty=s4(moov,p+4);if(sz===1){sz=Number(moov.getBigUint64(p+8));hd=16;}else if(sz===0)sz=e-p;if(sz<8)break;o.push({ty,s:p+hd,e:Math.min(e,p+sz)});p+=sz;}return o;};
  const find=(b,ty)=>b&&kids(b.s,b.e).find(x=>x.ty===ty);
  const root={s:moov.getUint32(0)===1?16:8,e:moov.byteLength};
  const mvhd=find(root,'mvhd'),mvts=mvhd?(moov.getUint8(mvhd.s)===1?moov.getUint32(mvhd.s+20):moov.getUint32(mvhd.s+12)):1000;
  const hx=v=>v.toString(16).padStart(2,'0'),p2=v=>String(v).padStart(2,'0');
  for(const trak of kids(root.s,root.e).filter(x=>x.ty==='trak')){
    const mdia=find(trak,'mdia'),hdlr=find(mdia,'hdlr');if(!hdlr||s4(moov,hdlr.s+8)!=='vide')continue;
    const mdhd=find(mdia,'mdhd'),ts=moov.getUint8(mdhd.s)===1?moov.getUint32(mdhd.s+20):moov.getUint32(mdhd.s+12);
    const stbl=find(find(mdia,'minf'),'stbl'),stsd=find(stbl,'stsd'),ent=kids(stsd.s+8,stsd.e)[0];if(!ent)continue;
    const w=moov.getUint16(ent.s+24),hh=moov.getUint16(ent.s+26),sub=kids(ent.s+78,ent.e);
    const cb=sub.find(x=>x.ty==='avcC'||x.ty==='hvcC'||x.ty==='vpcC');if(!cb)throw new Error('codec '+ent.ty);
    const d=new Uint8Array(moov.buffer.slice(moov.byteOffset+cb.s,moov.byteOffset+cb.e));let codec,desc=d;
    if(cb.ty==='avcC')codec='avc1.'+hx(d[1])+hx(d[2])+hx(d[3]);
    else if(cb.ty==='hvcC'){const sp=d[1]>>6,tier=(d[1]>>5)&1,idc=d[1]&31;let cf=((d[2]<<24)|(d[3]<<16)|(d[4]<<8)|d[5])>>>0,rv=0;for(let i=0;i<32;i++){rv=(rv<<1)|(cf&1);cf>>>=1;}rv>>>=0;
      const cs=[...d.subarray(6,12)];while(cs.length&&!cs[cs.length-1])cs.pop();
      codec=`${ent.ty==='hev1'?'hev1':'hvc1'}.${['','A','B','C'][sp]}${idc}.${rv.toString(16)}.${tier?'H':'L'}${d[12]}${cs.length?'.'+cs.map(x=>x.toString(16)).join('.'):'.B0'}`;}
    else{codec=`vp09.${p2(d[4])}.${p2(d[5])}.${p2(d[6]>>4)}`;desc=null;}
    const stts=find(stbl,'stts'),ctts=find(stbl,'ctts'),stss=find(stbl,'stss'),stsc=find(stbl,'stsc'),stsz=find(stbl,'stsz'),stco=find(stbl,'stco'),co64=find(stbl,'co64');
    const n=moov.getUint32(stsz.s+8),fix=moov.getUint32(stsz.s+4),size=new Uint32Array(n),off=new Float64Array(n),dts=new Float64Array(n),pts=new Float64Array(n),key=new Uint8Array(n);
    for(let i=0;i<n;i++)size[i]=fix||moov.getUint32(stsz.s+12+i*4);
    {let i=0,tt=0;const c=moov.getUint32(stts.s+4);for(let k=0;k<c&&i<n;k++){const cnt=moov.getUint32(stts.s+8+k*8),dl=moov.getUint32(stts.s+12+k*8);for(let j=0;j<cnt&&i<n;j++){dts[i++]=tt;tt+=dl;}}for(;i<n;i++)dts[i]=tt;}
    let shift=0;
    {const elst=find(find(trak,'edts'),'elst');if(elst){const v=moov.getUint8(elst.s),c=moov.getUint32(elst.s+4);let p=elst.s+8;
      for(let k=0;k<c;k++){const du=v?Number(moov.getBigUint64(p)):moov.getUint32(p),mt=v?Number(moov.getBigInt64(p+8)):moov.getInt32(p+4);p+=v?20:12;
        if(mt<0)shift+=du/mvts;else{shift-=mt/ts;break;}}}}
    for(let i=0;i<n;i++)pts[i]=dts[i];
    if(ctts){const c=moov.getUint32(ctts.s+4);let i=0;for(let k=0;k<c&&i<n;k++){const cnt=moov.getUint32(ctts.s+8+k*8),o=moov.getInt32(ctts.s+12+k*8);for(let j=0;j<cnt&&i<n;j++)pts[i++]+=o;}}
    for(let i=0;i<n;i++){pts[i]=pts[i]/ts+shift;dts[i]=dts[i]/ts+shift;}
    if(stss){const c=moov.getUint32(stss.s+4);for(let k=0;k<c;k++){const x=moov.getUint32(stss.s+8+k*4)-1;if(x>=0&&x<n)key[x]=1;}}else key.fill(1);
    {const nc=moov.getUint32((stco||co64).s+4),ne=moov.getUint32(stsc.s+4);let i=0,e=0;
      for(let c=0;c<nc&&i<n;c++){while(e+1<ne&&moov.getUint32(stsc.s+8+(e+1)*12)<=c+1)e++;const per=moov.getUint32(stsc.s+12+e*12);
        let o=stco?moov.getUint32(stco.s+8+c*4):Number(moov.getBigUint64(co64.s+8+c*8));for(let j=0;j<per&&i<n;j++){off[i]=o;o+=size[i];i++;}}}
    if(!n)throw new Error('fragmented');
    const cfg={codec,codedWidth:w,codedHeight:hh};if(desc)cfg.description=desc;
    const sup=await VideoDecoder.isConfigSupported(cfg).catch(()=>null);if(!sup||!sup.supported)throw new Error('decoder '+codec);
    const tk={cfg,n,size,off,dts,pts,key,w,h:hh};mp4VCache.set(file,tk);return tk;
  }
  throw new Error('no video track');
}
/* 디코더가 내준 프레임은 그래픽 카드의 디코더 버퍼를 그대로 가리킨다. 캔버스는 그리기를 뒤로 미루기 때문에,
   그 사이 디코더가 같은 버퍼에 다음 프레임을 써 버리면 "나중 장면이 잠깐 번쩍이는" 화면이 찍힌다(미리보기에서 고쳤던 지지직과 같은 원인).
   그래서 쓰기 전에 픽셀을 우리 메모리로 완전히 복사해 둔다. 복사가 끝난 뒤에는 디코더가 무엇을 하든 그림이 바뀌지 않는다. */
const safePool=[];
async function safeCopy(vf){
  try{if(vf.format){const buf=new Uint8Array(vf.allocationSize()),layout=await vf.copyTo(buf),r=vf.visibleRect;
      const nf=new VideoFrame(buf,{format:vf.format,codedWidth:r.width,codedHeight:r.height,displayWidth:vf.displayWidth,displayHeight:vf.displayHeight,timestamp:vf.timestamp,layout,colorSpace:vf.colorSpace&&vf.colorSpace.toJSON?vf.colorSpace.toJSON():undefined,transfer:[buf.buffer]});
      return {src:nf,w:nf.displayWidth,h:nf.displayHeight,close(){try{nf.close();}catch(e){}}};}}catch(e){}
  const c=safePool.pop()||document.createElement('canvas'),w=vf.displayWidth,hh=vf.displayHeight;if(c.width!==w||c.height!==hh){c.width=w;c.height=hh;}
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(vf,0,0,w,hh);g.getImageData(0,0,1,1);   // 읽어 보게 해서 지금 바로 그려지게 한다
  return {src:c,w,h:hh,close(){if(safePool.length<8)safePool.push(c);}};
}
/* 한 클립의 영상을 앞에서부터 차례로 디코딩해, 원하는 시각의 프레임을 내준다 */
function vidReader(tk,file,startT,endT){
  let k0=0;for(let i=0;i<tk.n;i++){if(tk.key[i]){if(tk.pts[i]<=startT+1e-4)k0=i;else if(tk.dts[i]>startT+2)break;}}
  let next=k0,done=false,flushing=false,err=null,ver=0,buf=null,bufOff=0,closed=false,lastTs=-1,safe=null,safeOf=null;const q=[],wait=[],LA=5;
  const wake=()=>{ver++;const w=wait.splice(0);for(const r of w)r();};
  const dec=new VideoDecoder({error:e=>{err=e;done=true;wake();},output:f=>{if(closed||f.timestamp<lastTs){f.close();return;}let i=q.length;while(i>0&&q[i-1].timestamp>f.timestamp)i--;q.splice(i,0,f);wake();}});
  dec.configure(tk.cfg);dec.ondequeue=wake;
  const rd=async(o,sz)=>{if(!buf||o<bufOff||o+sz>bufOff+buf.length){bufOff=o;buf=new Uint8Array(await file.slice(o,o+Math.max(sz,6*1048576)).arrayBuffer());}return buf.subarray(o-bufOff,o-bufOff+sz);};
  async function pump(){
    const v0=ver;
    if(!done&&!flushing){
      while(next<tk.n&&dec.decodeQueueSize<6&&q.length<16&&tk.dts[next]<=endT+1){const i=next++,data=await rd(tk.off[i],tk.size[i]);if(closed)return;
        dec.decode(new EncodedVideoChunk({type:tk.key[i]?'key':'delta',timestamp:Math.round(tk.pts[i]*1e6),data}));}
      if(next>=tk.n||tk.dts[next]>endT+1){flushing=true;dec.flush().then(()=>{done=true;wake();},e=>{if(!closed)err=e;done=true;wake();});}
    }
    if(ver!==v0||done)return;
    await new Promise(r=>{wait.push(r);setTimeout(r,4000);});
  }
  return {
    async at(T){const tg=T*1e6+500;
      for(let guard=0;guard<100000;guard++){if(err)throw err;
        while(q.length>=2&&q[1].timestamp<=tg)q.shift().close();
        // 순서가 뒤바뀌어 나오는 디코더에 대비해, 고를 프레임 뒤로 5장이 더 나온 뒤에야 확정한다(나온 것은 시각 순으로 정렬해 둠)
        if(q.length>LA||(done&&q.length)){const f=q[0];lastTs=f.timestamp;
          if(safeOf!==f){const n=await safeCopy(f);if(closed){n.close();return null;}if(safe)safe.close();safe=n;safeOf=f;}
          return safe;}
        if(done)return null;
        await pump();}
      return null;},
    close(){closed=true;try{dec.close();}catch(e){}for(const f of q.splice(0)){try{f.close();}catch(e){}}if(safe){safe.close();safe=null;}wake();}
  };
}
/* 직접 디코딩할 수 없는 영상(WebM·회전된 휴대폰 영상 등)은 영상 요소를 프레임마다 찾아가며 읽는다(느림) */
function elReader(s){
  const el=document.createElement('video');el.muted=true;el.preload='auto';el.playsInline=true;el.src=s.url;
  const cc=document.createElement('canvas'),g=cc.getContext('2d',{willReadFrequently:true});let have=-1;
  const ev=(n,ms)=>new Promise(r=>{const f=()=>{el.removeEventListener(n,f);r();};el.addEventListener(n,f);setTimeout(f,ms);});
  // 찾아간 뒤 실제로 화면에 올라온 프레임의 시각을 받는다(올라오기 전에 그리면 이전 프레임이 찍힌다)
  const shown=ms=>new Promise(r=>{let fin=false;const d=m=>{if(!fin){fin=true;r(m);}};if(el.requestVideoFrameCallback)el.requestVideoFrameCallback((n,m)=>d(m));setTimeout(()=>d(null),ms);});
  return {async at(T){if(el.readyState<1)await ev('loadedmetadata',8000);
      T=clamp(T,0,Math.max(0,(isFinite(el.duration)?el.duration:T+1)-.03));
      if(Math.abs(T-have)>1e-4){
        // 프레임 경계 시각을 그대로 찾아가면 반올림 때문에 앞 프레임이 잡히므로 4ms 뒤를 찾아간다
        for(let k=0;k<3;k++){const p=shown(1500);el.currentTime=T+.004+k*.004;await ev('seeked',8000);const m=await p;
          if(!m||(m.mediaTime<=T+.0125+k*.004&&m.mediaTime>T-.1))break;}
        if(el.readyState<2)await ev('loadeddata',5000);
        if(!el.videoWidth)return null;
        if(cc.width!==el.videoWidth||cc.height!==el.videoHeight){cc.width=el.videoWidth;cc.height=el.videoHeight;}
        g.drawImage(el,0,0);g.getImageData(0,0,1,1);have=T;}
      return {src:cc,w:cc.width,h:cc.height};},
    close(){try{el.removeAttribute('src');el.load();}catch(e){}}};
}
/* MKV·WebM·조각난(fragmented) MP4·회전된 휴대폰 영상은 Mediabunny(MPL-2.0)로 읽는다. 필요할 때만 내려받는다. */
let mbP=null;
function loadMB(){if(window.MB)return Promise.resolve();return mbP||(mbP=loadScript(IS_APP?'https://yoonslog.github.io/cutroom/app/mb.min.js':'mb.min.js').catch(e=>{mbP=null;throw e;}));}
const mbInputs=new Map();
async function mbInput(s){let x=mbInputs.get(s.id);if(x)return x;await loadMB();const file=await srcFile(s);
  const input=new MB.Input({source:new MB.BlobSource(file),formats:[MB.MP4,MB.QTFF,MB.MATROSKA,MB.WEBM]});x={input,vt:await input.getPrimaryVideoTrack(),at:await input.getPrimaryAudioTrack()};mbInputs.set(s.id,x);return x;}
async function mbReader(s,startT,endT){
  const x=await mbInput(s);if(!x.vt||!(await x.vt.canDecode()))throw new Error('mb video');
  const first=await x.vt.getFirstTimestamp().catch(()=>0)||0;   // 영상 요소의 시간은 0부터 시작하므로 파일의 첫 시각만큼 맞춘다
  const it=new MB.VideoSampleSink(x.vt).samples(Math.max(0,startT+first-.001),endT+first+1);
  let cur=null,nxt=null,done=false,vf=null,rc=null;
  const show=async()=>{if(!cur)return null;if(!vf){const raw=cur.toVideoFrame();try{vf=await safeCopy(raw);}finally{try{raw.close();}catch(e){}}
      if(cur.rotation){rc=rc||document.createElement('canvas');const w=cur.displayWidth,hh=cur.displayHeight;if(rc.width!==w||rc.height!==hh){rc.width=w;rc.height=hh;}
        const g=rc.getContext('2d',{willReadFrequently:true});g.save();g.translate(w/2,hh/2);g.rotate(cur.rotation*Math.PI/180);g.drawImage(vf.src,-vf.w/2,-vf.h/2);g.restore();}}
    return {src:cur.rotation?rc:vf.src,w:cur.displayWidth,h:cur.displayHeight};};
  const drop=()=>{if(vf){vf.close();vf=null;}if(cur){try{cur.close();}catch(e){}cur=null;}};
  return {mb:true,async at(T){T+=first;
      if(!cur&&!done){const r=await it.next();if(r.done)done=true;else cur=r.value;}
      while(!done){if(!nxt){const r=await it.next();if(r.done){done=true;break;}nxt=r.value;}
        if(nxt.timestamp<=T+5e-4){drop();cur=nxt;nxt=null;}else break;}
      return show();},
    close(){drop();if(nxt){try{nxt.close();}catch(e){}nxt=null;}try{it.return();}catch(e){}}};
}
async function mbPcm(s,t0,t1){
  const x=await mbInput(s);if(!x.at||!(await x.at.canDecode()))return null;
  const first=await x.at.getFirstTimestamp().catch(()=>0)||0;let sr=0,chs=null;
  for await(const a of new MB.AudioSampleSink(x.at).samples(Math.max(0,t0+first),t1+first+.05)){try{
    if(!chs){sr=a.sampleRate;const len=Math.ceil((t1-t0)*sr)+2;chs=[];for(let c=0;c<Math.min(2,a.numberOfChannels);c++)chs.push(new Float32Array(len));}
    const nf=a.numberOfFrames,base=Math.round((a.timestamp-first-t0)*sr),tmp=new Float32Array(nf);
    for(let c=0;c<chs.length;c++){a.copyTo(tmp,{planeIndex:c,format:'f32-planar'});const o=chs[c],i0=Math.max(0,-base),i1=Math.min(nf,o.length-base);if(i1>i0)o.set(tmp.subarray(i0,i1),base+i0);}
  }finally{a.close();}}
  return chs?{sr,chs,t0}:null;
}
/* 내보낼 파일을 먼저 정하고, 만들어지는 대로 그 파일에 바로 쓴다(끝난 뒤 다시 복사하지 않는다) */
async function pickSink(name,ext,mime){
  const fname=name+'.'+ext;
  if(window.showSaveFilePicker){
    try{const hd=await window.showSaveFilePicker({suggestedName:fname,types:[{description:ext.toUpperCase()+' 파일',accept:{[mime]:['.'+ext]}}]});
      const w=await hd.createWritable();let chain=Promise.resolve(),err=null;
      return {seq:false,label:hd.name,write(d,pos){const c=d.slice();chain=chain.then(()=>err?0:w.write({type:'write',position:pos,data:c})).catch(e=>{err=err||e;});},
        wait:()=>chain,async done(){await chain;if(err)throw err;await w.close();try{return await hd.getFile();}catch(e){return null;}},async abort(){try{await chain;}catch(e){}try{await w.abort();}catch(e){}}};
    }catch(e){if(e&&e.name==='AbortError')return null;}
  }
  if(window.Neutralino&&Neutralino.os){
    let p=null;try{p=await Neutralino.os.showSaveDialog('저장할 위치',{defaultPath:fname,filters:[{name:ext.toUpperCase(),extensions:[ext]}]});}catch(e){p=null;}
    if(!p)return null;if(!p.toLowerCase().endsWith('.'+ext))p+='.'+ext;
    await Neutralino.filesystem.writeBinaryFile(p,new ArrayBuffer(0));let chain=Promise.resolve(),err=null,size=0;
    return {seq:true,label:p,write(d,pos){if(pos!==size){err=err||new Error('순서가 어긋난 쓰기');return;}size+=d.length;const c=d.slice();
        chain=chain.then(()=>err?0:Neutralino.filesystem.appendBinaryFile(p,c.buffer)).catch(e=>{err=err||e;});},
      wait:()=>chain,async done(){await chain;if(err)throw err;const st=await Neutralino.filesystem.getStats(p);if(st.size!==size)throw new Error('디스크에 다 쓰지 못했습니다 ('+st.size+'/'+size+')');return null;},
      async abort(){try{await chain;}catch(e){}try{await(Neutralino.filesystem.remove||Neutralino.filesystem.removeFile)(p);}catch(e){}}};
  }
  return {mem:true};
}
/* ---- 소리: 필요한 구간만 원본 음질로 풀어낸다 ---- */
const expAC={tk:new Map(),full:new Map(),noMb:new Set()};
async function pcmRange(s,t0,t1){
  t0=Math.max(0,t0);const file=await srcFile(s);
  let tk=expAC.tk.get(s.id);
  if(tk===undefined){tk=null;try{if(typeof AudioDecoder!=='undefined'){const x=await mp4Audio(file),cfg={codec:x.codec,sampleRate:x.sr,numberOfChannels:x.ch};if(x.asc)cfg.description=x.asc;
      const sup=await AudioDecoder.isConfigSupported(cfg);if(sup&&sup.supported&&x.n>0){x.cfg=cfg;tk=x;}}}catch(e){tk=null;}expAC.tk.set(s.id,tk);}
  if(tk){
    let sr=0,chs=null,err=null;
    const dec=new AudioDecoder({error:e=>{err=e;},output:ad=>{try{
      if(!chs){sr=ad.sampleRate;const len=Math.ceil((t1-t0)*sr)+2;chs=[];for(let c=0;c<Math.min(2,ad.numberOfChannels);c++)chs.push(new Float32Array(len));}
      const nf=ad.numberOfFrames,base=Math.round((ad.timestamp/1e6-t0)*sr),tmp=new Float32Array(nf);
      for(let c=0;c<chs.length;c++){ad.copyTo(tmp,{planeIndex:c,format:'f32-planar'});const o=chs[c],a=Math.max(0,-base),b=Math.min(nf,o.length-base);if(b>a)o.set(tmp.subarray(a,b),base+a);}
    }catch(e){err=err||e;}finally{ad.close();}}});
    dec.configure(tk.cfg);
    let lo=0,hi=tk.n;while(lo<hi){const m=(lo+hi)>>1;if(tk.time[m]<t0)lo=m+1;else hi=m;}
    for(let i=Math.max(0,lo-4);i<tk.n&&tk.time[i]<t1+.1;){
      if(err)break;
      let j=i,bytes=0;while(j<tk.n&&tk.time[j]<t1+.1&&j-i<600&&(j===i||tk.off[j]===tk.off[j-1]+tk.size[j-1])&&bytes<4e6){bytes+=tk.size[j];j++;}
      const b=new Uint8Array(await file.slice(tk.off[i],tk.off[i]+bytes).arrayBuffer());let p=0;
      for(let k=i;k<j;k++){dec.decode(new EncodedAudioChunk({type:'key',timestamp:Math.round(tk.time[k]*1e6),duration:Math.round((tk.time[k+1]-tk.time[k])*1e6),data:b.subarray(p,p+tk.size[k])}));p+=tk.size[k];}
      i=j;}
    try{await dec.flush();dec.close();}catch(e){err=err||e;}
    if(!err&&chs)return {sr,chs,t0};
    if(!chs&&!err)return null;
    expAC.tk.set(s.id,null);
  }
  if(!expAC.noMb.has(s.id)){try{const r=await mbPcm(s,t0,t1);if(r)return r;expAC.noMb.add(s.id);}catch(e){expAC.noMb.add(s.id);}}
  let fb=expAC.full.get(s.id);
  if(fb===undefined){fb=null;if(file.size<=900*1048576){try{fb=await actx.decodeAudioData(await file.arrayBuffer());}catch(e){fb=null;}}expAC.full.set(s.id,fb);}
  if(!fb)return null;
  const a=Math.min(fb.length,Math.floor(t0*fb.sampleRate)),b=Math.min(fb.length,Math.ceil(t1*fb.sampleRate)+2);if(b<=a)return null;
  const chs=[];for(let c=0;c<Math.min(2,fb.numberOfChannels);c++)chs.push(fb.getChannelData(c).subarray(a,b));
  return {sr:fb.sampleRate,chs,t0:a/fb.sampleRate};
}
/* 타임라인의 소리를 30초씩 실시간보다 훨씬 빠르게 섞는다. 울림 꼬리가 끊기지 않게 구간 앞 6초를 겹쳐서 계산한다. */
async function renderAudio(SR,onChunk,onProg,alive){
  const CH=30,PRE=6,anySolo=P.solo&&AT.some(a=>P.solo[a]);let silent=0;
  const list=P.clips.filter(c=>hasAudio(c)&&!c.mute&&!P.off[c.tr]&&!(anySolo&&c.kind==='audio'&&!P.solo[c.tr])&&S[c.src]&&!S[c.src].offline&&(S[c.src].file||S[c.src].url));
  for(let a=0;a<total;a+=CH){
    if(!alive())return;
    const b=Math.min(total,a+CH),a0=Math.max(0,a-PRE),len=Math.max(1,Math.ceil((b-a0)*SR));
    const oc0=new OfflineAudioContext(2,len,SR);
    for(const c of list){
      const s=Math.max(c.start,a0),e=Math.min(end(c),b);if(e-s<.005)continue;
      const sA=c.in+(s-c.start)*c.speed,sB=c.in+(e-c.start)*c.speed;
      let r=null;try{r=await pcmRange(S[c.src],sA-.05,sB+.05);}catch(er){r=null;}
      if(!r){silent++;continue;}
      const ab=oc0.createBuffer(r.chs.length,r.chs[0].length,r.sr);r.chs.forEach((d,i)=>ab.copyToChannel(d,i));
      const n=oc0.createBufferSource();n.buffer=ab;n.playbackRate.value=c.speed;
      const hp=oc0.createBiquadFilter();hp.type='highpass';hp.frequency.value=c.dn?170:10;
      const g=oc0.createGain(),dry=oc0.createGain();n.connect(hp);hp.connect(dry);dry.connect(g);
      const rv=(c.rev||0)/100,ec=(c.echo||0)/100;dry.gain.value=1-rv*.35;
      if(rv>0&&impulse(c.revSize||'hall').sampleRate===SR){const cv2=oc0.createConvolver(),wet=oc0.createGain();cv2.buffer=impulse(c.revSize||'hall');wet.gain.value=rv*1.4;hp.connect(cv2);cv2.connect(wet);wet.connect(g);}
      if(ec>0){const dl=oc0.createDelay(3),fb=oc0.createGain(),ew=oc0.createGain();dl.delayTime.value=clamp(c.echoT||.3,.05,2);fb.gain.value=clamp((c.echoFb==null?40:c.echoFb)/100,0,.85);ew.gain.value=ec*.8;
        hp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(ew);ew.connect(g);}
      g.connect(oc0.destination);
      const d=dur(c),m=Math.max(2,Math.ceil((e-s)/.02)+1),cu=new Float32Array(m);
      for(let i=0;i<m;i++){const tt=s+(e-s)*i/(m-1),u=tt-c.start;let v=val(c,'vol',u)/100*fadeK(u,d,c.afi||0,c.afo||0);if(c.duck)v*=duckK(c,tt);cu[i]=Math.max(0,v);}
      g.gain.setValueAtTime(cu[0],0);try{g.gain.setValueCurveAtTime(cu,s-a0,Math.max(.001,e-s-.0005));}catch(er){g.gain.value=cu[0];}
      n.start(s-a0,Math.max(0,sA-r.t0),Math.max(.001,sB-sA));
    }
    const out=await oc0.startRendering(),o=Math.round((a-a0)*SR),cnt=Math.max(0,Math.min(out.length-o,Math.round((b-a)*SR)));
    await onChunk([out.getChannelData(0).subarray(o,o+cnt),out.getChannelData(1).subarray(o,o+cnt)],Math.round(a*SR));
    if(onProg)onProg(b/total);await fxYield();
  }
  return silent;
}
function wavBlob(parts,SR,frames){
  const hd=new DataView(new ArrayBuffer(44)),ws=(o,s)=>{for(let i=0;i<s.length;i++)hd.setUint8(o+i,s.charCodeAt(i));},bytes=frames*4;
  ws(0,'RIFF');hd.setUint32(4,36+bytes,true);ws(8,'WAVE');ws(12,'fmt ');hd.setUint32(16,16,true);hd.setUint16(20,1,true);hd.setUint16(22,2,true);
  hd.setUint32(24,SR,true);hd.setUint32(28,SR*4,true);hd.setUint16(32,4,true);hd.setUint16(34,16,true);ws(36,'data');hd.setUint32(40,bytes,true);
  return new Blob([hd,...parts],{type:'audio/wav'});
}
async function encProbe(cfg){
  try{let ok=0,bad=0;const e=new VideoEncoder({error:()=>{bad=1;},output:()=>{ok++;}});e.configure(cfg);
    const c=document.createElement('canvas');c.width=cfg.width;c.height=cfg.height;const g=c.getContext('2d');
    for(let i=0;i<4;i++){g.fillStyle=`hsl(${i*80},60%,50%)`;g.fillRect(0,0,c.width,c.height);const f=new VideoFrame(c,{timestamp:i*33333});e.encode(f,{keyFrame:i===0});f.close();}
    await Promise.race([e.flush(),new Promise(r=>setTimeout(r,4000))]);try{e.close();}catch(x){}return !bad&&ok>=4;}catch(e){return false;}
}
async function fastCaps(w,hh,fps,bps){
  const o={video:null,hw:null,sw:null,aac:false,opus:false};
  if(typeof VideoEncoder!=='undefined'&&typeof VideoFrame!=='undefined'&&window.Mp4Muxer){
    // 4K 60fps는 H.264 5.2 등급이 필요하다(5.1은 4K 30fps까지)
    const big=w*hh*fps>2.55e8,A={avc:{format:'avc'}};
    for(const[codec,mux,extra]of [...(big?[['avc1.640034','avc',A],['avc1.64003c','avc',A]]:[]),['avc1.640033','avc',{avc:{format:'avc'}}],['avc1.64002a','avc',{avc:{format:'avc'}}],['avc1.4d0033','avc',{avc:{format:'avc'}}],['avc1.42003e','avc',{avc:{format:'avc'}}],['avc1.42001f','avc',{avc:{format:'avc'}}],['hvc1.1.6.L153.B0','hevc',{hevc:{format:'hevc'}}],[big?'vp09.00.52.08':w*hh>3e6?'vp09.00.51.08':'vp09.00.40.08','vp9',{}]]){
      const cfg=Object.assign({codec,width:w&~1,height:hh&~1,bitrate:bps,framerate:fps,latencyMode:'quality'},extra);
      // 그래픽 카드 인코더가 있으면 그것부터 쓴다(가장 빠름). 없거나 실패하면 CPU 인코더.
      try{const hw=Object.assign({},cfg,{hardwareAcceleration:'prefer-hardware'});const s=await VideoEncoder.isConfigSupported(hw);if(s&&s.supported&&!o.hw)o.hw={cfg:hw,mux,hw:true};}catch(e){}
      try{const s=await VideoEncoder.isConfigSupported(cfg);if(s&&s.supported){o.sw={cfg,mux};break;}}catch(e){}}
    o.video=o.hw||o.sw||null;}
  if(typeof AudioEncoder!=='undefined'){
    try{o.aac=!!(await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000})).supported;}catch(e){}
    try{o.opus=!!(await AudioEncoder.isConfigSupported({codec:'opus',sampleRate:48000,numberOfChannels:2,bitrate:160000})).supported;}catch(e){}}
  return o;
}
/* kind: 'mp4'(영상+소리) | 'm4a' | 'wav' */
async function fastExport(kind,bps,caps,sink){
  sink=sink||{mem:true};const dim=[W,H,P.fps,expPrev];const diag={enc:'',wc:0,mb:0,el:0};
  const SR=actx&&(actx.sampleRate===44100||actx.sampleRate===48000)?actx.sampleRate:48000,fps=P.fps,t0=t,began=performance.now();let stage='소리 섞는 중',prog=0,spd=0;
  wake();setPlaying(false);exporting=true;fastExp=true;expCancel=false;for(const[,m]of els){try{m.el.pause();}catch(e){}}
  const alive=()=>!expCancel;
  modal(b=>{
    b.append(h('h3',null,'내보내는 중…'));const bar=h('div','bar'),i=h('i');bar.append(i);b.append(bar);
    const p=h('p','hint num','0%');b.append(p);const a=h('div','acts'),c=h('button',null,'중단');c.onclick=()=>{expCancel=true;c.disabled=true;};a.append(c);b.append(a);
    progTimer=setInterval(()=>{i.style.width=(prog*100)+'%';const el=(performance.now()-began)/1000,left=prog>.03?el*(1-prog)/prog:0;
      p.textContent=`${Math.round(prog*100)}% · ${stage}`+(spd?` · 실시간의 ${spd.toFixed(1)}배 속도`:'')+(left>1?` · 남은 시간 약 ${left>90?Math.round(left/60)+'분':Math.round(left)+'초'}`:'');},200);
  });
  const readers=new Map();let enc=null,aenc=null,encErr=null;
  const cleanup=()=>{clearInterval(progTimer);for(const[,r]of readers){try{r.close();}catch(e){}}readers.clear();expF.clear();expAC.tk.clear();expAC.full.clear();expAC.noMb.clear();for(const[,x]of mbInputs){try{x.input.dispose();}catch(e){}}mbInputs.clear();
    try{enc&&enc.state!=='closed'&&enc.close();}catch(e){}try{aenc&&aenc.state!=='closed'&&aenc.close();}catch(e){}
    fastExp=false;exporting=false;expQ=false;applySize();t=Math.min(t0,total);seekGen++;};
  try{
    let blob=null,ext=kind,silent=0,outSize=0;
    const quit=async()=>{cleanup();closeModal();if(!sink.mem)await sink.abort();};
    if(kind==='wav'){
      // 길이를 미리 알기 때문에 머리말을 먼저 쓰고 소리를 이어 붙인다
      const parts=[],NF=Math.max(1,Math.round(total*SR));let frames=0,wpos=0;
      const put=b=>{if(sink.mem)parts.push(new Blob([b]));else{sink.write(b,wpos);wpos+=b.length;}};
      if(!sink.mem)put(new Uint8Array(await wavBlob([],SR,NF).arrayBuffer()));
      silent=await renderAudio(SR,async([L,R])=>{const n=Math.min(L.length,NF-frames);if(n<=0)return;const o=new Int16Array(n*2);for(let i=0;i<n;i++){const l=clamp(L[i],-1,1),r=clamp(R[i],-1,1);o[i*2]=l<0?l*32768:l*32767;o[i*2+1]=r<0?r*32768:r*32767;}put(new Uint8Array(o.buffer));frames+=n;if(!sink.mem)await sink.wait();},x=>{prog=x;spd=x*total/((performance.now()-began)/1000);},alive);
      if(expCancel){await quit();return;}
      if(frames<NF)put(new Uint8Array((NF-frames)*4));
      if(sink.mem)blob=wavBlob(parts,SR,NF);else outSize=wpos;
    }else{
      const parts=[],patches=[];let size=0;
      const target=new Mp4Muxer.StreamTarget({chunked:true,chunkSize:8*1048576,onData:(data,pos)=>{outSize=Math.max(outSize,pos+data.length);
        if(!sink.mem){sink.write(data,pos);return;}
        if(pos===size){parts.push(new Blob([data]));size+=data.length;}else patches.push([pos,data.slice()]);}});
      const acodec=caps.aac?'aac':'opus',hasA=kind==='m4a'||caps.aac||caps.opus;
      const mo={target,fastStart:sink.seq?'fragmented':false,firstTimestampBehavior:'offset'};
      if(kind==='mp4')mo.video={codec:caps.video.mux,width:caps.video.cfg.width,height:caps.video.cfg.height,frameRate:fps};
      if(hasA)mo.audio={codec:acodec,numberOfChannels:2,sampleRate:SR};
      const mux=new Mp4Muxer.Muxer(mo);
      if(hasA){
        aenc=new AudioEncoder({error:e=>{encErr=e;},output:(ch,meta)=>mux.addAudioChunk(ch,meta)});
        aenc.configure(caps.aac?{codec:'mp4a.40.2',sampleRate:SR,numberOfChannels:2,bitrate:192000}:{codec:'opus',sampleRate:SR,numberOfChannels:2,bitrate:160000});
        const aW=kind==='mp4'?.12:1;
        silent=await renderAudio(SR,async([L,R],at)=>{const STEP=SR;
          for(let o=0;o<L.length;o+=STEP){const n=Math.min(STEP,L.length-o),d=new Float32Array(n*2);d.set(L.subarray(o,o+n),0);d.set(R.subarray(o,o+n),n);
            const ad=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round((at+o)/SR*1e6),data:d});aenc.encode(ad);ad.close();}
          while(aenc.encodeQueueSize>40)await fxYield();if(!sink.mem)await sink.wait();},x=>{prog=x*aW;if(kind!=='mp4')spd=x*total/((performance.now()-began)/1000);},alive);
        if(expCancel){await quit();return;}
        await aenc.flush();if(encErr)throw encErr;
      }
      if(kind==='mp4'){
        stage='영상 만드는 중';const p0=hasA?.12:0,N=Math.max(1,Math.round(total*fps)),vt0=performance.now();
        enc=new VideoEncoder({error:e=>{encErr=e;},output:(ch,meta)=>mux.addVideoChunk(ch,meta)});enc.configure(caps.video.cfg);
        const ew=caps.video.cfg.width,eh=caps.video.cfg.height,bad=new Set(),bad2=new Set();diag.enc=caps.video.hw?'그래픽 카드':'CPU';
        // 읽는 방법 3단계: ① MP4·MOV 직접 디코딩 → ② Mediabunny(MKV·WebM·조각난 MP4·회전 영상) → ③ 영상 요소를 프레임마다 찾아가기(느림)
        const reader=async c=>{let r=readers.get(c.id);if(r)return r;const s=S[c.src];
          if(!bad.has(c.src)){try{const f=await srcFile(s),tk=await mp4Video(f);r=vidReader(tk,f,c.in,c.out);r.wc=true;diag.wc++;}catch(e){bad.add(c.src);r=null;}}
          if(!r&&!bad2.has(c.src)){try{r=await mbReader(s,c.in,c.out);diag.mb++;}catch(e){bad2.add(c.src);r=null;}}
          if(!r){r=elReader(s);diag.el++;stage='영상 만드는 중 (바로 읽을 수 없는 형식이 있어 느립니다)';}readers.set(c.id,r);return r;};
        const grab=async(c,st)=>{const s=S[c.src];if(!s||s.offline||!s.url)return;let f=null;
          for(let tries=0;tries<3;tries++){const r=await reader(c);
            try{f=await r.at(st);}catch(e){f=null;}
            const wrong=!f||(r.wc&&s.w&&s.h&&Math.abs(f.w/f.h-s.w/s.h)>.02);   // 회전 정보가 있는 영상은 ①에서 모양이 다르게 나온다 → 다음 단계로
            if(!wrong||(!r.wc&&!r.mb))break;
            r.close();readers.delete(c.id);(r.wc?bad:bad2).add(c.src);f=null;}
          if(f)expF.set(c.id,f);};
        let lastUi=performance.now();
        for(let i=0;i<N;i++){
          if(expCancel){await quit();return;}if(encErr)throw encErr;
          const tt=Math.min(i/fps,Math.max(0,total-.001));t=tt;
          for(const tr of VT){if(P.off[tr])continue;const c=clipAt(tr,tt);if(!c||c.kind!=='video')continue;const u=tt-c.start;
            await grab(c,c.in+u*c.speed);
            if(c.tin&&u<c.tin.dur&&HOLD_OK.has(c.tin.type)){const pv=prevTouch(c);if(pv&&pv.kind==='video')await grab(pv,pv.in+(dur(pv)-.02)*pv.speed);}}
          draw();
          const vf=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps),visibleRect:{x:0,y:0,width:ew,height:eh}});
          enc.encode(vf,{keyFrame:i%Math.max(1,Math.round(fps*2))===0});vf.close();
          while(enc.encodeQueueSize>4&&!encErr)await new Promise(r=>{enc.addEventListener('dequeue',r,{once:true});setTimeout(r,200);});
          if(!sink.mem&&i%15===0)await sink.wait();
          if(i%30===0)for(const[id,r]of readers){const c=byId(id);if(!c||end(c)<tt-4){r.close();readers.delete(id);expF.delete(id);}}
          const now=performance.now();
          if(now-lastUi>120){lastUi=now;prog=p0+(1-p0)*(i+1)/N;spd=((i+1)/fps)/((now-vt0)/1000);updPlayhead();await fxYield();}
        }
        await enc.flush();if(encErr)throw encErr;
      }
      mux.finalize();
      if(sink.mem){blob=new Blob(parts,{type:kind==='mp4'?'video/mp4':'audio/mp4'});
        for(const[pos,data]of patches)blob=new Blob([blob.slice(0,pos),data,blob.slice(pos+data.length)],{type:blob.type});}
    }
    let saved=null;
    if(!sink.mem){stage='파일 마무리 중';saved=await sink.done();}
    const took=(performance.now()-began)/1000;
    cleanup();
    expMime={ext,fast:true,took,silent,diag,dim:dim[0]+'×'+dim[1],saved:sink.mem?null:sink.label,size:sink.mem?blob.size:outSize};
    if(expUrl)URL.revokeObjectURL(expUrl);expUrl=null;expBlob=sink.mem?blob:saved;if(expBlob)expUrl=URL.createObjectURL(expBlob);showResult();
  }catch(e){
    cleanup();closeModal();console.error(e);
    if(kind==='mp4'&&caps.video&&caps.video.hw&&caps.sw&&!expCancel&&sink.mem){caps.video=caps.sw;caps.hw=null;toast('그래픽 카드 인코더가 실패해 CPU 인코더로 다시 만듭니다.');[W,H,P.fps,expPrev]=dim;expQ=true;applySize();return fastExport(kind,bps,caps,sink);}
    if(!sink.mem)await sink.abort();
    toast('빠른 내보내기에 실패했습니다 ('+String(e&&e.message||e).slice(0,80)+'). 형식에서 "실시간 녹화"를 골라 다시 해 보세요.');
  }
}
async function downloadApp(){
  if(IS_APP){toast('지금 PC 앱을 쓰고 있습니다.');return;}
  toast('앱 파일을 준비하는 중…');
  try{const r=await fetch('/_blob/7365e2285649b4c4d410e01f1e0e530d');if(!r.ok)throw 0;const b=await r.blob();
    await saveBlob(b,'CutRoom-Windows.zip');
    modal(x=>{x.append(h('h3',null,'Windows 앱 설치'));const ol=h('ol');
      ['받은 CutRoom-Windows.zip 파일의 압축을 풉니다.','폴더 안의 CutRoom.exe를 두 번 눌러 실행합니다. 설치 과정은 없습니다.',
       '"Windows의 PC 보호" 창이 뜨면 "추가 정보" → "실행"을 누르세요. 서명되지 않은 개인 제작 앱이라 나오는 경고입니다.',
       'Windows 10/11에 기본으로 들어 있는 Edge WebView2로 돌아갑니다. 작품은 그 컴퓨터에 저장되고, 공동 작업은 웹 사이트에서만 됩니다.'].forEach(s=>ol.append(h('li',null,s)));
      x.append(ol);const a=h('div','acts'),c=h('button','primary','확인');c.onclick=closeModal;a.append(c);x.append(a);});}
  catch(e){toast('앱 파일을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.');}
}

/* ================= 대화 상자 · 단축키 ================= */
/* 단축키: 모든 동작에 이름이 있고, 눌러서 바꿀 수 있다 */
const ACTIONS=[
  ['play','재생 / 일시정지',['Space'],()=>setPlaying(!playing)],
  ['shuttleL','거꾸로 재생 (거듭 누르면 배속)',['J'],()=>setPlaying(true,playing&&rate<0?Math.max(-8,rate*2):-1)],
  ['stop','정지',['K'],()=>setPlaying(false)],
  ['shuttleR','앞으로 재생 (거듭 누르면 배속)',['L'],()=>setPlaying(true,playing&&rate>0?Math.min(8,rate*2):1)],
  ['prevF','1프레임 뒤로',['ArrowLeft'],()=>{setPlaying(false);seek(t-1/P.fps);}],
  ['nextF','1프레임 앞으로',['ArrowRight'],()=>{setPlaying(false);seek(t+1/P.fps);}],
  ['prev5','5프레임 뒤로',['Shift+ArrowLeft'],()=>{setPlaying(false);seek(t-5/P.fps);}],
  ['next5','5프레임 앞으로',['Shift+ArrowRight'],()=>{setPlaying(false);seek(t+5/P.fps);}],
  ['prevEdit','이전 편집점으로',['ArrowUp'],()=>jumpEdit(-1)],
  ['nextEdit','다음 편집점으로',['ArrowDown'],()=>jumpEdit(1)],
  ['toStart','처음으로',['Home'],()=>seek(0)],
  ['toEnd','끝으로',['End'],()=>seek(total)],
  ['fit','타임라인 전체 보기',['Backslash'],()=>fitZoom()],
  ['zoomIn','타임라인 확대',['Equal'],()=>setZoom(pps*1.3)],
  ['zoomOut','타임라인 축소',['Minus'],()=>setZoom(pps/1.3)],
  ['toolV','선택 도구',['V'],()=>setTool('V')],
  ['toolA','트랙 선택 도구',['A'],()=>setTool('A')],
  ['toolB','잔물결 편집 도구',['B'],()=>setTool('B')],
  ['toolC','자르기 도구',['C'],()=>setTool('C')],
  ['toolT','문자 도구',['T'],()=>setTool('T')],
  ['cutE','재생 헤드에서 트랙 자르기',['E','Ctrl+K'],()=>cutAtPlayhead()],
  ['rippleHead','재생 헤드 앞부분 자르고 당기기',['Q'],()=>rippleTrim(true)],
  ['rippleTail','재생 헤드 뒷부분 자르고 당기기',['W'],()=>rippleTrim(false)],
  ['del','삭제 (빈 공간 남김)',['Delete','Backspace'],()=>delSelected(false)],
  ['rippleDel','잔물결 삭제 (빈 공간 당김)',['Shift+Delete','Shift+Backspace'],()=>delSelected(true)],
  ['copy','복사',['Ctrl+C'],()=>copyClips()],
  ['cut','잘라내기',['Ctrl+X'],()=>cutClips()],
  ['paste','붙여넣기 (재생 헤드 위치)',['Ctrl+V'],()=>pasteClips()],
  ['dup','복제 (복사해서 바로 뒤에 붙여넣기)',['Ctrl+D'],()=>dupClips()],
  ['selAll','모두 선택',['Ctrl+A'],()=>{selIds=new Set(P.clips.map(c=>c.id));selId=[...selIds][0]||null;refresh(true);}],
  ['deselect','선택 해제',['Ctrl+Shift+A'],()=>{selectOnly(null);refresh(true);}],
  ['undo','실행 취소',['Ctrl+Z'],()=>undo()],
  ['redo','다시 실행',['Ctrl+Shift+Z','Ctrl+Y'],()=>redo()],
  ['link','연결 / 연결 해제',['Ctrl+L'],()=>toggleLink()],
  ['detach','오디오 분리',[],()=>detachAudio(byId(selId))],
  ['speed','속도 / 지속 시간',['Ctrl+R'],()=>speedDialog()],
  ['trans','기본 전환(교차 디졸브) 넣기',['Ctrl+Shift+D'],()=>applyTransition('dissolve','in')],
  ['snap','스냅 켜기 / 끄기',['S'],()=>toggleSnap()],
  ['marker','재생 헤드에 마커 추가',['M'],()=>{pushHistory();P.marks=(P.marks||[]).filter(m=>Math.abs(m.t-t)>.02);P.marks.push({t:+t.toFixed(3)});renderTimeline();toast('마커를 넣었습니다. 두 번 누르면 지워집니다.');}],
  ['prevMark','이전 마커로',['Shift+M'],()=>{const m=(P.marks||[]).map(x=>x.t).filter(x=>x<t-1e-3).sort((a,b)=>b-a)[0];if(m!=null)seek(m);}],
  ['addText','자막 추가',['Ctrl+T'],()=>addTextAt()],
  ['editText','선택한 자막을 화면에서 고치기',['Enter'],()=>{const c=byId(selId);if(c&&c.kind==='text')editOnCanvas(c.id);}],
  ['saveAnim','선택한 클립의 애니메이션 저장',[],()=>saveAnimPreset()],
  ['props','속성 보기',['Alt+Enter'],()=>showProps(byId(selId))],
  ['markIn','소스 모니터: 시작 표시',['I'],()=>srcMark('i')],
  ['markOut','소스 모니터: 끝 표시',['O'],()=>srcMark('o')],
  ['insert','소스 모니터: 삽입',['Comma'],()=>{if(srcId)addFromSource(srcId,'insert');}],
  ['overwrite','소스 모니터: 덮어쓰기',['Period'],()=>{if(srcId)addFromSource(srcId,'over');}],
  ['tabFx','효과 컨트롤 열기',['Shift+5'],()=>{topTab='fx';renderPanels();}],
  ['tabGfx','기본 그래픽 열기',[],()=>{topTab='gfx';renderPanels();}],
  ['tabLum','Lumetri 색상 열기',[],()=>{topTab='lum';renderPanels();}],
  ['tabSnd','기본 사운드 열기',[],()=>{topTab='snd';renderPanels();}],
  ['save','저장',['Ctrl+S'],()=>{saveNow(true);toast('저장했습니다.');}],
  ['import','가져오기',['Ctrl+I'],()=>pickFiles()],
  ['export','내보내기',['Ctrl+M'],()=>openExport()],
  ['home','첫 화면으로',[],()=>goHome()],
  ['keys','단축키 설정 열기',['Ctrl+Slash'],()=>showKeys()]];
const ACT={};for(const[id,n,k,fn]of ACTIONS)ACT[id]={id,n,def:k,fn};
let KEYMAP={},KEYLOOK={};
function loadKeys(){const o=lsGet('cutroom.keys',{});KEYMAP={};for(const a of ACTIONS)KEYMAP[a[0]]=Array.isArray(o[a[0]])?o[a[0]]:[...a[2]];rebuildKeys();}
function rebuildKeys(){KEYLOOK={};for(const[id,ks]of Object.entries(KEYMAP))for(const k of ks)KEYLOOK[k]=id;}
function saveKeys(){lsSet('cutroom.keys',KEYMAP);rebuildKeys();}
const getKeys=id=>KEYMAP[id]||[];
const KLAB={Space:'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Equal:'+',Minus:'-',Backslash:'\\',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backquote:'`',Enter:'Enter',Delete:'Delete',Backspace:'Backspace',Escape:'Esc'};
const keyLabel=k=>k.split('+').map(p=>KLAB[p]||p).join('+');
const kl=id=>{const k=getKeys(id)[0];return k?keyLabel(k):'';};
function comboOf(e){
  const c=e.code;if(!c||/^(Control|Shift|Alt|Meta)/.test(c))return null;
  let n=c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c.startsWith('Numpad')&&/\d$/.test(c)?c.slice(6):
    c==='NumpadAdd'?'Equal':c==='NumpadSubtract'?'Minus':c==='NumpadEnter'?'Enter':(c==='IntlBackslash'||c==='IntlYen')?'Backslash':c;
  return (e.ctrlKey||e.metaKey?'Ctrl+':'')+(e.altKey?'Alt+':'')+(e.shiftKey?'Shift+':'')+n;
}
loadKeys();
let capturing=null,keyQ='';
function showKeys(){
  modal(b=>{
    $('box').style.width='min(720px,100%)';
    b.append(h('h3',null,'⌨ 단축키 설정'));
    b.append(h('p','hint','오른쪽의 ＋를 누른 뒤 원하는 키를 누르면 지정됩니다. 지정된 키를 누르면 지워집니다. 다른 동작에 쓰던 키는 그쪽에서 자동으로 빠집니다. 한/영 상태와 상관없이 작동하고, Mac에서는 Ctrl 대신 Cmd입니다.'));
    const q=h('input');q.type='text';q.placeholder='동작 검색 (예: 자르기)';q.value=keyQ;q.style.width='100%';q.oninput=()=>{keyQ=q.value;draw();};b.append(q);
    const list=h('div');list.id='keyList';b.append(list);
    const fixed=h('p','hint','마우스: Alt+드래그 = 복사 · Shift+클릭 = 여러 개 선택 · Alt+클릭 = 연결된 것 중 하나만 · Ctrl+휠 = 타임라인 확대 · 두 번 클릭 = 자막 바로 고치기 · 우클릭 = 메뉴');b.append(fixed);
    const draw=()=>{list.textContent='';const qq=keyQ.trim();
      for(const[id,n]of ACTIONS){if(qq&&!n.includes(qq))continue;
        const r=h('div','krow'),kc=h('div','kc');r.append(h('span',null,n));
        const ks=getKeys(id);if(!ks.length)kc.append(h('span','none','없음'));
        ks.forEach(k=>{const kb=h('kbd',null,keyLabel(k));kb.title='눌러서 지우기';kb.onclick=()=>{KEYMAP[id]=getKeys(id).filter(x=>x!==k);saveKeys();draw();};kc.append(kb);});
        const add=h('button','mini'+(capturing===id?' cap':''),capturing===id?'키를 누르세요…':'＋');add.title='단축키 추가';
        add.onclick=()=>{capturing=capturing===id?null:id;draw();};kc.append(add);r.append(kc);list.append(r);}};
    showKeys.draw=draw;draw();
    const a=h('div','acts'),rs=h('button',null,'기본값으로 되돌리기'),c=h('button','primary','닫기');
    rs.onclick=()=>{try{localStorage.removeItem('cutroom.keys');}catch(e){}loadKeys();draw();toast('단축키를 기본값으로 되돌렸습니다.');};
    c.onclick=()=>{capturing=null;closeModal();};a.append(rs,c);b.append(a);
  });
}
function captureKey(e){
  if(!capturing)return false;
  e.preventDefault();e.stopPropagation();
  if(e.code==='Escape'){capturing=null;showKeys.draw&&showKeys.draw();return true;}
  const cb=comboOf(e);if(!cb)return true;
  const prev=KEYLOOK[cb];if(prev&&prev!==capturing){KEYMAP[prev]=getKeys(prev).filter(x=>x!==cb);toast(`${keyLabel(cb)}를 '${ACT[prev].n}'에서 옮겼습니다.`);}
  if(!getKeys(capturing).includes(cb))KEYMAP[capturing]=[...getKeys(capturing),cb];
  capturing=null;saveKeys();showKeys.draw&&showKeys.draw();return true;
}
function jumpEdit(dir){
  const pts=[0,total];for(const c of P.clips){pts.push(c.start,end(c));}
  const s2=[...new Set(pts.map(x=>+x.toFixed(3)))].sort((a,b)=>a-b);
  const n=dir>0?s2.find(x=>x>t+1e-3):[...s2].reverse().find(x=>x<t-1e-3);if(n!=null){setPlaying(false);seek(n);}
}
/* 스냅 */
let snapOn=lsGet('cutroom.snap',true);
function toggleSnap(){snapOn=!snapOn;lsSet('cutroom.snap',snapOn);updSnap();toast(snapOn?'스냅 켜짐: 클립이 다른 클립 끝과 재생 헤드에 달라붙습니다.':'스냅 꺼짐: 클립을 자유롭게 움직입니다.');}
function updSnap(){const b=$('bSnap');if(b){b.classList.toggle('on',snapOn);b.title=`스냅 (${kl('snap')||'단축키 없음'})`;}}
/* 복사 · 붙여넣기 · 복제 */
let clipBoard=null;
function copyClips(quiet){
  const cs=selected();if(!cs.length){if(!quiet)toast('복사할 클립을 선택하세요.');return false;}
  const t0=Math.min(...cs.map(c=>c.start));clipBoard=cs.map(c=>Object.assign(clone(c),{_off:c.start-t0}));
  if(!quiet)toast(`클립 ${cs.length}개를 복사했습니다.`);return true;
}
function cutClips(){if(copyClips(true)){delSelected(false);toast('잘라냈습니다. 붙여넣기로 옮길 수 있습니다.');}}
function pasteClips(at){
  if(!clipBoard||!clipBoard.length){toast('붙여넣을 클립이 없습니다. 먼저 복사하세요.');return;}
  pushHistory();const base=at!=null?at:t,lm={},ids=[],news=[];
  for(const s0 of clipBoard){
    const n=clone(s0);n.id=uid();n.start=Math.max(0,base+(n._off||0));delete n._off;
    if(n.src&&!S[n.src])continue;
    if(n.link){lm[n.link]=lm[n.link]||rid('L');n.link=lm[n.link];}
    news.push(n);
  }
  /* 붙여넣을 자리에 이미 글자·영상이 있으면 한 칸 위 트랙으로 올림 (소리는 위쪽=번호가 작은 쪽) */
  for(const grp of [VT,AT]){const L=news.filter(n=>grp.includes(n.tr));if(!L.length)continue;const up=grp===VT?1:-1;
    const free=k=>L.every(n=>{const ix=grp.indexOf(n.tr)+up*k;if(ix<0||ix>=grp.length)return false;const tr=grp[ix],e=n.start+dur(n);
      return !P.clips.some(c=>c.tr===tr&&c.start<e-1e-3&&end(c)>n.start+1e-3)&&!(P.lock&&P.lock[tr]);});
    for(let k=0;k<grp.length;k++)if(free(k)){if(k)for(const n of L)n.tr=grp[grp.indexOf(n.tr)+up*k];break;}}
  for(const n of news){placeOverwrite(n);ids.push(n.id);}
  if(!ids.length){toast('원본 미디어가 이 작품에 없어 붙여넣지 못했습니다.');return;}
  selIds=new Set(ids);selId=ids[0];relayout();t=Math.min(total,Math.max(...ids.map(i=>end(byId(i)))));refresh(true);
}
function dupClips(){
  const cs=selected();if(!cs.length){toast('복제할 클립을 선택하세요.');return;}
  const keep=clipBoard;copyClips(true);pasteClips(Math.max(...cs.map(end)));clipBoard=keep;toast(`클립 ${cs.length}개를 복제했습니다.`);
}
/* 글자 일부 서식 */
function cpIdx(str,cu){return [...str.slice(0,cu)].length;}
function setText(c,nt){
  const o=[...String(c.text==null?'':c.text)],n=[...nt];
  if(Array.isArray(c.styles)&&c.styles.length===o.length){
    let p=0;while(p<o.length&&p<n.length&&o[p]===n[p])p++;
    let q=0;while(q<o.length-p&&q<n.length-p&&o[o.length-1-q]===n[n.length-1-q])q++;
    const ins=n.length-p-q,inh=p>0?c.styles[p-1]:null;
    c.styles=[...c.styles.slice(0,p),...Array.from({length:ins},()=>inh?clone(inh):null),...c.styles.slice(o.length-q)];
    if(!c.styles.some(Boolean))c.styles=null;
  }else c.styles=null;
  c.text=nt;
}
function styleRange(c,a,b,fn){
  const n=[...String(c.text||'')].length;if(!Array.isArray(c.styles)||c.styles.length!==n)c.styles=Array(n).fill(null);
  for(let i=a;i<b&&i<n;i++){const s2=Object.assign({},c.styles[i]||{});fn(s2,i);
    for(const k in s2)if(s2[k]==null||(s2[k]===false&&k!=='b'))delete s2[k];c.styles[i]=Object.keys(s2).length?s2:null;}
  if(!c.styles.some(Boolean))c.styles=null;
}
function trackSel(ta){const f=()=>{ta._sel=[ta.selectionStart,ta.selectionEnd];};['select','keyup','mouseup','input'].forEach(ev=>ta.addEventListener(ev,f));}
function richBar(getTA,id,cls){
  const bar=h('div',cls);
  const run=(label,fn)=>{const ta=getTA(),c=byId(id);if(!ta||!c)return;const[s0,e0]=ta._sel||[ta.selectionStart,ta.selectionEnd];
    if(s0===e0){toast('먼저 바꿀 글자를 드래그해 선택하세요.');return;}
    const a=cpIdx(ta.value,s0),b2=cpIdx(ta.value,e0);pushHistory();styleRange(c,a,b2,fn);renderTimeline();
    try{ta.focus();ta.setSelectionRange(s0,e0);}catch(e){}};
  const btn=(txt,title,fn,css)=>{const b=h('button',null,txt);b.title=title;if(css)b.style.cssText=css;b.onmousedown=e=>e.preventDefault();b.onclick=fn;bar.append(b);return b;};
  const col=h('input');col.type='color';col.value='#ffe14a';col.title='선택한 글자 색';col.setAttribute('aria-label','선택한 글자 색');
  col.onchange=()=>run('색',s2=>{s2.c=col.value;});bar.append(col);
  btn('B','선택한 글자 굵게/보통',()=>{const c=byId(id),ta=getTA();const[s0]=ta._sel||[ta.selectionStart];const i0=cpIdx(ta.value,s0),cs=c.styles&&c.styles[i0];
    const curB=cs&&cs.b!=null?cs.b:c.bold;run('굵게',s2=>{s2.b=!curB;});},'font-weight:800');
  btn('I','선택한 글자 기울임',()=>run('기울임',s2=>{s2.i=!s2.i;}),'font-style:italic');
  btn('U','선택한 글자 밑줄',()=>run('밑줄',s2=>{s2.u=!s2.u;}),'text-decoration:underline');
  btn('A+','선택한 글자 크게',()=>run('크게',s2=>{s2.s=+clamp((s2.s||1)*1.2,.3,4).toFixed(2);}));
  btn('A−','선택한 글자 작게',()=>run('작게',s2=>{s2.s=+clamp((s2.s||1)/1.2,.3,4).toFixed(2);}));
  btn('지움','선택한 글자 서식 지우기',()=>run('지움',s2=>{for(const k in s2)delete s2[k];}));
  return bar;
}
/* 미리보기 화면에서 바로 글 고치기 */
let editId=null;
function editOnCanvas(id,selectAll){
  const c=byId(id);if(!c||c.kind!=='text')return;
  endCanvasEdit();setPlaying(false);
  if(t<c.start||t>=end(c))seek(c.start+Math.min(dur(c)*.5,Math.max(.6,(c.ainD||0)+.1)));
  if(selId!==id){selectOnly(id);afterSelect();}
  draw();const b=boxes.get(id);if(!b)return;
  const r=cv.getBoundingClientRect(),k=r.width/W,u=uOf(c),sc=val(c,'scale',u)/100;
  editId=id;
  const ta=h('textarea');ta.id='cvEdit';ta.value=c.text;ta.spellcheck=false;
  const fs=c.size*H/1080*k*sc;
  Object.assign(ta.style,{left:(r.left+b.x*k)+'px',top:(r.top+b.y*k)+'px',width:Math.max(160,b.w*k+20)+'px',
    font:`${c.bold?800:500} ${fs}px "${c.font}","Noto Sans KR",sans-serif`,lineHeight:c.lead,color:c.grad?c.g1:c.fill,textAlign:c.align,letterSpacing:(c.track*H/1080*k*sc)+'px'});
  const bar=richBar(()=>ta,id,'');bar.id='cvBar';
  const done=h('button','primary','완료');done.onmousedown=e=>e.preventDefault();done.onclick=()=>endCanvasEdit();bar.append(done);
  document.body.append(ta,bar);
  const bw=Math.max(160,b.w*k+24),bcx=r.left+(b.x+b.w/2)*k,bcy=r.top+(b.y+b.h/2)*k;
  ta.rows=1;ta.style.whiteSpace='pre';ta.wrap='off';ta.style.overflow='hidden';
  const place=()=>{ta.style.width=bw+'px';ta.style.width=Math.max(bw,ta.scrollWidth+6)+'px';const bw2=ta.offsetWidth;
    ta.style.left=(c.align==='left'?r.left+b.x*k-12:c.align==='right'?r.left+(b.x+b.w)*k+12-bw2:bcx-bw2/2)+'px';
    const nl=Math.max(1,ta.value.split('\n').length),th2=nl*fs*(+c.lead||1.2),pv=Math.max(2,(Math.max(36,b.h*k)-th2)/2);ta.style.paddingTop=ta.style.paddingBottom=pv+'px';ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';ta.style.top=(bcy-ta.offsetHeight/2)+'px';const tr=ta.getBoundingClientRect();
    bar.style.left=Math.max(8,Math.min(innerWidth-bar.offsetWidth-8,tr.left))+'px';bar.style.top=Math.max(8,tr.top-bar.offsetHeight-6)+'px';};
  trackSel(ta);
  ta.oninput=()=>{touch('cvt'+id);const cc=byId(id);if(!cc)return;setText(cc,ta.value);loadFont(cc);place();tlSoon();};
  ta.onkeydown=e=>{if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){e.preventDefault();e.stopPropagation();endCanvasEdit();}};
  ta.onblur=()=>setTimeout(()=>{if(editId===id&&document.activeElement!==ta&&!bar.contains(document.activeElement))endCanvasEdit();},200);
  place();ta.focus();if(selectAll)ta.select();else ta.setSelectionRange(ta.value.length,ta.value.length);
}
let newTextId=null;
function endCanvasEdit(){
  const ta=$('cvEdit'),bar=$('cvBar');if(ta)ta.remove();if(bar)bar.remove();
  if(editId){const id=editId;editId=null;
    const c=byId(id);
    if(c&&!String(c.text||'').trim()){P.clips=P.clips.filter(x=>x.id!==id);selIds.delete(id);if(selId===id)selId=null;relayout();toast('빈 자막은 지웠습니다.');}
    if(tool==='T')setTool('V');newTextId=null;
    if(cur){renderPanels();renderTimeline();}}
}
addEventListener('resize',()=>{if(editId)endCanvasEdit();});
/* 화면 9곳 고정 */
const ANCH_POS={tl:[6,8],tc:[50,8],tr:[94,8],ml:[6,50],mc:[50,50],mr:[94,50],bl:[6,92],bc:[50,92],br:[94,92]};
const ANCH_NAME={tl:'왼쪽 위',tc:'가운데 위',tr:'오른쪽 위',ml:'왼쪽 가운데',mc:'정중앙',mr:'오른쪽 가운데',bl:'왼쪽 아래',bc:'가운데 아래',br:'오른쪽 아래'};
function anchorGrid(id){
  const C=()=>byId(id),c=C(),wrap=h('div','row'),l=h('label',null,'화면 고정'),g=h('div','grid9');
  for(const k of ['tl','tc','tr','ml','mc','mr','bl','bc','br']){
    const b=h('button',(c.anchor||'mc')===k?'on':'','●');b.title=ANCH_NAME[k]+'에 붙이기 (글이 길어져도 그쪽 모서리가 고정됩니다)';
    b.setAttribute('aria-label',ANCH_NAME[k]+'에 고정');
    b.onclick=()=>{const c=C();pushHistory();c.anchor=k;const[x,y]=ANCH_POS[k];if(isAnim(c,'x'))c.x=x;else c.x=x;if(isAnim(c,'y'))c.y=y;else c.y=y;renderPanels();toast(ANCH_NAME[k]+'에 고정했습니다.');};
    g.append(b);
  }
  const keep=h('button','mini','기준점만');keep.title='위치는 그대로 두고, 현재 선택한 칸을 기준점으로만 씁니다';
  keep.onclick=()=>toast('칸을 누르면 그 위치로 옮겨지며 그 모서리가 기준점이 됩니다. 이후 위치 X·Y로 미세 조정하세요.');
  wrap.append(l,g);return wrap;
}
/* 내 애니메이션 프리셋 */
const animPresets=()=>lsGet('cutroom.anims',[]);
function captureAnim(c){
  const p={props:{}};for(const k of ANIM)if(isAnim(c,k))p.props[k]=clone(c[k]);
  if(c.kind==='text'){p.ain=c.ain;p.ainD=c.ainD;p.aout=c.aout;p.aoutD=c.aoutD;}
  if(c.tin)p.tin=clone(c.tin);if(c.tout)p.tout=clone(c.tout);p.dur=dur(c);return p;
}
function saveAnimPreset(){
  const c=byId(selId);if(!c){toast('움직임을 저장할 클립을 선택하세요.');return;}
  const p=captureAnim(c),n=Object.keys(p.props).length+(p.ain&&p.ain!=='none'?1:0)+(p.aout&&p.aout!=='none'?1:0)+(p.tin?1:0)+(p.tout?1:0);
  if(!n){toast('저장할 움직임이 없습니다. 키프레임(⏱), 등장·퇴장 애니메이션, 전환 중 하나를 먼저 넣어 주세요.');return;}
  const list=animPresets();
  modal(b=>{b.append(h('h3',null,'애니메이션 저장'));
    const parts=[...Object.keys(p.props).map(k=>({x:'위치 X',y:'위치 Y',scale:'비율',rot:'회전',op:'불투명도',vol:'볼륨'})[k]+' 키프레임'),
      p.ain&&p.ain!=='none'?'등장 '+(IN_ANIMS.find(a=>a[0]===p.ain)||['',''])[1]:'',p.aout&&p.aout!=='none'?'퇴장 '+(OUT_ANIMS.find(a=>a[0]===p.aout)||['',''])[1]:'',p.tin?'시작 전환':'',p.tout?'끝 전환':''].filter(Boolean);
    b.append(h('p','hint','저장되는 것: '+parts.join(', ')));
    const i=h('input');i.type='text';i.value=`내 애니메이션 ${list.length+1}`;b.append(row('이름',i));
    const a=h('div','acts'),x=h('button',null,'취소'),g=h('button','primary','저장');x.onclick=closeModal;
    const ok=()=>{const nm=i.value.trim()||`내 애니메이션 ${list.length+1}`;const l=animPresets();l.push(Object.assign({id:rid('a'),name:nm,created:Date.now()},p));lsSet('cutroom.anims',l);
      closeModal();toast(`'${nm}'을(를) 저장했습니다. 효과 탭의 "내 애니메이션"이나 우클릭 메뉴에서 적용하세요.`);if(cur)renderPanels();};
    g.onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok();};a.append(x,g);b.append(a);setTimeout(()=>{i.focus();i.select();},0);});
}
function renamePreset(p){
  modal(b=>{b.append(h('h3',null,'애니메이션 이름 바꾸기'));const i=h('input');i.type='text';i.value=p.name;b.append(row('이름',i));
    const a=h('div','acts'),x=h('button',null,'취소'),g=h('button','primary','확인');x.onclick=closeModal;
    const ok=()=>{const l=animPresets(),q=l.find(z=>z.id===p.id);if(q&&i.value.trim())q.name=i.value.trim();lsSet('cutroom.anims',l);closeModal();renderPanels();};
    g.onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok();};a.append(x,g);b.append(a);setTimeout(()=>i.select(),0);});
}
function presetOnto(c,p,fit){
  const f=fit&&p.dur>0?dur(c)/p.dur:1;
  for(const[k,v]of Object.entries(p.props||{})){
    if(k==='vol'&&!hasAudio(c))continue;if(k!=='vol'&&!isVis(c))continue;
    const nv=clone(v);nv.k.forEach(q=>q[0]=+(q[0]*f).toFixed(3));
    if(['x','y','rot'].includes(k)&&nv.k.length){const cv0=isAnim(c,k)?val(c,k,0):c[k],d0=cv0-nv.k[0][1];nv.k.forEach(q=>q[1]=+(q[1]+d0).toFixed(2));}
    c[k]=nv;
  }
  if(c.kind==='text'&&p.ain!=null){c.ain=p.ain;c.aout=p.aout;c.ainD=Math.min(p.ainD,dur(c));c.aoutD=Math.min(p.aoutD,dur(c));}
  if(isVis(c)){if(p.tin)c.tin=clone(p.tin);if(p.tout)c.tout=clone(p.tout);}
}
function applyPreset(p){
  const cs=selected();if(!cs.length){toast('애니메이션을 적용할 클립을 먼저 선택하세요.');return;}
  pushHistory();const fit=lsGet('cutroom.fitAnim',true);cs.forEach(c=>presetOnto(c,p,fit));refresh(true);toast(`'${p.name}'을(를) 클립 ${cs.length}개에 적용했습니다.`);
}
function presetPreviewClip(p){
  const c=prevClip({text:'ANIM 애니',size:84,font:'Black Han Sans',strokes:[{c:'#000000',w:6}],fill:'#ffffff'},null,'none','none');
  c.x=50;c.y=50;c.scale=100;c.rot=0;c.op=100;c.out=clamp(p.dur||2.4,.6,5);c._pv=true;
  const fake=Object.assign({},c,{kind:'text'});presetOnto(fake,p,true);
  for(const k of ['x','y','scale','rot','op'])c[k]=fake[k];c.ain=fake.ain;c.aout=fake.aout;c.ainD=fake.ainD;c.aoutD=fake.aoutD;return c;
}
/* 속성 */
function showProps(c){
  if(!c){toast('속성을 볼 클립을 선택하세요.');return;}
  const s=S[c.src],kindN={video:'영상',audio:'소리',image:'사진',text:'자막',adj:'조정 레이어',sample:'예시 클립'}[c.kind]||c.kind;
  const rows=[['종류',kindN],['이름 / 내용',c.kind==='text'?String(c.text).replace(/\n/g,' / '):(s?s.name:'')],['트랙',c.tr],
    ['시작',tcf(c.start)],['끝',tcf(end(c))],['길이',tcf(dur(c))+` (${dur(c).toFixed(2)}초)`]];
  if(!isGen(c))rows.push(['원본 구간',`${tcf(c.in)} – ${tcf(c.out)}`],['속도',Math.round(c.speed*100)+'%']);
  if(s&&s.fname)rows.push(['원본 파일',s.fname+(s.w?` · ${s.w}×${s.h}`:'')+(s.duration&&s.type!=='image'?` · ${tcf(s.duration)}`:'')],['상태',s.offline?'오프라인 (파일 없음)':s.asset?'공유 저장소에 있음':'이 기기에 있음']);
  rows.push(['연결',c.link?'영상·소리 연결됨':'없음']);
  const kfs=ANIM.filter(p=>isAnim(c,p)).map(p=>`${({x:'위치 X',y:'위치 Y',scale:'비율',rot:'회전',op:'불투명도',vol:'볼륨'})[p]} ${c[p].k.length}개`);
  rows.push(['키프레임',kfs.length?kfs.join(', '):'없음']);
  if(c.kind==='text')rows.push(['애니메이션',`등장 ${(IN_ANIMS.find(a=>a[0]===c.ain)||['','없음'])[1]} ${c.ain!=='none'?c.ainD+'초':''} · 퇴장 ${(OUT_ANIMS.find(a=>a[0]===c.aout)||['','없음'])[1]} ${c.aout!=='none'?c.aoutD+'초':''}`],
    ['글꼴',(FONTS.find(f=>f[0]===c.font)||[c.font,c.font])[1]+` · ${c.size}`],['화면 고정',ANCH_NAME[c.anchor||'mc']]);
  if(isVis(c))rows.push(['전환',[c.tin?'시작 '+(TRANS.find(x=>x[0]===c.tin.type)||['',''])[1]:'',c.tout?'끝 '+c.tout.type:''].filter(Boolean).join(' · ')||'없음']);
  modal(b=>{b.append(h('h3',null,'속성'));const dl=h('dl','keys');for(const[k,v]of rows){dl.append(h('dt',null,k),h('dd',null,v));}b.append(dl);
    const a=h('div','acts'),o=h('button',null,c.kind==='text'?'기본 그래픽 열기':'효과 컨트롤 열기'),x=h('button','primary','닫기');
    o.onclick=()=>{closeModal();selectOnly(c.id);topTab=c.kind==='text'?'gfx':c.kind==='audio'?'snd':'fx';gfxTab='edit';afterSelect();};x.onclick=closeModal;a.append(o,x);b.append(a);});
}
/* 우클릭 메뉴 */
function kfMenu(id,u){
  const c=byId(id);if(!c)return[];
  const cur=(()=>{for(const p of ANIM)if(isAnim(c,p)){const q=c[p].k.find(z=>Math.abs(z[0]-u)<.021);if(q)return kEaseKind(q[2]);}return'lin';})();
  const set=e=>{const cc=byId(id);if(!cc)return;pushHistory();const n=setEaseAt(cc,u,e);renderTimeline();renderPanels();toast(`키프레임 ${n}개 → ${KEASE_NAME[e==null?'lin':e]}`);};
  const it=(k,key)=>({n:(cur===k?'✓ ':'　')+KEASE_NAME[k],k:key,f:()=>set(k==='lin'?null:k)});
  return[{head:'다음 키프레임까지 움직이는 방식'},it('lin'),it('in'),it('out'),it('io'),it('fast'),it('snap'),it('back'),it('hold'),null,
    {n:'곡선 직접 조절… (애니메이션 컨트롤)',f:()=>{topTab='kfa';renderPanels();}},
    {n:'여기로 이동',f:()=>{const cc=byId(id);if(cc)seek(cc.start+u);}},
    {n:'재생 헤드에 키프레임 추가 (현재 값)',f:()=>{const cc=byId(id);if(!cc)return;const nu=uOf(cc);pushHistory();let n=0;
      for(const p of ANIM)if(isAnim(cc,p)){const k=cc[p].k;if(k.some(z=>Math.abs(z[0]-nu)<.021))continue;k.push([nu,val(cc,p,nu)]);k.sort((a,b)=>a[0]-b[0]);n++;}
      renderTimeline();renderPanels();draw();toast(n?`키프레임 ${n}개 추가`:'이미 키프레임이 있습니다');}},
    {n:'이 시점 키프레임 삭제',cls:'danger',f:()=>{const cc=byId(id);if(!cc)return;pushHistory();
      for(const p of ANIM)if(isAnim(cc,p)){const k=cc[p].k;const i=k.findIndex(z=>Math.abs(z[0]-u)<.021);if(i>=0){if(k.length>1)k.splice(i,1);else cc[p]=k[0][1];}}
      kfSel=null;renderTimeline();renderPanels();}}];
}
function ctxMenu(e,items){
  e.preventDefault();const m=$('menu');m.textContent='';let lastSep=true;
  for(const it of items){
    if(it===null){if(!lastSep){m.append(h('div','msep'));lastSep=true;}continue;}
    if(it.head){m.append(h('div','mhead',it.head));lastSep=false;continue;}
    const b=h('button',it.cls||'');b.append(h('span',null,it.n));if(it.k)b.append(h('span','mk',it.k));b.disabled=!!it.off;
    b.onclick=()=>{m.style.display='none';it.f();};m.append(b);lastSep=false;
  }
  if(m.lastChild&&m.lastChild.className==='msep')m.lastChild.remove();
  m.style.display='block';const R=m.getBoundingClientRect();
  m.style.left=Math.min(e.clientX,innerWidth-R.width-8)+'px';m.style.top=Math.max(8,Math.min(e.clientY,innerHeight-R.height-8))+'px';
}
function clipMenu(c,at){
  if(!c)return [];const sel=selected(),items=[];
  items.push({n:'잘라내기',k:kl('cut'),f:cutClips},{n:'복사',k:kl('copy'),f:()=>copyClips()},{n:'붙여넣기',k:kl('paste'),f:()=>pasteClips(),off:!clipBoard},{n:'복제',k:kl('dup'),f:dupClips},null);
  items.push({n:'여기서 자르기',f:()=>{pushHistory();[c,...partners(c)].forEach(x=>splitClip(x,at));refresh(true);},off:!(at>c.start+.03&&at<end(c)-.03)},
    {n:'재생 헤드에서 자르기',k:kl('cutE'),f:cutAtPlayhead},{n:'삭제',k:kl('del'),f:()=>delSelected(false),cls:'danger'},{n:'잔물결 삭제',k:kl('rippleDel'),f:()=>delSelected(true)},null);
  if(c.kind==='text')items.push({n:'화면에서 글 고치기',k:kl('editText'),f:()=>editOnCanvas(c.id)});
  if(c.kind==='video'&&!c.link&&S[c.src]&&S[c.src].type==='video')items.push({n:'오디오 분리',k:kl('detach'),f:()=>detachAudio(c)});
  if(S[c.src]&&S[c.src].type==='video'&&(c.kind==='video'||c.kind==='audio'))items.push({n:'음성 나누기 · 고르기 (음성이 여러 개일 때)',f:()=>splitAudioTracks(c)});
  if(c.link||sel.length>=2)items.push({n:c.link?'연결 해제':'연결',k:kl('link'),f:toggleLink});
  if(!isGen(c))items.push({n:'속도 / 지속 시간…',k:kl('speed'),f:speedDialog});
  if(isVis(c))items.push({n:'교차 디졸브 넣기',k:kl('trans'),f:()=>applyTransition('dissolve','in')});
  items.push(null,{n:'애니메이션 저장…',k:kl('saveAnim'),f:saveAnimPreset});
  const pr=animPresets();if(pr.length){items.push({head:'내 애니메이션 적용'});pr.slice(-12).reverse().forEach(p=>items.push({n:'  '+p.name,f:()=>applyPreset(p)}));}
  items.push(null,{n:'속성…',k:kl('props'),f:()=>showProps(byId(c.id))});
  return items;
}
function speedDialog(){
  const c=byId(selId);if(!c||isGen(c)){toast('속도를 바꿀 영상·소리 클립을 선택하세요.');return;}
  modal(b=>{b.append(h('h3',null,'클립 속도 / 지속 시간'));const n=h('input');n.type='number';n.min=10;n.max=1600;n.step=5;n.value=Math.round(c.speed*100);
    b.append(row('속도(%)',n));const a=h('div','acts'),x=h('button',null,'취소'),g=h('button','primary','확인');x.onclick=closeModal;
    const ok=()=>{const cc=byId(c.id),v=parseFloat(n.value);if(cc&&isFinite(v)){pushHistory();setSpeed(cc,v);refresh(true);}closeModal();};
    g.onclick=ok;n.onkeydown=e=>{if(e.key==='Enter')ok();};a.append(x,g);b.append(a);setTimeout(()=>{n.focus();n.select();},0);});
}
let toastT=null;
function toast(msg){const e=$('toast');e.textContent=msg;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',4500);}
const ZMIN=0.01,ZMAX=300,z2v=p=>Math.round(1000*Math.log(p/ZMIN)/Math.log(ZMAX/ZMIN)),v2z=v=>ZMIN*Math.pow(ZMAX/ZMIN,v/1000);
/* 확대·축소 기준점: 휠은 마우스 위치, 그 밖에는 재생 헤드(화면에 보일 때) 또는 화면 가운데 — 확대할 때 보던 곳이 엉뚱한 데로 튀지 않는다 */
function setZoom(v,ax){const sc=$('tlScroll'),old=pps,ph=t*old-sc.scrollLeft;
  if(ax==null)ax=(ph>=0&&ph<=sc.clientWidth)?ph:sc.clientWidth/2;
  const at=(sc.scrollLeft+ax)/old;pps=clamp(v,ZMIN,ZMAX);$('zoom').value=z2v(pps);renderTimeline();sc.scrollLeft=Math.max(0,at*pps-ax);tlPaintWin(true);}
function fitZoom(){const sc=$('tlScroll');pps=clamp((sc.clientWidth-30)/Math.max(total,4),ZMIN,ZMAX);$('zoom').value=z2v(pps);renderTimeline();sc.scrollLeft=0;}
function fitCanvas(){const st=$('stage'),aw=st.clientWidth-8,ah=st.clientHeight-8;if(aw<=0||ah<=0)return;const k=Math.min(aw/W,ah/H);cv.style.width=Math.floor(W*k)+'px';cv.style.height=Math.floor(H*k)+'px';
  if(!exporting&&Math.abs(wantQ()-Q)>=.25){Q=wantQ();cv.width=oc.width=oc2.width=Math.round(W*Q);cv.height=oc.height=oc2.height=Math.round(H*Q);}}
let expPrev=null;
function applySize(){if(expPrev&&!expQ&&!exporting){[W,H,P.fps]=expPrev;expPrev=null;}Q=wantQ();cv.width=oc.width=oc2.width=Math.round(W*Q);cv.height=oc.height=oc2.height=Math.round(H*Q);P.w=W;P.h=H;fitCanvas();const o=`${W}x${H}`;
  if(![...$('res').options].some(x=>x.value===o)){const op=h('option',null,`${W}×${H}`);op.value=o;$('res').append(op);}$('res').value=o;}
$('zoom').oninput=e=>setZoom(v2z(+e.target.value));$('zoom').value=z2v(pps);$('fit').onclick=fitZoom;
$('play').onclick=()=>setPlaying(!playing);
$('toStart').onclick=()=>{setPlaying(false);seek(0);$('tlScroll').scrollLeft=0;};$('toEnd').onclick=()=>{setPlaying(false);seek(total);};
$('stepB').onclick=()=>{setPlaying(false);seek(t-1/P.fps);};$('stepF').onclick=()=>{setPlaying(false);seek(t+1/P.fps);};
$('bCut').onclick=cutAtPlayhead;$('bMark').onclick=()=>ACT.marker.fn();$('bAddText').onclick=()=>addTextAt();$('bZoomIn').onclick=()=>setZoom(pps*1.3);$('bZoomOut').onclick=()=>setZoom(pps/1.3);$('bSnap').onclick=toggleSnap;updSnap();$('bDel').onclick=()=>delSelected(false);$('bRipDel').onclick=()=>delSelected(true);$('bLink').onclick=toggleLink;
$('undo').onclick=undo;$('redo').onclick=redo;$('export').onclick=openExport;$('bKeys').onclick=showKeys;
$('bImport').onclick=()=>pickFiles();$('bHome').onclick=goHome;
$('bCollab').onclick=()=>{if(!cur)return;if(store.mode==='fb')fbCollabDialog();else if(fb.on){fbAuthDialog('login');}else if(CAN_P2P)p2pDialog();else startCollab(Object.assign(recordOf(),{collab:cur.collab}));};
$('pname').onchange=e=>{const n=e.target.value.trim();if(n&&cur){cur.name=n;saveNow(true);}else if(cur)e.target.value=cur.name;};
$('res').onchange=e=>{const[w,hh]=e.target.value.split('x').map(Number);pushHistory();W=w;H=hh;applySize();};
addEventListener('keydown',e=>{
  if(captureKey(e))return;
  const tg=e.target,tag=tg.tagName,mod=e.ctrlKey||e.metaKey,k=e.code;
  if(e.key==='Escape'&&(trackPick||trackJob)){if(trackJob)trackJob.stop=true;trackPick=null;document.body.classList.remove('picking');toast('트래킹을 취소했습니다.');return;}
  if(e.key==='Escape'){if($('modal').classList.contains('show')&&!exporting){capturing=null;closeModal();}$('menu').style.display='none';if(cur){if(tg.blur&&tag!=='BODY')tg.blur();setTool('V');}return;}
  if(mod&&['Equal','Minus','Digit0','NumpadAdd','NumpadSubtract','Numpad0'].includes(k)){e.preventDefault();if(cur&&k!=='Digit0'&&k!=='Numpad0')setZoom(pps*(k.includes('Minus')||k.includes('Subtract')?1/1.3:1.3));return;}
  if(!cur){if(mod&&k==='Slash'){e.preventDefault();showKeys();}return;}
  if(exporting||e.isComposing)return;
  const cb=comboOf(e);if(!cb)return;const id=KEYLOOK[cb];
  if(id==='save'){e.preventDefault();ACT.save.fn();return;}
  if(tag==='TEXTAREA'||tag==='SELECT'||(tag==='INPUT'&&tg.type!=='range'&&tg.type!=='checkbox'))return;
  if($('modal').classList.contains('show'))return;
  if(tag==='INPUT'&&tg.type==='range'&&/Arrow/.test(k))return;
  if(!id)return;
  e.preventDefault();
  try{ACT[id].fn();}catch(err){console.error(err);}
});
addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();if(!cur)return;
  if($('tl').contains(e.target)){const sc=$('tlScroll'),r=sc.getBoundingClientRect();setZoom(pps*(e.deltaY<0?1.15:1/1.15),clamp(e.clientX-r.left,0,sc.clientWidth));}
  else if($('stage').contains(e.target)&&!playing){   // 미리보기 위에서 Ctrl+휠: 선택한 클립 확대·축소
    const c=oneVis();if(!c||(P.lock&&P.lock[c.tr]))return;const f=e.deltaY<0?1.05:1/1.05;
    if(performance.now()-wzAt>800)pushHistory();wzAt=performance.now();
    if(c.kind==='text')c.size=clamp(Math.round(c.size*f*10)/10,6,900);else setVal(c,'scale',clamp(Math.round(val(c,'scale',uOf(c))*f*10)/10,5,1000));
    draw();clearTimeout(wzT);wzT=setTimeout(()=>renderPanels(),250);}},{passive:false});
let wzAt=0,wzT=0;
addEventListener('keydown',e=>{if(e.ctrlKey&&e.altKey&&(e.key==='d'||e.key==='D'||e.key==='ㅇ')){e.preventDefault();
  toast(`재생 진단 · 프레임 ${DG.frames} · 걸러낸 튀는 프레임 ${DG.drop} · 시간 역행 ${DG.back} · 복사 ${DG.copy.toFixed(1)}ms · 검사 ${DG.cost.toFixed(2)}ms${DG.off?' · 검사 꺼짐':''}`);}});
$('tlScroll').addEventListener('scroll',()=>{if(tlWinRaf)return;tlWinRaf=requestAnimationFrame(()=>{tlWinRaf=0;tlPaintWin(false);});},{passive:true});
addEventListener('resize',()=>{if(cur){renderTimeline();fitCanvas();}});
try{new ResizeObserver(()=>{if(cur)fitCanvas();}).observe($('stage'));}catch(e){}
$('modal').addEventListener('pointerdown',e=>{if(e.target===$('modal')&&!exporting)closeModal();});
addEventListener('beforeunload',()=>{if(cur)saveNow(true);});

/* ================= 앱 자동 업데이트 ================= */
const UPDATE_URL='https://yoonslog.github.io/cutroom/update/manifest.json';
let updReady=null,updBusy=false;
function updBar(v,notes){
  if($('updbar'))return;
  const b=h('div','updbar');b.id='updbar';
  b.append(h('span',null,`새 버전 ${v}을 받았습니다. 다시 시작하면 적용됩니다.`));
  if(notes)b.append(h('span','hint',notes));
  const r=h('button','primary','지금 다시 시작'),l=h('button','mini','나중에');
  r.onclick=async()=>{r.disabled=true;r.textContent='다시 시작하는 중…';try{if(cur)await saveNow(true);await Neutralino.app.restartProcess();}catch(e){toast('다시 시작하지 못했습니다. 앱을 닫았다 열어 주세요.');}};
  l.onclick=()=>b.remove();
  const pn=h('button','mini','바뀐 점 보기');pn.onclick=()=>showPatchNotes();
  b.append(r,pn,l);document.body.append(b);
}
async function checkUpdate(manual){
  if(!(window.Neutralino&&Neutralino.updater)){if(manual)toast('업데이트 기능을 쓸 수 없습니다. 홈페이지에서 새 버전을 받아 주세요.');return;}
  if(updBusy)return;
  if(updReady){updBar(updReady.v,updReady.notes);return;}
  updBusy=true;
  try{const m=await Neutralino.updater.checkForUpdates(UPDATE_URL);
    if(m&&m.version&&m.version!==window.NL_APPVERSION){
      if(manual)toast(`새 버전 ${m.version}을 받는 중…`);
      await Neutralino.updater.install();
      updReady={v:m.version,notes:(m.data&&m.data.notes)||''};
      updBar(updReady.v,updReady.notes);
    }else if(manual)toast('최신 버전입니다 ('+window.NL_APPVERSION+').');
  }catch(e){if(manual)toast('업데이트를 받지 못했습니다. 인터넷 연결을 확인해 주세요.');else if(!checkUpdate._r){checkUpdate._r=1;setTimeout(()=>{checkUpdate._r=0;checkUpdate();},60000);}}
  updBusy=false;
}
if(IS_APP){
  let lastChk=Date.now();
  const again=()=>{lastChk=Date.now();checkUpdate();};
  setInterval(again,20*60*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastChk>5*60*1000)again();});
  addEventListener('online',again);
}
/* ================= 앱 내 패치 노트 ================= */
const PATCH_NOTES=[
  ['1.13.0','2026-12-27','4K 내보내기 · 영상 저장고 · 공동 작업 영상 보관과 채팅',[
    '4K 내보내기: 내보내기 창에서 화질(4K · 2K · 1080p · 720p)을 고르면 화면 비율은 그대로 두고 크기만 바꿔 만듦. 4K 60fps를 지원하는 코덱 등급 추가, 화질에 맞춰 비트레이트 자동 조절, 끝나면 작품 크기는 원래대로 유지. 새 작품과 화면 크기 목록에도 4K·2K·쇼츠 4K 추가',
    '영상 저장고: 가져온 영상·소리·사진이 자동으로 모이는 곳. 작품이나 보관함에서 지워도, 작품을 통째로 지워도, 컴퓨터에서 원본을 지워도 복사본이 남아 다시 꺼내 쓸 수 있음 (2GB까지 자동 복사, 더 큰 파일은 "복사해 두기"를 눌러 보관)',
    '원본 파일이 지워지거나 옮겨져도 저장고에 복사본이 있으면 작품이 그대로 열림',
    '공동 작업에서 영상이 남음: 300MB 제한을 없애 큰 영상도 조각내어 전송하고, 받은 영상은 참여자 컴퓨터에 저장되어 서버를 닫거나 앱을 껐다 켜도 남음. 참여자가 넣은 영상도 모두에게 전달되고 받는 중 진행률을 표시',
    '공동 작업 채팅: 위쪽 💬 채팅 버튼. 나중에 들어온 사람도 앞의 대화를 볼 수 있고, 대화는 작품별로 남음',
    '일부 브라우저에서 가져오기 버튼을 누르면 멈추던 문제 수정'
  ]],
  ['1.12.2','2026-12-27','앱 화면이 일부만 나오던 문제 수정',[
    '앱을 켜면 오류가 나고 화면이 일부만 나오던 문제 수정: 앱은 켤 때 최신 스크립트만 받고 화면 틀은 설치된 옛것을 써서, 새로 추가된 버튼을 찾지 못해 멈췄음. 이제 스크립트가 자기 버전의 화면 틀과 스타일을 함께 가져와 맞춤 (다시 설치하지 않아도 됨)',
    '안전장치 추가: 바로 받은 새 버전이 켜지다 멈추면, 설치되어 있던 버전으로 자동으로 다시 켜짐'
  ]],
  ['1.12.1','2026-12-27','미리보기 크게 보기 · 작품 여러 개 선택 · 점검',[
    '미리보기 화면이 더 크게 보임: 기본 배치에서 프로그램 모니터가 차지하는 자리를 넓히고(같은 창에서 가로 약 13% 더 큼), 영상 둘레를 더 어둡게 하고 테두리·그림자를 넣어 영상이 또렷하게 구분됨',
    '"⛶ 크게 보기" 추가: 미리보기를 창 가득 채워서 보고 재생·이동 버튼은 그대로 사용. ` 키로 켜고 끄고, Esc로 돌아감',
    '첫 화면에서 작품 여러 개 고르기: "☑ 선택"을 누르거나 Ctrl+클릭으로 고르고, 모두 선택 · 선택한 작품 한 번에 삭제 (지우기 전에 목록을 보여 주고 확인)',
    '재생을 누른 직후 그림은 멈춰 있는데 시간만 흘러 앞부분 0.3초가 건너뛰던 문제 수정: 첫 프레임이 실제로 나올 때까지 시계를 기다림',
    '트랙 추가(＋) 버튼이 맨 위·맨 아래 트랙 이름과 겹치던 것 수정',
    '점검: 모든 탭·패널·카드·버튼 약 200개를 차례로 눌러 보고, 가져오기·자르기·복사·붙여넣기·실행 취소·트랙 추가·재생·내보내기 창까지 돌려 오류가 없는 것을 확인'
  ]],
  ['1.12.0','2026-12-26','트랙 효과 27종 (매드무비용 플래시·흔들림·글리치 등)',[
    '트랙 효과 27종 추가 (효과 패널 맨 위 "트랙 효과 (매드무비)"): 카드를 누르면 재생 헤드 위치의 위쪽 트랙에 효과 클립이 들어가고, 그 구간 동안 아래 화면 전체에 걸림. 클립처럼 옮기고 끝을 끌어 길이를 조절',
    '빛: 화이트 플래시(번쩍 → 사라짐), 화이트 인·아웃, 블랙 플래시, 암전 인·아웃, 컬러 플래시, 스트로브, 글로우, 빛샘, 임팩트 프레임',
    '움직임: 화면 흔들림, 지진, 줌 펀치, 서서히 줌 인·아웃, 비트 펄스, 회전 줌, 충격파 링, 집중선',
    '화면 질감: RGB 분리, 글리치, 블러 펀치, 흑백, 반전, 비네트, 시네마 레터박스, 필름 노이즈, 스캔라인',
    '효과 컨트롤에서 효과 종류·세기·길이를 바꾸고, 컬러 플래시·빛샘은 색, 스트로브·비트 펄스는 박자 간격을 조절. 카드마다 움직이는 미리보기 표시, 내보낸 영상에도 그대로 들어감'
  ]],
  ['1.11.0','2026-12-15','음성이 여러 개인 영상 자동 나누기',[
    '음성이 여러 개 든 영상을 타임라인에 넣으면 자동으로 음성별 소리 클립으로 나눠 놓음 (음성 고르기를 따로 누르지 않아도 됨)',
    '겹쳐 울리지 않도록 음성끼리의 관계를 소리로 판단: 1번이 나머지를 모두 섞은 소리면 1번을 꺼 두고, 1번에 일부만 섞여 있으면 그 음성을 1번에서 빼고, 서로 다른 소리면 모두 켜 둠. 내용이 똑같은 음성은 나누지 않음',
    '이미 편집해 둔 작품의 영상은 건드리지 않고 새로 넣는 영상에만 적용. 실행 취소로 되돌릴 수 있고, 음성 고르기 창에서 조합을 바꾸거나 "영상을 넣을 때 자동으로 음성 나누기"를 끌 수 있음',
    '작품을 다시 열었을 때 전에 꺼내 둔 음성을 다시 찾아 써서 같은 음성을 또 꺼내지 않음'
  ]],
  ['1.10.7','2026-12-13','따로 켠 음성을 기본 소리에서 빼기 (울림 제거)',[
    '따로 켠 음성을 기본(1번) 소리에서 빼 줌: 기본 소리에서 그 음성의 파형을 그대로 빼서 "그 음성만 없는 기본 소리"를 새로 만들어 놓음. 같은 소리가 두 번 나와 울리던 현상이 없어지고, 기본에 있던 나머지 소리(게임 소리 등)는 남음',
    '음성 고르기 창에 "켠 음성을 기본(1번)에서 빼기" 옵션 추가(기본으로 켜짐). 2번 이후를 켜도 1번이 자동으로 꺼지지 않음',
    '시험: 기본 소리에 섞여 있던 음성이 약 15dB 줄고(귀로는 5~6분의 1 크기) 나머지 소리는 그대로 유지. 녹음이 압축 음성이라 아주 작은 잔향은 남을 수 있음',
    '"원래대로 (1번만)"을 누르면 뺀 소리와 나눈 음성이 지워지고 처음 상태로 돌아감'
  ]],
  ['1.10.6','2026-12-13','음성 고르기: 기본 음성 자동 끄기 · 같은 음성 알림',[
    '음성 고르기에서 2번 이후의 음성을 켜면 1번(기본) 음성이 자동으로 꺼짐: 따로 넣은 음성이 기본 소리와 겹쳐 들리지 않음 (필요하면 1번을 다시 켤 수 있음)',
    '내용이 똑같은 음성을 알려 줌: 음성끼리 비교해 "1번과 같은 소리"라고 표시하고, 모두 같으면 나눌 수 없는 이유와 OBS에서 트랙별로 소리를 나눠 녹화하는 방법을 안내'
  ]],
  ['1.10.5','2026-12-13','음성 고르기 · 겹침 수정 · 다시 합치기',[
    '음성 나누기가 "음성 고르기" 창으로 바뀜: 영상에 든 음성을 ▶로 하나씩 들어 보고 쓸 것만 켬. 꺼 둔 음성은 타임라인에 놓이지 않음',
    '같은 소리가 겹쳐 들리던 문제 수정: 이전에는 1번(보통 전체 소리)을 그대로 둔 채 나머지를 모두 얹어서 소리가 겹쳤음. 이제 고른 음성만 재생되고, 1번을 끄면 영상에 딸린 원래 소리가 음소거됨',
    '다시 합치기: 같은 창을 다시 열어 조합을 바꾸거나 "원래대로 (1번만)"을 누르면 나눠 놓은 음성이 지워지고 처음 상태로 돌아감',
    '나눈 음성은 같은 번호끼리 한 트랙에 모으고, 다른 클립이 있는 자리에는 놓지 않음(빈 트랙이 없으면 새 트랙을 만듦)'
  ]],
  ['1.10.4','2026-12-13','음성 나누기 속도 수정',[
    '음성 나누기가 긴 영상에서 몇 분씩 걸려 끝나지 않은 것처럼 보이던 문제 수정: 음성 조각을 하나씩 따로 읽던 것을, 파일을 한 번만 훑으며 모든 음성을 동시에 꺼내도록 변경 (25분·음성 3개 시험 영상: 3분 이상 → 7.6초)',
    '나눈 음성이 긴 영상의 뒤쪽(20분 지점)에서도 원래 소리와 함께 정상 재생되는 것을 확인'
  ]],
  ['1.10.3','2026-12-13','음성 나누기 (음성이 여러 개인 영상)',[
    '음성 나누기 추가: 음성이 여러 개 들어 있는 영상(OBS에서 게임·마이크·디스코드를 따로 녹음한 파일 등)의 두 번째 음성부터를 각각의 소리 클립으로 꺼내 영상 아래 트랙에 같은 위치로 놓음. 트랙마다 볼륨을 따로 조절하거나 지울 수 있음',
    '쓰는 곳: 클립 우클릭 → "음성 나누기", 또는 효과 패널 → 오디오 → "음성 나누기". 여러 클립을 선택하면 한 번에 처리하고, 같은 영상을 자른 컷들도 각자 위치에 맞춰 들어감',
    '다시 인코딩하지 않고 원본 음성을 그대로 꺼내므로 음질 손실이 없음. MP4·MOV·MKV 지원, 소리 트랙이 모자라면 자동으로 늘림',
    '첫 번째 음성은 지금처럼 영상에 딸린 소리 클립으로 재생됨'
  ]],
  ['1.10.2','2026-12-13','내 효과음 보관함 (zip 가져오기) · 기존 효과음 삭제',[
    '기존에 들어 있던 합성 효과음을 모두 삭제',
    '내 효과음 보관함 추가 (기본 그래픽 → 효과음): 가지고 있는 효과음 파일이나 zip 묶음을 한 번 가져오면 목록으로 보관되어 어느 작품에서나 ▶로 미리 듣고 눌러서 넣을 수 있음. zip 여러 개를 한꺼번에 골라도 되고, 한글 파일 이름도 그대로 읽음',
    '효과음 파일은 이 컴퓨터에만 저장되고 사이트나 서버에는 올라가지 않음. 이름으로 찾기, 하나씩 지우기, 모두 지우기 지원',
    '배경음(합성 10종)은 그대로 유지'
  ]],
  ['1.10.1','2026-12-13','미리보기에서 개체 잡기·끌어 옮기기 · 기본 그래픽에 배경 음악·효과음',[
    '미리보기 화면에서 개체를 바로 잡기: 자막뿐 아니라 도형·사진·작은 영상도 누르면 선택되고, 그대로 끌면 옮겨짐',
    '빈 곳이나 배경 영상 위에서 끌면 네모가 그려져 닿은 개체를 한 번에 선택, 선택한 것 중 하나를 끌면 모두 함께 이동. Shift+클릭으로 하나씩 더하거나 빼기',
    '화면을 가득 채운 배경 영상은 누르면 선택됨. 다른 개체가 있을 때 배경을 끌어 옮기려면 Alt를 누른 채 끌기',
    '기본 그래픽에 "배경 음악"·"효과음" 탭 추가: ▶로 미리 듣고 이름을 누르면 타임라인에 들어감'
  ]],
  ['1.10.0','2026-12-13','트랙 추가 · 미리보기 카드 · 선명/채색 효과 · 효과음·배경음 23종',[
    '트랙 추가: 맨 위 비디오 트랙·맨 아래 오디오 트랙의 ＋ 버튼(또는 트랙 이름 우클릭)으로 트랙을 늘림 (비디오 20개·오디오 12개까지). 비어 있는 맨 끝 트랙은 우클릭으로 지울 수 있음',
    '영상 애니메이션 템플릿과 비디오 전환을 자막 애니메이션처럼 움직이는 미리보기 카드로 표시: 누르기 전에 어떤 움직임인지 바로 보임',
    '화면 효과 추가: 선명하게, 채색(고른 색 입히기·세기 조절). 흐림과 함께 효과 컨트롤과 효과 패널에서 적용',
    '효과음 17종 추가: 스우시, 라이저, 임팩트, 묵직한 붐, 차칭, 버블 팝, 삐—, 카메라 셔터, 키보드 타이핑, 박수, 실패, 알림음, 레코드 스크래치, 심장 박동, 반짝, 스팅, 글리치. 배경음 6종 추가: 로파이, 브이로그, 8비트, 시네마틱, 코믹, 서스펜스',
    '효과음·배경음은 유튜브 편집에서 많이 쓰이는 종류를 조사해 직접 합성한 것(녹음본을 가져온 것이 아님). ▶로 미리 듣고, 이름을 누르면 타임라인에 들어감'
  ]],
  ['1.9.3','2026-12-12','장면 전환 멈칫 수정 · 여러 클립 함께 바꾸기',[
    '미리보기에서 장면이 바뀔 때마다 0.3초쯤 멈칫하던 현상 수정. 원인: 멈춰서 대기하던 다음 컷의 영상이 재생을 시작하는 데 걸리는 시간. 이제 다음 컷을 시작 1.2초 전부터 소리를 끈 채 미리 재생해 두고, 컷 시각에 정확히 그 장면에 와 있도록 속도를 맞춤 (트랙을 오가는 컷 10개 시험: 멈칫 8곳 → 0곳)',
    '클립을 여러 개 선택하고 패널에서 무엇이든(위치·비율·불투명도·색 보정·효과·전환·애니메이션·글꼴 등) 바꾸면 선택한 모든 클립에 함께 적용. 바뀐 항목만 들어가고 나머지 값은 그대로 유지, 실행 취소 한 번으로 모두 되돌림',
    '함께 적용에서 빼는 것: 글 내용, 속도, 시작 위치·길이 (클립마다 달라야 하는 값)'
  ]],
  ['1.9.2','2026-12-12','내보낸 영상의 번쩍임·트랙 전환 멈춤 수정 · 60fps 고정',[
    '내보낸 영상에 다른 장면이 번쩍이는(지지직) 현상 수정: 디코더가 내준 프레임을 쓰기 전에 픽셀을 완전히 복사해 두도록 변경. 캔버스가 그리기를 뒤로 미루는 사이 그래픽 카드 디코더가 같은 버퍼에 다음 프레임을 써 버리던 것이 원인으로, 미리보기에서 고쳤던 것과 같은 종류의 문제',
    '순서가 뒤바뀌어 나오는 디코더에 대비해, 고를 프레임 뒤로 5장이 더 나온 뒤에야 확정',
    '다른 트랙의 클립으로 넘어갈 때 잠깐 멈추거나 같은 프레임이 반복되던 현상 수정: 직접 디코딩이 안 되는 영상을 읽는 예비 방식이 3프레임에 1번꼴로 앞 프레임을 잡고 있었음 (시험 영상 660프레임 중 247프레임이 틀리고 215프레임이 반복 → 0프레임)',
    '내보내기 프레임 속도 기본값을 60으로, 120 추가. 모든 프레임이 정확히 같은 간격으로 들어감',
    '검증: 프레임마다 번호를 새긴 60fps 영상을 트랙을 오가는 컷으로 내보낸 뒤 결과의 660프레임을 전부 대조 — 세 가지 읽기 방식 모두 틀린 프레임 0, 반복 프레임 0'
  ]],
  ['1.9.1','2026-12-12','저장할 파일을 먼저 고르고 바로 쓰기 · MKV·WebM도 빠르게',[
    '내보내기를 누르면 저장할 파일을 먼저 고르고, 만들어지는 대로 그 파일에 바로 씀. 예전처럼 다 만든 뒤 "파일 저장"으로 한 번 더 복사하지 않아 큰 영상에서 걸리던 저장 시간이 없어지고 메모리도 쓰지 않음',
    'MKV·WebM·조각난(fragmented) MP4·세로로 찍은 휴대폰 영상도 빠르게 읽도록 Mediabunny 디코딩 추가. 이전 버전은 이런 파일을 프레임마다 찾아가며 읽어서 파일이 크고 길수록 매우 느렸음 (MKV 6초 영상: 약 84초 → 6초 수준)',
    '그래픽 카드 인코더를 시작 전에 짧게 시험해 보고, 안 되면 CPU 인코더로 정함',
    '완료 창에 실제로 쓴 인코더(그래픽 카드/CPU)와 영상 읽기 방식을 표시: 느릴 때 원인을 알 수 있음',
    '5.8GB(32분) 영상으로 시험: 파일 맨 앞 4초와 30분 지점 4초의 내보내기 시간이 같음(4.6초·5.0초) — 파일 크기·위치에 따라 느려지지 않음'
  ]],
  ['1.9.0','2026-12-12','빠른 내보내기 · 소리만 내보내기 · 영상 애니메이션 템플릿 · 자연스러운 페이드',[
    '내보내기를 새 방식으로 변경: 예전에는 처음부터 끝까지 재생하며 녹화해서 영상 길이만큼 걸렸지만, 이제 재생 없이 프레임을 바로 디코딩 → 그리기 → 인코딩해 컴퓨터 성능만큼 빠르게 만듦 (그래픽 카드 인코더가 있으면 먼저 사용). 다른 창을 보고 있어도 계속 진행되고, 진행률·속도·남은 시간을 표시',
    '소리만 내보내기 추가: WAV(음질 손실 없음)·M4A. 소리는 실시간보다 훨씬 빠르게 섞어서 몇 분짜리도 몇 초면 끝남',
    '빠른 내보내기는 MP4·MOV 원본에서 가장 빠름. WebM처럼 바로 읽을 수 없는 형식은 느리게 처리되며, 예전 방식은 형식에서 "실시간 녹화"로 계속 쓸 수 있음',
    '영상·사진 클립에 애니메이션 템플릿 추가 (효과 컨트롤 → 애니메이션 템플릿): 팝 등장, 밀려오기, 회전, 흐림, 글리치, 둥실둥실, 켄 번즈 확대·축소, 줌 펀치, 화면 흔들기 등 18가지. 등장·퇴장·반복을 따로 고르고 길이·세기 조절, 여러 클립에 한 번에 적용',
    '소리 페이드가 직선에서 부드러운 곡선으로 바뀌어 자연스럽게 줄어들고 커짐. 기본 사운드 탭에 "자연스럽게 줄어들며 끝" 등 한 번 누르는 버튼 추가 (울림 효과는 같은 탭의 "울림 효과"에 있음)',
    '속도를 바꾼 클립은 빠른 내보내기에서 소리 높낮이도 함께 바뀜 (실시간 녹화는 높낮이 유지)'
  ]],
  ['1.8.2','2026-12-10','인식 모델 내려받기 빨라짐',[
    '자동 자막의 인식 모델을 한 줄로 받던 것을 8갈래로 나눠 동시에 받도록 변경 (회선 속도를 더 많이 쓰고, 끊긴 조각은 그 조각만 다시 받음). 받은 모델은 저장되어 다음부터는 받지 않음',
    '나눠 받기가 안 되는 환경에서는 예전처럼 한 줄로 받음'
  ]],
  ['1.8.1','2026-12-04','업데이트가 바로 전달됨',[
    '앱을 켤 때마다 최신 화면 코드를 홈페이지에서 바로 받아 실행: 새 버전이 나오면 앱을 다시 설치하거나 업데이트 확인을 누르지 않아도, 앱을 껐다 켜기만 하면 최신 기능이 적용됨 (인터넷이 없으면 마지막으로 받은 것 또는 설치된 것을 사용)',
    '업데이트 확인을 3시간마다에서 20분마다로 줄이고, 창으로 돌아올 때·인터넷이 다시 연결될 때도 확인, 실패하면 1분 뒤 한 번 더 시도'
  ]],
  ['1.8.0','2026-12-04','자동 자막 (음성 인식) · 여러 자막에 애니메이션 한 번에 적용',[
    '위쪽 "🎙 자동 자막": 영상·음성의 말소리를 인식해 자막 클립을 자동으로 만듦 (한국어·영어·일본어·중국어·자동 감지, 빠름/정확 선택, 한 줄 길이 선택)',
    '인식은 내 컴퓨터 안에서 실행되고 소리는 전송되지 않음. 처음 한 번만 인식 모델(약 150MB)을 내려받음',
    '수십 GB 영상도 소리 부분만 골라 읽어 처리 (MP4·MOV의 AAC 소리)',
    '애니메이션 탭에 "모든 자막 선택" 추가, 자막·요소를 여러 개 선택하고 애니메이션을 누르면 선택한 모두에 한 번에 적용 (길이·주기도 함께)'
  ]],
  ['1.7.5','2026-12-04','타임라인이 처음으로 튀던 문제 수정 · 물결 글자 애니메이션',[
    '확대한 상태에서 클립을 누르거나 길이를 늘리려 할 때 타임라인이 갑자기 맨 처음으로 돌아가던 문제 수정 (다시 그릴 때 가로 위치를 잃어버리던 오류)',
    '반복 애니메이션에 "물결 (글자가 구부러짐)" 추가: 글자가 물결 모양으로 휘어 흐름, 반복 주기로 속도·반복 세기로 휘는 정도 조절'
  ]],
  ['1.7.4','2026-12-04','영상 프레임 즉시 복사 (끼어드는 장면 수정 2차) · 재생 진단 페이지',[
    '영상 프레임을 화면에 그릴 때 나중으로 미뤄지던 복사를 그 자리에서 끝내도록 변경: 미뤄진 사이에 다음 장면이 대신 찍히는 현상을 시험으로 확인(424장 중 58장)했고, 즉시 복사로 없앰',
    '이 때문에 v1.7.3의 튀는 프레임 검사가 실제 화면과 다른 그림을 검사하던 문제도 함께 해결',
    '재생 진단 페이지 추가: https://yoonslog.github.io/cutroom/diag/ (내 컴퓨터에서 영상이 순서대로 나오는지 검사)',
    '49GB(4시간 30분) 영상으로 시험: 가져오기 0.7초, 처음·끝부분 재생 멈춤 없음, 다른 장면 끼어듦 0'
  ]],
  ['1.7.3','2026-12-04','HEVC(OBS 녹화) 영상의 튀는 프레임 걸러내기',[
    '원인: OBS로 녹화한 HEVC(B프레임) 영상을 Windows 브라우저 디코더가 가끔 순서를 어겨, 0.2초쯤 뒤 장면을 한두 장 먼저 내보냈다가 되돌아옴 (보내 주신 녹화에서 확인)',
    '재생 중 프레임을 두 장 늦게 보여 주면서, 바로 뒤 프레임이 직전 화면으로 되돌아가면 그 사이에 끼어든 프레임을 버림 (보내 주신 화면으로 시험: 끼어든 프레임 6회 → 0회)',
    '내보내기에도 같은 검사를 적용해 결과 영상에 튀는 프레임이 들어가지 않게 함',
    'Ctrl+Alt+D: 재생 진단(걸러낸 프레임 수) 표시'
  ]],
  ['1.7.2','2026-11-30','20GB 넘는 영상 컷 전환 개선 · 확대/축소 수정',[
    '21.8GB(2시간) 영상으로 시험: 서로 다른 장면으로 건너뛰는 24컷 재생에서 멈춤 9회(최대 2.1초) → 2회(최대 0.2초), 다른 장면이 끼어드는 프레임 0',
    '다음 두 컷까지 미리 준비하고, 준비해 둔 영상이 바로 지워졌다 다시 만들어지던 문제 수정',
    '타임라인 확대·축소: 긴 영상을 확대하면 1초씩 멈추던 문제 수정(보이는 구간만 그림), 확대해도 썸네일·파형이 끝까지 표시됨',
    '타임라인 확대 기준점 수정: Ctrl+휠은 마우스 위치 기준, 슬라이더는 재생 헤드(안 보이면 화면 가운데) 기준 — 보던 곳이 튀지 않음',
    '미리보기 확대·축소: 영상 클립(소리가 연결된 클립)과 화면을 꽉 채운 클립에서 모서리 손잡이가 안 나오던 문제 수정, 화면보다 크게 키워도 손잡이가 화면 안쪽에 표시됨',
    '미리보기 위에서 Ctrl+휠로 선택한 클립 확대·축소'
  ]],
  ['1.7.1','2026-11-30','큰 영상·컷 많은 작품 미리보기 오류 수정',[
    '컷이 많은 큰 영상에서 미리보기가 깨지거나 멈추던 원인 수정: 모든 클립마다 디코더를 띄우던 것을, 지금 나오는 클립과 바로 다음 클립에만 띄우도록 변경 (메모리 폭주 방지)',
    '이어지는 컷(자르기만 한 컷)은 재생 중이던 영상을 그대로 넘겨받아 탐색·멈칫 없이 넘어감',
    '다른 장면의 옛 프레임이 번쩍이던 문제 수정: 지금 장면과 먼 프레임은 화면에 올리지 않고 직전 화면을 유지, 다음 컷은 5초 전부터 미리 준비',
    '멈춘 상태에서 위치를 옮겼을 때 이전 장면이 남던 문제 수정',
    '소리 클립이 같은 영상을 한 번 더 디코딩하던 낭비 제거, 재생 속도 값이 매 프레임 바뀌던 문제 수정, 재생 중 화질이 오르내리며 출렁이던 문제 수정'
  ]],
  ['1.7.0','2026-11-29','AI 연결 (MCP 서버) — Claude가 직접 편집',[
    'Claude 같은 AI가 편집기를 직접 조작하는 MCP 서버(velo-mcp.js) 추가: 자막·클립 추가, 자르기·이동·삭제, 효과·마스크·키프레임·전환, 폴더, 스크린샷 확인까지 25개 도구',
    '편집기 위쪽 "🤖 AI 연결" 버튼으로 켜고 끔 (내 컴퓨터 127.0.0.1에서만 연결, 모든 AI 편집은 되돌리기 가능)',
    'velo-mcp.js는 Node.js만 있으면 설치 없이 실행: https://yoonslog.github.io/cutroom/download/velo-mcp.js'
  ]],
  ['1.6.5','2026-11-29','마스크 (원·사각형·글자 모양으로 오려내기)',[
    '영상·사진 효과 컨트롤에 "마스크" 추가: 원, 타원, 사각형, 둥근 사각형, 글자 모양으로 오려 냄 (글자를 고르면 글자 안에만 영상이 보임)',
    '마스크 크기·위치·모서리 둥글기·가장자리 부드럽게·반전 조절 (자막 클립에는 적용되지 않음)'
  ]],
  ['1.6.4','2026-11-29','흐림(블러) 효과 수정',[
    '흐림 효과 세기를 조절하는 "흐림 (가우시안 블러)" 슬라이더 추가 (이전에는 고정된 약한 값 하나뿐이라 효과가 안 보이던 문제)',
    '자막·모양·스티커에도 흐림 효과 적용 가능, 효과 목록의 가우시안 블러 기본 세기를 25로 강화'
  ]],
  ['1.6.3','2026-11-29','글자 띠 기울기 조절',[
    '글자 아랫부분 색 띠에 "띠 기울기" 슬라이더 추가 (-45°~45°, 띠 윗선이 비스듬하게)'
  ]],
  ['1.6.2','2026-11-29','붙여넣기 위 트랙 · 글자 기울기 · 재생 떨림 수정 · 60fps',[
    '복사·붙여넣기 할 자리에 글자·영상이 이미 있으면 비어 있는 위쪽 트랙으로 자동으로 올라감',
    '글자 "기울기" 슬라이더 추가 (왼쪽/오른쪽 45°까지)',
    '재생 떨림 원인 수정: 영상 시계가 프레임 단위로 뚝뚝 바뀌어 자막·움직임이 떨리던 문제 (속도 흔들림 0.20 → 0.06)',
    '새 작품 기본 60fps, 재생 중 프레임이 느려지면 화면 해상도를 자동으로 낮춰 60fps를 지키고 여유가 생기면 복구'
  ]],
  ['1.6.1','2026-11-29','보관함 폴더 · 우클릭 삭제 · 흐린 배경 · 아래 색 띠 글자',[
    '보관함에 "＋ 폴더" 추가: 파일을 끌어서 폴더에 넣고 빼기, 접기/펼치기, 폴더 이름 바꾸기·삭제',
    '보관함 파일 우클릭: 삭제(타임라인 클립 포함, Ctrl+Z로 복구)·이름 바꾸기·폴더로 옮기기',
    '영상·사진 효과 컨트롤에 "흐린 배경" 추가: 화면이 남을 때 같은 장면을 흐리게 깔아 채움',
    '글자에 "아랫부분 색 띠" 추가(띠 색·높이 슬라이더·마우스 휠 조절)와 "100점" 템플릿'
  ]],
  ['1.6.0','2026-11-29','키프레임 끌어서 이동 · 우클릭 가속 메뉴',[
    '타임라인의 키프레임 ◆를 좌우로 끌어 시간 이동 (같은 시점의 모든 속성이 함께 이동, 재생 헤드·클립 끝에 자석, Alt는 자유 이동)',
    '자막 클립에서도 키프레임이 항상 표시되고 더 크게 보임',
    '키프레임 우클릭: 선형·Ease In·Ease Out·Easy Ease·정지(Hold)·베지어 등 프리미어 프로 방식 보간 선택, 재생 헤드에 키프레임 추가'
  ]],
  ['1.5.9','2026-11-29','미리보기 크기 조절 · 반복 애니메이션 · 숫자 직접 입력',[
    '미리보기(프로그램 모니터)에서 선택한 자막의 모서리 네모를 끌어 글자 크기 조절 (영상·이미지·요소는 비율)',
    '반복 애니메이션 11종: 둥실둥실·두근두근·통통 튀기·부르르 떨기·갸웃갸웃·시계추·깜빡깜빡·빙글빙글·출렁출렁·커졌다 작아졌다·덜덜 — 주기와 세기 조절',
    '애니메이션 탭에 "반복 애니메이션" 미리보기 갤러리 추가, 편집 탭에도 반복 항목 추가',
    '위치·비율·회전·불투명도·볼륨 등 모든 슬라이더의 숫자를 눌러 직접 입력 (Enter 적용, Esc 취소)',
  ]],
  ['1.5.8','2026-11-29','데이터 보존 · 자동 로그인 · 큰 영상 저장 · 재생 헤드 자석',[
    '앱을 켤 때마다 저장 위치(포트)가 바뀌어 작품·로그인이 사라지던 문제 수정 — 저장 위치를 고정',
    '로그인 정보·작품 목록·설정을 내 컴퓨터 파일(Velo 폴더)에도 보관 — 업데이트·재시작 후에도 그대로, 자동 로그인',
    '큰 영상 파일 저장 실패 수정 — 4MB씩 이어 쓰고, 저장 후 파일 크기를 확인',
    '재생 헤드를 끌 때 클립 시작·끝·마커에서 잠시 달라붙음 (Alt: 자유 이동 / 스냅 버튼으로 끄기)',
    '재생 헤드 위쪽 손잡이를 직접 끌 수 있음',
  ]],
  ['1.5.7','2026-11-28','큰 영상 장면 반복(되감김) 근본 수정',[
    '원인: 영상 준비 신호가 자주 떨어지는 큰 파일에서 타임라인이 멈춘 사이 영상은 계속 재생되고, 어긋남을 맞추려 영상을 뒤로 되돌려 같은 장면이 반복됨',
    '이제 재생 중엔 영상이 기준 시계 — 타임라인은 영상을 따라가기만 하고 영상을 뒤로 되돌리지 않음 (사용자가 직접 옮길 때만 이동)',
    '같은 상황을 흉내 낸 시험에서 되감김 이전 1~3회 → 0회, 재생 진행 13초 중 1초 → 11초',
  ]],
  ['1.5.6','2026-11-28','번쩍임 근본 수정 · 회원가입·로그인·프로필',[
    '재생 중 화면에는 "지금 있어야 할 장면"의 프레임만 올립니다 — 디코더가 옛 장면을 잘못 내보내도 화면에 나오지 않음',
    '회원가입: 아이디 · 비밀번호 · 닉네임, 아이디 중복 확인 버튼',
    '로그인 / 로그아웃, 프로필(사진 · 닉네임 · 색 · 한 줄 소개), 비밀번호 변경',
    '계정 서버 연결 전에는 이 기기에만 저장되는 계정으로 동작',
  ]],
  ['1.5.5','2026-11-28','재생 중 옛 장면이 번쩍이던 문제 수정',[
    '큰 영상(15GB 등)을 재생할 때 방금 지나간 장면이 번쩍이며 섞여 보이던 문제 수정 — 항상 가장 마지막에 나온 프레임을 보관해 사용',
    '재생 속도 미세 조절을 단계식으로 바꿔 소리·화면 떨림을 줄임',
  ]],
  ['1.5.4','2026-11-22','큰 영상 끊김 없는 재생 · 오디오 볼륨선 · 새 로고',[
    '19GB 같은 큰 영상에서 화면이 흔들리고 멈칫하던 문제 수정 — 재생 시계를 영상에 맞춰 억지 건너뛰기(탐색)를 없앰',
    '어긋남은 재생 속도를 살짝 조절해 맞추고, 디코딩이 밀리면 잠깐 기다렸다가 이어서 재생',
    '재생 중 프레임 복사 부담을 줄여 미리보기가 더 부드러움',
    '타임라인 오디오 클립의 노란 볼륨선을 위아래로 끌어 볼륨 조절 (두 번 누르면 100%)',
    '트랙 이름 칸 아래 경계를 끌어 트랙 높이 조절 (두 번 누르면 기본값)',
    '새 원자 로고 적용',
  ]],
  ['1.5.3','2026-11-22','최대 30GB 영상 지원',[
    '1GB가 넘는 영상은 브라우저 저장소에 복사하지 않고 원본 파일을 바로 사용 — 30GB 영상도 바로 열림',
    '작품을 다시 열면 "허용하고 연결" 한 번으로 원본 파일에 다시 연결',
    '20GB·2시간 13분 영상으로 시험: 가져오기 1초 이내, 재생·건너뛰기 중 검은 화면 없음',
  ]],
  ['1.5.2','2026-11-22','큰 영상 깜빡임 수정 · 불러오기 로딩바 · Velo 앱 아이콘',[
    '큰 영상을 재생하거나 옮겨 다닐 때 화면이 검게 깜빡이던 문제 수정 — 다음 장면이 준비될 때까지 마지막 화면을 유지',
    '영상이 아직 준비 중이면 미리보기 아래에 "영상 불러오는 중…" 표시',
    '파일을 가져올 때 진행률 로딩바 표시',
    '큰 파일을 열 때 미리보기 썸네일 만들기가 재생을 방해하지 않도록 개선',
    '앱 이름·실행 파일·아이콘을 모두 Velo로 변경 (Velo.exe, Velo-Setup.exe)',
    '1.5.0~1.5.1 앱에서 창이 닫히지 않던 문제 수정',
  ]],
  ['1.5.1','2026-11-22','Velo 리브랜딩 · 새 애니메이션 · 키프레임 토글',[
    '편집기 이름을 "컷룸"에서 "Velo"로 변경, 새 로고 적용',
    '새 등장/퇴장 애니메이션 6종: 출렁(웨이브), 글리치, 두근두근, 고무줄, 뒤집기, 뚝 떨어짐',
    '출렁 자막, 글리치 제목, 두근 강조, 고무줄 등장, 뚝 떨어짐 등 새 애니메이션 템플릿 5종 추가',
    '애니메이션 탭에 "키프레임으로 보기" 토글 — 켜면 노란 애니메이션 바 대신 키프레임 ◆ 표시',
    '타임라인 자막 클립에 텍스트 미리보기 표시'
  ]],
  ['1.5.0','2026-11-22','새 템플릿 · 효과음 · 앱 내 패치 노트',[
    '마크 서버 자막, 마크 큰 제목, 마크 대사 자막 등 마인크래프트 유튜브 스타일 템플릿 13종 추가',
    '브이로그 자막, 핑크 강조, 노란 흔들림, 페이드 하단, 굵은 테두리, 시네마 레터박스, D-Day 카운터 템플릿 추가',
    '효과음 12종(팝, 띵, 우쉬, 틱, 북 드럼, 하이햇, 통통, 오류, 레벨업, 코인, 레이저, 폭발) 합성 생성',
    '배경음 4종(차분한 피아노, 신나는 비트, 긴장감, 승리 팡파레) 합성 생성',
    '효과 패널에서 효과음·배경음을 클릭 한 번으로 타임라인에 추가',
    '앱 안에서 패치 노트 보기(이 화면!) 추가'
  ]],
  ['1.4.4','2026-11-21','자막 편집 위치 오류 수정 · 영상 패치 노트',[
    '화면에서 자막을 편집할 때 살짝 위로 올라가던 오류 수정',
    '입력 칸이 자막과 같은 자리, 같은 크기로 겹치도록 개선',
    '긴 자막이 입력 칸 안에서 멋대로 줄 바뀌는 문제 해결',
    '웹사이트에 패치 노트 페이지 추가 (버전별 영상 포함)',
    '업데이트 알림에 "바뀐 점 보기" 버튼 추가'
  ]],
  ['1.4.3','2026-11-20','모션 트래킹 · 입체 글자 · 게임 일차 제목',[
    '🎯 대상 따라가기 (모션 트래킹) 기능 추가',
    '영상 속 대상을 네모로 감싸면 자동으로 따라가는 키프레임 생성',
    '입체 글자 (3D 돌출) 효과 추가 — 두께, 방향, 앞/뒤 색 조절',
    '게임 일차 제목 템플릿 (마인크래프트 스타일 황금 입체 글자)',
    '입체 팝 제목 템플릿 추가'
  ]],
  ['1.4.2','2026-11-19','키프레임 가속 · 애니메이션 컨트롤',[
    '키프레임 우클릭 → 가속 메뉴 (hold, in, out, io, back, snap 등)',
    '애니메이션 컨트롤 탭에서 가속 곡선을 직접 드래그하여 조절',
    '커스텀 베지어 곡선 편집 (컨트롤 포인트 드래그)',
    '자막 자동 줄바꿈 기능 (캔버스 너비 기준)',
    '문자 도구(T) 클릭 시 기존 자막을 바로 편집하도록 개선',
    '타임라인 성능 최적화'
  ]],
  ['1.4.1','2026-11-18','대용량 안정성 · 맞춤 축소 · 미리보기',[
    '큰 용량 파일에서 끊기는 현상 대폭 개선',
    '타임라인 축소 시 모든 클립이 보일 때까지 줄어들도록 변경',
    '자막 편집 시 색/글꼴 등 실시간 미리보기 추가',
    'Windows 설치 프로그램 (CutRoom-Setup.exe) 제공',
    '자동 업데이트 기능 (앱 사용 중 새 버전 알림)'
  ]],
  ['1.3.0','2026-10-29','Lumetri 색상 · 비디오 전환',[
    '밝기, 대비, 채도, 색조, 감마 보정, 비네팅',
    '디졸브, 디핑, 화이트 페이드, 밀기 전환 효과',
    '가우시안 블러, 흑백, 좌우 뒤집기, 자르기 효과'
  ]],
  ['1.2.0','2026-10-15','실시간 협업 (P2P)',[
    '같은 작품을 여러 사람이 동시에 편집',
    'PeerJS 기반 6자리 코드 연결',
    '커서 위치와 편집 내용 실시간 동기화'
  ]],
  ['1.1.0','2026-10-01','기본 편집 완성',[
    '영상·사진·소리를 타임라인에 배치',
    '자막 추가 및 스타일 편집',
    '키프레임 애니메이션',
    'MP4/WebM 내보내기'
  ]]
];
function showPatchNotes(){
  modal(b=>{
    b.style.maxWidth='640px';b.style.maxHeight='80vh';b.style.overflowY='auto';
    b.append(h('h2',null,'📋 패치 노트'));
    b.append(h('p','hint','Velo의 모든 업데이트 내역입니다.'));
    for(const[ver,date,title,items]of PATCH_NOTES){
      const card=h('div');card.style.cssText='margin:12px 0;padding:12px 16px;background:#ffffff08;border-radius:10px;border-left:4px solid #2fd5c5';
      card.append(h('h3',null,`v${ver}  ·  ${date}`));
      card.append(h('p',null,title));
      const ul=document.createElement('ul');ul.style.cssText='margin:6px 0 0;padding-left:20px;font-size:13px;line-height:1.7;color:#aab';
      for(const item of items){const li=document.createElement('li');li.textContent=item;ul.append(li);}
      card.append(ul);b.append(card);
    }
    const web=h('button',null,'웹 패치 노트 (영상 포함)');web.onclick=()=>{const u='https://yoonslog.github.io/cutroom/patch-notes/';try{if(window.Neutralino&&Neutralino.os)Neutralino.os.open(u);else open(u,'_blank');}catch(e){open(u,'_blank');}};
    const cl=h('button','primary','닫기');cl.onclick=closeModal;
    const a=h('div','acts');a.append(web,cl);b.append(a);
  });
}
/* ================= 음량 미터 ================= */
const mtr={buf:null,pk:[-90,-90],hold:[0,0],hist:[]};
function dbOf(a){if(!a)return -90;if(!mtr.buf||mtr.buf.length!==a.fftSize)mtr.buf=new Float32Array(a.fftSize);a.getFloatTimeDomainData(mtr.buf);let sum=0,pk=0;for(const v of mtr.buf){sum+=v*v;const x=Math.abs(v);if(x>pk)pk=x;}
  return {rms:sum/mtr.buf.length,pk:pk>0?20*Math.log10(pk):-90};}
function drawMeter(){
  const cvm=$('meterCv');if(!cvm||!cvm.isConnected)return;const r=cvm.getBoundingClientRect();if(r.width<2)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);if(cvm.width!==Math.round(r.width*dpr)||cvm.height!==Math.round(r.height*dpr)){cvm.width=Math.round(r.width*dpr);cvm.height=Math.round(r.height*dpr);}
  const g=cvm.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);const w=r.width,hh=r.height;g.clearRect(0,0,w,hh);
  const live=playing&&!!anL,L=live?dbOf(anL):{rms:0,pk:-90},Rr=live?dbOf(anR):{rms:0,pk:-90},now=performance.now();
  const ms=(L.rms+Rr.rms)/2;mtr.hist.push([now,ms]);while(mtr.hist.length&&now-mtr.hist[0][0]>3000)mtr.hist.shift();
  const avg=dt=>{let a=0,n=0;for(const[tt,v]of mtr.hist)if(now-tt<=dt){a+=v;n++;}return n&&a>0?10*Math.log10(a/n)-0.69:-Infinity;};
  const M=live?avg(400):-Infinity,Sv=live?avg(3000):-Infinity;
  $('mM').textContent=isFinite(M)?M.toFixed(1)+' LUFS':'-∞';$('mS').textContent=isFinite(Sv)?Sv.toFixed(1)+' LUFS':'-∞';
  const top=8,bot=hh-18,y=db=>top+(bot-top)*clamp(-db/60,0,1),bx=12,bw=12;
  g.font='10px "IBM Plex Sans KR",sans-serif';g.fillStyle='#8f97a8';g.textAlign='right';g.textBaseline='middle';
  for(let db=0;db>=-57;db-=3){g.fillText(String(db),w-6,y(db));g.fillRect(w-34,y(db),4,1);}
  [L,Rr].forEach((ch,i)=>{const x=bx+i*(bw+6);mtr.pk[i]=Math.max(ch.pk,mtr.pk[i]-0.6);
    g.fillStyle='#22262f';g.fillRect(x,top,bw,bot-top);
    const yy=y(Math.max(-60,mtr.pk[i]));if(mtr.pk[i]>-60){const gr=g.createLinearGradient(0,bot,0,top);gr.addColorStop(0,'#2ecc71');gr.addColorStop(.7,'#d9e021');gr.addColorStop(.9,'#ff9f1c');gr.addColorStop(1,'#ff3b30');g.fillStyle=gr;g.fillRect(x,yy,bw,bot-yy);}
    if(ch.pk>mtr.hold[i]||now-(mtr['ht'+i]||0)>1500){mtr.hold[i]=ch.pk;mtr['ht'+i]=now;}if(mtr.hold[i]>-60){g.fillStyle='#fff';g.fillRect(x,y(mtr.hold[i]),bw,2);}
    g.fillStyle='#8f97a8';g.textAlign='center';g.fillText(i?'R':'L',x+bw/2,bot+10);g.textAlign='right';});
}
/* ================= 화면 배치 ================= */
let LAY=Object.assign({topH:null,leftW:null,projW:300,monLeft:false,tlTop:false},lsGet('cutroom.layout',{}));
function applyLayout(){
  const app=$('app'),rA=document.querySelector('.rowA'),rB=document.querySelector('.rowB'),sp=$('splitH');
  const top=LAY.topH?LAY.topH+'px':'minmax(0,1.3fr)',bot='minmax(0,1fr)';
  app.style.gridTemplateRows=LAY.tlTop?`auto ${bot} 6px ${top}`:`auto ${top} 6px ${bot}`;
  $('top').style.order=0;rA.style.order=LAY.tlTop?3:1;sp.style.order=2;rB.style.order=LAY.tlTop?1:3;
  const left=LAY.leftW?LAY.leftW+'px':'minmax(0,1fr)',mon='minmax(0,1.6fr)';
  rA.style.gridTemplateColumns=LAY.monLeft?`${mon} 6px ${left}`:`${left} 6px ${mon}`;
  $('panelFrame').style.order=LAY.monLeft?3:1;$('splitA').style.order=2;$('monFrame').style.order=LAY.monLeft?1:3;
  rB.style.gridTemplateColumns=`${LAY.projW}px 6px 60px minmax(0,1fr)`;
  lsSet('cutroom.layout',LAY);if(cur){fitCanvas();renderTimeline();}
}
function dragSplit(id,fn){
  const el=$(id);
  el.onpointerdown=e=>{e.preventDefault();el.classList.add('on');busy++;
    const mv=ev=>{fn(ev);applyLayout();};
    const up=()=>{busy--;el.classList.remove('on');removeEventListener('pointermove',mv);removeEventListener('pointerup',up);};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);};
}
dragSplit('splitH',ev=>{const r=document.querySelector('.rowA').getBoundingClientRect(),hh=LAY.tlTop?r.bottom-ev.clientY:ev.clientY-r.top;LAY.topH=Math.round(clamp(hh,180,innerHeight-220));});
dragSplit('splitA',ev=>{const r=document.querySelector('.rowA').getBoundingClientRect(),w=LAY.monLeft?r.right-ev.clientX:ev.clientX-r.left;LAY.leftW=Math.round(clamp(w,260,r.width-320));});
dragSplit('splitB',ev=>{const r=document.querySelector('.rowB').getBoundingClientRect();LAY.projW=Math.round(clamp(ev.clientX-r.left,170,640));});
['splitH','splitA','splitB'].forEach(id=>$(id).ondblclick=()=>{if(id==='splitH')LAY.topH=null;if(id==='splitA')LAY.leftW=null;if(id==='splitB')LAY.projW=300;applyLayout();});
$('bLayout').onclick=e=>ctxMenu(e,[
  {head:'패널 위치'},
  {n:(LAY.monLeft?'✓ ':'')+'프로그램 모니터를 왼쪽에',f:()=>{LAY.monLeft=!LAY.monLeft;applyLayout();}},
  {n:(LAY.tlTop?'✓ ':'')+'타임라인을 위에',f:()=>{LAY.tlTop=!LAY.tlTop;applyLayout();}},
  null,{head:'빠른 배치'},
  {n:'모니터 크게',f:()=>{Object.assign(LAY,{topH:Math.round(innerHeight*.62),leftW:Math.round(innerWidth*.3)});applyLayout();}},
  {n:'타임라인 크게',f:()=>{Object.assign(LAY,{topH:Math.round(innerHeight*.36)});applyLayout();}},
  {n:'패널 넓게',f:()=>{Object.assign(LAY,{leftW:Math.round(innerWidth*.48),projW:380});applyLayout();}},
  null,{n:'기본 배치로 되돌리기',f:()=>{LAY={topH:null,leftW:null,projW:300,monLeft:false,tlTop:false};applyLayout();}},
  {head:'칸 사이 경계선을 끌면 크기가 바뀌고, 두 번 누르면 원래대로 돌아갑니다.'}]);
applyLayout();
/* ===== 앱: 설정·계정·작품 목록을 내 컴퓨터 파일(velo-data.json)에도 보관 =====
   앱을 껐다 켜거나 업데이트해도, 저장 위치가 바뀌어도 로그인과 작품이 남도록 한다. */
let mirrorLast='',mirrorBusy=false;
async function mirrorSave(){
  if(!IS_APP||!window.Neutralino||!window.VELO_DIR||mirrorBusy)return;
  const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(cutroom|velo)/.test(k))o[k]=localStorage.getItem(k);}}catch(e){return;}
  const str=JSON.stringify(o);if(str===mirrorLast)return;mirrorBusy=true;
  try{const f=window.VELO_DIR+'/velo-data.json';
    try{await Neutralino.filesystem.createDirectory(window.VELO_DIR);}catch(e){}
    try{await Neutralino.filesystem.copy(f,f+'.bak',{overwrite:true});}catch(e){}
    await Neutralino.filesystem.writeFile(f,str);mirrorLast=str;}catch(e){}
  mirrorBusy=false;
}
if(IS_APP){setInterval(mirrorSave,3000);addEventListener('beforeunload',()=>{mirrorSave();});}
/* ================= 시작 ================= */
(async()=>{
  renderQuick();renderSide();renderHome();requestAnimationFrame(frame);
  if(window.Neutralino&&Neutralino.init){try{if(!window.__nlInit){window.__nlInit=1;Neutralino.init();}
    Neutralino.events.on('windowClose',async()=>{try{if(cur){const th=thumbNow();if(th)cur.thumb=th;await saveNow(true);}}catch(e){}try{await mirrorSave();}catch(e){}try{p2pReset();}catch(e){}try{await Neutralino.app.exit();}catch(e){window.close();}});}catch(e){}}
  $('bLogin').onclick=()=>accountDialog();$('bJoin').onclick=()=>p2pDialog();
  if(window.CUTROOM_USE_CLAUDE)await initStore();
  if(store.mode!=='cloud')await initFirebase();
  if(IS_APP)checkUpdate();
  // 예전 버전에서 저장해 둔 한 개짜리 프로젝트를 작품 목록으로 옮긴다
  const old=lsGet('cutroom.v2',null);
  if(old&&old.P&&Array.isArray(old.P.clips)&&old.P.clips.length){
    const r=newRecord('이전에 저장한 작품',old.P.w||1280,old.P.h||720,{P:old.P,media:(old.meta||[]).filter(m=>m.type!=='adj'&&m.type!=='sample')});
    try{if(store.mode==='cloud')await myDoc(r.id).set(r);else{const all=lsGet('cutroom.projects',{});all[r.id]=r;lsSet('cutroom.projects',all);}
      localStorage.removeItem('cutroom.v2');}catch(e){}
  }
  listen();
})();

/* ================= Velo Studio(이미지 편집기) 연결 ================= */
const STUDIO_URL=window.CUTROOM_STUDIO_URL||(IS_APP?'studio/index.html':'../studio/index.html');
let studio=null;
function openStudio(o){
  o=o||{};if(studio)return;
  const w=document.createElement('div');w.id='studioWrap';
  const bar=document.createElement('div');bar.className='sbar';
  const t=document.createElement('span');t.innerHTML='<b>Velo Studio</b> · 썸네일 · 이미지 · 이미지 애니메이션'+(cur?' — "🎞 Velo로 보내기"를 누르면 지금 작품의 재생 헤드 위치에 들어갑니다':'');
  const sp=document.createElement('span');sp.style.flex='1';
  const x=document.createElement('button');x.textContent='✕ 닫기';x.onclick=closeStudio;
  bar.append(t,sp,x);
  const fr=document.createElement('iframe');fr.src=STUDIO_URL+(cur?'?embed=1':'');fr.allow='clipboard-read; clipboard-write';
  w.append(bar,fr);document.body.append(w);studio={w,fr,init:o.init||null};
}
function closeStudio(){if(!studio)return;studio.w.remove();studio=null;}
function grabFrameBlob(){
  const was=playing;playing=true;try{draw();}finally{playing=was;}
  const c=document.createElement('canvas');c.width=P.w||W;c.height=P.h||H;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);draw();
  return new Promise(r=>c.toBlob(r,'image/png'));
}
addEventListener('message',async e=>{
  if(!studio||e.source!==studio.fr.contentWindow)return;const m=e.data||{};
  if(m.type==='cutroom-studio-ready'&&studio.init){studio.fr.contentWindow.postMessage(studio.init,'*');studio.init=null;return;}
  if(m.type==='cutroom-studio-export'&&m.blob){
    if(!cur){toast('작품을 연 상태에서 보내 주세요.');return;}
    const f=new File([m.blob],`${m.name||'스튜디오'}-${Date.now().toString(36).slice(-4)}.${m.ext||'png'}`,{type:m.blob.type});
    closeStudio();const at=t;
    await importFiles([f]);
    const s=Object.values(S).filter(x=>x.fname===f.name).pop();if(!s)return;
    if(!P.clips.some(c=>c.src===s.id)){
      pushHistory();const dur=s.type==='video'?s.duration:4;
      const tr=VT.slice(1).find(x=>!P.clips.some(c=>c.tr===x&&c.start<at+dur-1e-3&&end(c)>at+1e-3))||VT[VT.length-1];
      const c=mkClip(s.id,tr,at);if(s.type==='video')c.mute=true;P.clips.push(c);relayout();selectOnly&&selectOnly(c.id);refresh(true);
    }
    toast(s.type==='video'?'스튜디오에서 만든 애니메이션을 타임라인에 넣었습니다.':'스튜디오에서 만든 이미지를 타임라인에 넣었습니다.');
  }
});
$('openStudio').onclick=()=>openStudio();
$('bStudio').onclick=()=>openStudio();
/* 미리보기 크게 보기: 모니터를 창 가득 채운다(재생·이동 버튼은 그대로 쓴다) */
function monMax(v){const f=$('monFrame');v=v==null?!f.classList.contains('max'):v;f.classList.toggle('max',v);$('bMonMax').textContent=v?'⛶ 원래 크기':'⛶ 크게 보기';$('bMonMax').classList.toggle('on',v);
  requestAnimationFrame(()=>{fitCanvas();draw();});}
$('bMonMax').onclick=()=>monMax();
addEventListener('keydown',e=>{if(!cur)return;const tg=e.target,typing=tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.tagName==='SELECT'||tg.isContentEditable);
  if(e.key==='Escape'&&$('monFrame').classList.contains('max')&&!$('modal').classList.contains('show')){monMax(false);return;}
  if(e.key==='`'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();monMax();}});
$('bGrabThumb').onclick=async()=>{if(!cur)return;const b=await grabFrameBlob();openStudio({init:{type:'cutroom-studio-init',image:b,w:P.w||W,h:P.h||H,name:(cur.name||'작품')+' 썸네일'}});};
/* ================= AI 연결 (MCP) : Claude 같은 AI가 이 편집기를 조작 ================= */
const AI={ws:null,state:'off',delay:3000,timer:null};
const aiSleep=ms=>new Promise(r=>setTimeout(r,ms));
const aiNeed=()=>{if(!cur)throw new Error('열려 있는 작품이 없습니다. 먼저 작품을 열어 주세요.');};
const aiClip=id=>{const c=byId(id);if(!c)throw new Error('클립을 찾을 수 없습니다: '+id);return c;};
const aiRound=v=>typeof v==='number'?+v.toFixed(3):v;
function aiSummary(c){
  const s=S[c.src],o={id:c.id,kind:c.kind,track:c.tr,start:aiRound(c.start),end:aiRound(end(c)),duration:aiRound(dur(c))};
  if(s)o.source=s.name;if(c.src)o.source_id=c.src;if(c.kind==='text')o.text=c.text;
  for(const k of ['x','y','scale','rot','op','vol'])if(c[k]!==undefined)o[k]=typeof c[k]==='object'?'keyframes('+c[k].k.length+')':c[k];
  if(c.mask&&c.mask.type!=='none')o.mask=c.mask.type;if(c.ain&&c.ain!=='none')o.in_anim=c.ain;if(c.loop&&c.loop!=='none')o.loop_anim=c.loop;
  if(c.fx&&c.fx.blur)o.blur=c.fx.blur;if(c.link)o.linked=true;return o;
}
const AIOPS={
  get_project(){aiNeed();const b=BIN();
    return{name:cur.name,width:P.w,height:P.h,fps:P.fps,total_seconds:aiRound(total),playhead:aiRound(t),playing:!!playing,
      video_tracks:VT,audio_tracks:AT,hidden_tracks:Object.keys(P.off||{}).filter(k=>P.off[k]),locked_tracks:Object.keys(P.lock||{}).filter(k=>P.lock[k]),
      sources:Object.values(S).filter(s=>!b.del.includes(s.id)&&s.type!=='adj').map(s=>({id:s.id,name:s.name,type:s.type,duration:aiRound(s.duration),width:s.w,height:s.h,folder:(b.folders.find(f=>f.id===b.map[s.id])||{}).name||null})),
      folders:b.folders.map(f=>({id:f.id,name:f.name})),
      clips:[...P.clips].sort((a,b)=>a.start-b.start).map(aiSummary)};},
  get_clip({id}){aiNeed();return clone(aiClip(id));},
  list_templates(){return{text_templates:TEMPLATES.map(x=>x[0]),in_animations:IN_ANIMS.map(a=>a[0]+' = '+a[1]),loop_animations:LOOP_ANIMS.map(a=>a[0]+' = '+a[1]),
    transitions:TRANS.map(a=>a[0]+' = '+a[1]),mask_types:['none','circle','ellipse','rect','round','text'],ease_names:Object.keys(KEASE).concat(['hold'])};},
  add_text({text,start,duration,track,x,y,size,color,font,bold,template,props}){aiNeed();
    const st=start==null?t:+start,dr=duration>0?+duration:4,tr=track||freeTrack(VT.slice(1),st,st+dr)||VT[VT.length-1];
    const tp=template?TEMPLATES.find(z=>z[0]===template):null;if(template&&!tp)throw new Error('없는 템플릿: '+template+' (list_templates로 확인)');
    const o=Object.assign({},tp?clone(tp[1]):{},props||{});if(text!=null)o.text=String(text);if(x!=null)o.x=+x;if(y!=null)o.y=+y;
    if(size!=null)o.size=+size;if(color)o.fill=color;if(font)o.font=font;if(bold!=null)o.bold=!!bold;
    pushHistory();const c=mkText(tr,Math.max(0,st),o);c.in=0;c.out=dr;c.speed=1;placeOverwrite(c);selectOnly(c.id);relayout();refresh(true);loadFont(c);return aiSummary(c);},
  add_clip({source_id,track,start}){aiNeed();if(!S[source_id])throw new Error('없는 소스: '+source_id);
    const before=new Set(P.clips.map(c=>c.id));addFromSource(source_id,'over',track,start==null?t:+start);relayout();refresh(true);
    return P.clips.filter(c=>!before.has(c.id)).map(aiSummary);},
  add_shape({props,start,duration,track}){aiNeed();const st=start==null?t:+start,dr=duration>0?+duration:4,tr=track||freeTrack(VT.slice(1),st,st+dr)||VT[VT.length-1];
    pushHistory();const c=mkShape(tr,Math.max(0,st),props||{});c.in=0;c.out=dr;placeOverwrite(c);selectOnly(c.id);relayout();refresh(true);return aiSummary(c);},
  update_clip({id,props}){aiNeed();const c=aiClip(id);pushHistory();const MERGE=['fx','lum','mask','tin','tout'];
    for(const k in props||{}){if(['id','kind','src'].includes(k))continue;const v=props[k];
      if(MERGE.includes(k)&&v&&typeof v==='object'&&c[k]&&typeof c[k]==='object')Object.assign(c[k],v);else c[k]=v;}
    if(c.kind==='text')normText(c);if(c.mask&&c.kind!=='text')c.mask=Object.assign({},MASK_DEF,c.mask);
    clearRegion(c.tr,c.start,end(c),new Set([c.id]));relayout();refresh(true);return aiSummary(c);},
  move_clip({id,start,track}){const p={};if(start!=null)p.start=Math.max(0,+start);if(track)p.tr=track;return AIOPS.update_clip({id,props:p});},
  trim_clip({id,in_point,out_point}){const p={};if(in_point!=null)p.in=+in_point;if(out_point!=null)p.out=+out_point;return AIOPS.update_clip({id,props:p});},
  split_clip({id,at}){aiNeed();const c=aiClip(id);if(!(at>c.start+.03&&at<end(c)-.03))throw new Error('자를 시간이 클립 안쪽이 아닙니다.');
    pushHistory();const out=[];for(const x of [c,...partners(c)]){const n=splitClip(x,+at);if(n)out.push(aiSummary(n));}relayout();refresh(true);return{new_clips:out};},
  delete_clips({ids,ripple}){aiNeed();const l=(ids||[]).filter(byId);if(!l.length)throw new Error('지울 클립이 없습니다.');selIds=new Set(l);selId=l[0];delSelected(!!ripple);return{deleted:l.length};},
  set_keyframes({id,prop,keys,constant}){aiNeed();const c=aiClip(id);if(!ANIM.includes(prop))throw new Error('prop은 '+ANIM.join(', ')+' 중 하나');
    pushHistory();if(constant!=null){c[prop]=+constant;}else{
      const k=(keys||[]).map(z=>{const q=[aiRound(+z[0]),+z[1]];if(z[2]!=null&&z[2]!=='lin')q.push(z[2]);return q;}).sort((a,b)=>a[0]-b[0]);
      if(!k.length)throw new Error('keys가 비었습니다.');c[prop]={k};}
    refresh(true);return aiSummary(c);},
  set_speed({id,percent}){aiNeed();const c=aiClip(id);pushHistory();setSpeed(c,+percent);relayout();refresh(true);return aiSummary(c);},
  set_transition({id,type,where,duration}){aiNeed();const c=aiClip(id);if(!TRANS.some(z=>z[0]===type)&&type!=='none')throw new Error('없는 전환: '+type);pushHistory();
    const key=where==='out'?'tout':'tin';if(type==='none')c[key]=null;else c[key]={type,dur:duration>0?+duration:Math.min(.6,dur(c)/2)};refresh(true);return aiSummary(c);},
  set_track({track,hidden,locked}){aiNeed();if(![...VT,...AT].includes(track))throw new Error('없는 트랙');pushHistory();
    if(hidden!=null)P.off[track]=!!hidden;if(locked!=null){P.lock=P.lock||{};P.lock[track]=!!locked;}refresh(true);return{track,hidden:!!P.off[track],locked:!!(P.lock&&P.lock[track])};},
  create_folder({name}){aiNeed();pushHistory();const f={id:uid(),name:String(name||'폴더'),open:true};BIN().folders.push(f);renderPanels();return f;},
  move_source({source_id,folder_id}){aiNeed();if(!S[source_id])throw new Error('없는 소스');if(folder_id&&!BIN().folders.some(f=>f.id===folder_id))throw new Error('없는 폴더');pushHistory();moveToFolder(source_id,folder_id||'');return{ok:true};},
  delete_source({source_id}){aiNeed();if(!S[source_id])throw new Error('없는 소스');removeSource(source_id);return{ok:true};},
  set_project({width,height,fps}){aiNeed();if(fps)P.fps=+fps;if(width&&height){W=+width;H=+height;applySize();}refresh(true);return{width:P.w,height:P.h,fps:P.fps};},
  seek({time}){aiNeed();setPlaying(false);seek(+time);return{playhead:aiRound(t)};},
  play(){aiNeed();setPlaying(true);return{playing:true};},
  pause(){aiNeed();setPlaying(false);return{playing:false,playhead:aiRound(t)};},
  undo(){aiNeed();undo();return{ok:true};},
  redo(){aiNeed();redo();return{ok:true};},
  async screenshot({time,width}){aiNeed();setPlaying(false);if(time!=null){seek(+time);await aiSleep(700);}else await aiSleep(80);
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));noOv=true;draw();
    const w=clamp(+width||960,160,1920),k=Math.min(1,w/cv.width),c2=document.createElement('canvas');c2.width=Math.round(cv.width*k);c2.height=Math.round(cv.height*k);
    c2.getContext('2d').drawImage(cv,0,0,c2.width,c2.height);noOv=false;draw();return{__image:c2.toDataURL('image/jpeg',.8).split(',')[1],mime:'image/jpeg'};}
};
function aiPaint(st){AI.state=st;const b=$('bAI');if(!b)return;
  b.textContent=st==='on'?'🤖 AI 연결됨':st==='retry'?'🤖 AI 연결 중…':'🤖 AI 연결';b.classList.toggle('on',st==='on');}
function aiConnect(){
  if(!lsGet('velo.ai',false)||(AI.ws&&AI.ws.readyState<2))return;
  let ws;try{ws=new WebSocket('ws://127.0.0.1:'+(lsGet('velo.aiport',52818))+'/velo');}catch(e){AI.timer=setTimeout(aiConnect,AI.delay);return;}
  AI.ws=ws;aiPaint('retry');
  ws.onopen=()=>{AI.delay=3000;aiPaint('on');ws.send(JSON.stringify({hello:'velo-editor',version:VELO_VERSION}));};
  ws.onmessage=async ev=>{let m;try{m=JSON.parse(ev.data);}catch(e){return;}
    if(!m||m.id==null||!m.op)return;const reply=o=>{try{ws.send(JSON.stringify(Object.assign({id:m.id},o)));}catch(e){}};
    const fn=AIOPS[m.op];if(!fn||!Object.prototype.hasOwnProperty.call(AIOPS,m.op)){reply({ok:false,error:'알 수 없는 명령: '+m.op});return;}
    try{const r=await fn(m.args||{});if(m.op!=='screenshot'&&m.op!=='get_project'&&m.op!=='get_clip'&&m.op!=='list_templates')toast('🤖 AI 편집: '+m.op);reply({ok:true,result:r});}
    catch(e){reply({ok:false,error:String(e&&e.message||e)});}};
  ws.onclose=()=>{AI.ws=null;if(lsGet('velo.ai',false)){aiPaint('retry');AI.delay=Math.min(15000,AI.delay*1.5);clearTimeout(AI.timer);AI.timer=setTimeout(aiConnect,AI.delay);}else aiPaint('off');};
  ws.onerror=()=>{};
}
function aiToggle(){
  if(lsGet('velo.ai',false)){lsSet('velo.ai',false);clearTimeout(AI.timer);try{AI.ws&&AI.ws.close();}catch(e){}AI.ws=null;aiPaint('off');toast('AI 연결을 껐습니다.');return;}
  modal(b=>{b.append(h('h3',null,'AI 연결 (MCP)'));
    b.append(h('p','hint','Claude 같은 AI가 이 편집기의 영상·자막·효과를 직접 편집하게 합니다. 내 컴퓨터에서 MCP 서버(velo-mcp.js)를 실행해 두면 이 편집기가 자동으로 연결됩니다.'));
    const pre=h('pre');pre.style.cssText='white-space:pre-wrap;user-select:all;background:#0006;padding:8px;border-radius:6px;font-size:12px';
    pre.textContent='1) velo-mcp.js 내려받기 → https://yoonslog.github.io/cutroom/download/velo-mcp.js\n\n2) Claude Desktop 설정(claude_desktop_config.json)에 추가:\n{"mcpServers":{"velo":{"command":"node","args":["velo-mcp.js 전체 경로"]}}}\n\n   Claude Code: claude mcp add velo -- node velo-mcp.js 전체 경로\n\n3) Claude를 다시 시작하고, 아래 "연결 켜기"를 누르세요.';
    b.append(pre);const a=h('div','acts'),x=h('button',null,'닫기'),g=h('button','primary','연결 켜기');x.onclick=closeModal;
    g.onclick=()=>{lsSet('velo.ai',true);closeModal();aiConnect();toast('AI 연결을 켰습니다. MCP 서버가 실행 중이면 곧 연결됩니다.');};a.append(x,g);b.append(a);});
}
$('bAI').onclick=aiToggle;if(lsGet('velo.ai',false)){aiPaint('retry');setTimeout(aiConnect,1500);}
/* ================= 자동 자막: 음성 인식(Whisper, 내 컴퓨터 안에서 실행) ================= */
const s4=(dv,p)=>String.fromCharCode(dv.getUint8(p),dv.getUint8(p+1),dv.getUint8(p+2),dv.getUint8(p+3));
/* MP4/MOV에서 소리 트랙 정보만 읽는다(파일 전체를 메모리에 올리지 않으므로 수십 GB도 가능) */
async function mp4Audio(file,which){   // which: 몇 번째 소리 트랙인지(0부터)
  let nth=0;which=which||0;
  let pos=0,moov=null;
  while(pos+8<=file.size){const d=new DataView(await file.slice(pos,pos+16).arrayBuffer());if(d.byteLength<8)break;let sz=d.getUint32(0);const ty=s4(d,4);
    if(sz===1&&d.byteLength>=16)sz=Number(d.getBigUint64(8));else if(sz===0)sz=file.size-pos;
    if(ty==='moov'){if(sz>600*1048576)throw new Error('moov too big');moov=new DataView(await file.slice(pos,pos+sz).arrayBuffer());break;}
    if(sz<8)break;pos+=sz;}
  if(!moov)throw new Error('MP4 정보를 찾지 못했습니다');
  const kids=(s,e)=>{const o=[];let p=s;while(p+8<=e){let sz=moov.getUint32(p),hd=8;const ty=s4(moov,p+4);if(sz===1){sz=Number(moov.getBigUint64(p+8));hd=16;}else if(sz===0)sz=e-p;if(sz<8)break;o.push({ty,s:p+hd,e:Math.min(e,p+sz)});p+=sz;}return o;};
  const find=(b,ty)=>b&&kids(b.s,b.e).find(x=>x.ty===ty);
  const root={s:moov.getUint32(0)===1?16:8,e:moov.byteLength};
  for(const trak of kids(root.s,root.e).filter(x=>x.ty==='trak')){
    const mdia=find(trak,'mdia'),hdlr=find(mdia,'hdlr');if(!hdlr||s4(moov,hdlr.s+8)!=='soun')continue;
    if(nth++<which)continue;
    const mdhd=find(mdia,'mdhd'),ts=moov.getUint8(mdhd.s)===1?moov.getUint32(mdhd.s+20):moov.getUint32(mdhd.s+12);
    const stbl=find(find(mdia,'minf'),'stbl'),stsd=find(stbl,'stsd');
    const ent=kids(stsd.s+8,stsd.e)[0];if(!ent)continue;
    const sv=moov.getUint16(ent.s+8),ch=moov.getUint16(ent.s+16),sr=moov.getUint32(ent.s+24)>>>16,cs=ent.s+28+(sv===1?16:sv===2?36:0);
    let esds=kids(cs,ent.e).find(x=>x.ty==='esds');if(!esds){const wv=kids(cs,ent.e).find(x=>x.ty==='wave');if(wv)esds=kids(wv.s,wv.e).find(x=>x.ty==='esds');}
    let asc=null,codec=ent.ty==='Opus'?'opus':'mp4a.40.2';
    if(esds){let p=esds.s+4;const rdLen=()=>{let n=0;for(let i=0;i<4;i++){const b=moov.getUint8(p++);n=(n<<7)|(b&127);if(!(b&128))break;}return n;};
      while(p<esds.e){const tag=moov.getUint8(p++),len=rdLen();
        if(tag===3){const fl=moov.getUint8(p+2);p+=3;if(fl&128)p+=2;if(fl&64)p+=1+moov.getUint8(p);if(fl&32)p+=2;}
        else if(tag===4)p+=13;
        else if(tag===5){asc=new Uint8Array(moov.buffer.slice(moov.byteOffset+p,moov.byteOffset+p+len));break;}
        else p+=len;}
      if(asc){let ot=asc[0]>>3;if(ot===31)ot=32+(((asc[0]&7)<<3)|(asc[1]>>5));codec='mp4a.40.'+ot;}}
    else if(ent.ty!=='mp4a'&&ent.ty!=='Opus')continue;
    const stts=find(stbl,'stts'),stsc=find(stbl,'stsc'),stsz=find(stbl,'stsz'),stco=find(stbl,'stco'),co64=find(stbl,'co64');
    const n=moov.getUint32(stsz.s+8),fix=moov.getUint32(stsz.s+4),size=new Uint32Array(n),off=new Float64Array(n),time=new Float64Array(n+1);
    for(let i=0;i<n;i++)size[i]=fix||moov.getUint32(stsz.s+12+i*4);
    {let i=0,tt=0;const c=moov.getUint32(stts.s+4);for(let k=0;k<c&&i<n;k++){const cnt=moov.getUint32(stts.s+8+k*8),dl=moov.getUint32(stts.s+12+k*8);for(let j=0;j<cnt&&i<n;j++){time[i++]=tt/ts;tt+=dl;}}time[n]=tt/ts;for(;i<n;i++)time[i]=tt/ts;}
    {const nc=moov.getUint32((stco||co64).s+4),ne=moov.getUint32(stsc.s+4);let i=0,e=0;
      for(let c=0;c<nc&&i<n;c++){while(e+1<ne&&moov.getUint32(stsc.s+8+(e+1)*12)<=c+1)e++;const per=moov.getUint32(stsc.s+12+e*12);
        let o=stco?moov.getUint32(stco.s+8+c*4):Number(moov.getBigUint64(co64.s+8+c*8));for(let j=0;j<per&&i<n;j++){off[i]=o;o+=size[i];i++;}}}
    return {codec,sr,ch,asc,n,size,off,time};
  }
  throw new Error('소리 트랙이 없습니다');
}
/* 소리의 [t0,t1] 구간을 16kHz 한 채널로 풀어낸다 */
async function audioRange(src,t0,t1,onProg,alive){
  const file=src.file,out=new Float32Array(Math.max(1,Math.ceil((t1-t0)*16000)));let filled=0;
  const push=(mono,sr,ts)=>{const r=sr/16000,base=Math.round((ts-t0)*16000);
    for(let i=0;;i++){const a=Math.floor(i*r),b=Math.min(mono.length,Math.max(a+1,Math.floor((i+1)*r)));if(a>=mono.length)break;const o=base+i;if(o<0)continue;if(o>=out.length)break;
      let x=0;for(let j=a;j<b;j++)x+=mono[j];out[o]=x/(b-a);if(o>=filled)filled=o+1;}};
  let tk=null;try{if(file&&typeof AudioDecoder!=='undefined')tk=await mp4Audio(file);}catch(e){tk=null;}
  if(tk){
    const cfg={codec:tk.codec,sampleRate:tk.sr,numberOfChannels:tk.ch};if(tk.asc)cfg.description=tk.asc;
    const sup=await AudioDecoder.isConfigSupported(cfg).catch(()=>null);
    if(sup&&sup.supported){
      let err=null;const dec=new AudioDecoder({error:e=>{err=e;},output:ad=>{try{const nf=ad.numberOfFrames,nc=ad.numberOfChannels,mono=new Float32Array(nf),tmp=new Float32Array(nf);
        for(let c=0;c<nc;c++){ad.copyTo(tmp,{planeIndex:c,format:'f32-planar'});for(let i=0;i<nf;i++)mono[i]+=tmp[i]/nc;}push(mono,ad.sampleRate,ad.timestamp/1e6);}finally{ad.close();}}});
      dec.configure(cfg);
      let i0=0,lo=0,hi=tk.n;while(lo<hi){const m=(lo+hi)>>1;if(tk.time[m]<t0)lo=m+1;else hi=m;}i0=Math.max(0,lo-3);
      for(let i=i0;i<tk.n&&tk.time[i]<t1+.1;){
        if(err)throw err;if(alive&&!alive())throw new Error('cancel');
        let j=i,bytes=0;while(j<tk.n&&tk.time[j]<t1+.1&&j-i<400&&(j===i||tk.off[j]===tk.off[j-1]+tk.size[j-1])&&bytes<4e6){bytes+=tk.size[j];j++;}
        const buf=new Uint8Array(await file.slice(tk.off[i],tk.off[i]+bytes).arrayBuffer());let p=0;
        for(let k=i;k<j;k++){dec.decode(new EncodedAudioChunk({type:'key',timestamp:Math.round(tk.time[k]*1e6),duration:Math.round((tk.time[k+1]-tk.time[k])*1e6),data:buf.subarray(p,p+tk.size[k])}));p+=tk.size[k];}
        i=j;while(dec.decodeQueueSize>200)await new Promise(r=>setTimeout(r,4));
        if(onProg)onProg(clamp((tk.time[Math.min(i,tk.n-1)]-t0)/Math.max(.01,t1-t0),0,1));}
      await dec.flush();dec.close();if(err)throw err;return out;
    }
  }
  if(!file||file.size>700*1048576)throw new Error('이 파일 형식은 큰 용량에서 소리를 읽을 수 없습니다 (MP4·MOV의 AAC 소리만 대용량 지원)');
  const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),buf=await ac.decodeAudioData(await file.arrayBuffer());try{ac.close();}catch(e){}
  const a=Math.floor(t0*buf.sampleRate),b=Math.min(buf.length,Math.ceil(t1*buf.sampleRate)),mono=new Float32Array(Math.max(0,b-a));
  for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=a;i<b;i++)mono[i-a]+=d[i]/buf.numberOfChannels;}
  push(mono,buf.sampleRate,t0);return out;
}
const ASR_SRC=`import {pipeline} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
let asr=null,key='';
async function fast(url,N){
  const c=await caches.open('transformers-cache');
  if(await c.match(url))return;
  const r0=await fetch(url,{headers:{Range:'bytes=0-0'}});
  const cr=r0.headers.get('content-range');const tot=cr?+cr.split('/')[1]:0;
  if(r0.status!==206||!tot||tot<4e6)return;
  const sz=Math.ceil(tot/16/1048576)*1048576,n=Math.ceil(tot/sz),parts=new Array(n),got=new Array(n).fill(0);let next=0,fail=0;
  const rep=()=>self.postMessage({type:'dl',file:url.split('/').pop(),loaded:got.reduce((a,b)=>a+b,0),total:tot});
  async function w(){while(next<n&&!fail){const i=next++;const a=i*sz,b=Math.min(tot,a+sz)-1;let ok=0;
    for(let t=0;t<3&&!ok;t++){try{const r=await fetch(url,{headers:{Range:'bytes='+a+'-'+b}});if(r.status!==206)throw 0;
      const rd=r.body.getReader(),ch=[];got[i]=0;for(;;){const x=await rd.read();if(x.done)break;ch.push(x.value);got[i]+=x.value.length;rep();}
      parts[i]=new Blob(ch);if(parts[i].size!==b-a+1)throw 0;ok=1;}catch(e){got[i]=0;}}
    if(!ok)fail=1;}}
  await Promise.all(Array.from({length:N},w));
  if(fail)return;
  await c.put(url,new Response(new Blob(parts),{headers:{'content-length':String(tot),'content-type':'application/octet-stream'}}));
}
async function prefetch(model,dev){
  const suf={fp32:'',q8:'_quantized',q4:'_q4'};
  const fs=dev==='webgpu'?['encoder_model'+suf.fp32,'decoder_model_merged'+suf.q4]:['encoder_model'+suf.q8,'decoder_model_merged'+suf.q8];
  for(const f of fs){try{await fast('https://huggingface.co/'+model+'/resolve/main/onnx/'+f+'.onnx',8);}catch(e){}}
}
self.onmessage=async e=>{const m=e.data;try{
  if(m.type==='load'){const k=m.model+'|'+m.device;if(key!==k){asr=null;
      await prefetch(m.model,m.device);
      asr=await pipeline('automatic-speech-recognition',m.model,{device:m.device,dtype:m.device==='webgpu'?{encoder_model:'fp32',decoder_model_merged:'q4'}:'q8',
        progress_callback:p=>{if(p.status==='progress')self.postMessage({type:'dl',file:p.file,loaded:p.loaded,total:p.total});}});key=k;}
    self.postMessage({type:'ready'});}
  else if(m.type==='run'){const o={return_timestamps:true,chunk_length_s:30,stride_length_s:5,task:'transcribe'};if(m.lang)o.language=m.lang;
    const r=await asr(m.audio,o);self.postMessage({type:'done',chunks:r.chunks||[],text:r.text||''});}
}catch(err){self.postMessage({type:'error',error:String(err&&err.message||err)});}};`;
let asrW=null;
function asrCall(msg,onDl,transfer){return new Promise((res,rej)=>{
  if(!asrW)asrW=new Worker(URL.createObjectURL(new Blob([ASR_SRC],{type:'text/javascript'})),{type:'module'});
  asrW.onmessage=e=>{const m=e.data;if(m.type==='dl'){onDl&&onDl(m);}else if(m.type==='error')rej(new Error(m.error));else res(m);};
  asrW.onerror=e=>rej(new Error(e.message||'음성 인식 엔진을 불러오지 못했습니다 (인터넷 연결 확인)'));
  asrW.postMessage(msg,transfer||[]);});}
function capSplit(text,s,e,max){   // 긴 문장은 띄어쓰기에서 나눠 시간도 글자 수 비율로 나눈다
  text=text.replace(/\s+/g,' ').trim();if(text.length<=max)return [[text,s,e]];
  const words=text.split(' '),parts=[];let curp='';for(const w of words){if(curp&&(curp+' '+w).length>max){parts.push(curp);curp=w;}else curp=curp?curp+' '+w:w;}if(curp)parts.push(curp);
  const tot=parts.reduce((a,p)=>a+p.length,0)||1;let a=s;return parts.map(p=>{const b=a+(e-s)*p.length/tot,r=[p,a,b];a=b;return r;});}
async function autoCaptions(opt,ui){
  const pick=[];const add=c=>{if(c&&c.kind==='audio'&&S[c.src]&&S[c.src].file&&!pick.includes(c))pick.push(c);};
  for(const c of selected()){add(c);for(const p of partners(c))add(p);if(c.kind==='video'&&!c.link)pick.push(c);}
  if(!pick.length)for(const c of P.clips)if(c.link)add(c);
  if(!pick.length)for(const c of P.clips)add(c);
  if(!pick.length)throw new Error('소리가 있는 클립이 없습니다. 영상이나 음성 파일을 타임라인에 넣어 주세요.');
  pick.sort((a,b)=>a.start-b.start);
  const fake=window.__asrFake,alive=()=>!ui.cancel;
  if(!fake){ui.set('음성 인식 엔진 준비 중… (처음 한 번은 모델을 내려받습니다)',0);
    const dl=m=>{if(m.total)ui.set(`모델 내려받는 중… ${(m.loaded/1048576).toFixed(0)} / ${(m.total/1048576).toFixed(0)}MB`,m.loaded/m.total);};
    let dev=navigator.gpu?'webgpu':'wasm';
    try{await asrCall({type:'load',model:opt.model,device:dev},dl);}
    catch(e){if(dev==='webgpu'){try{asrW.terminate();}catch(_){}asrW=null;await asrCall({type:'load',model:opt.model,device:'wasm'},dl);}else throw e;}}
  const totalDur=pick.reduce((a,c)=>a+(c.out-c.in),0)||1;let doneDur=0;const caps=[];
  for(const c of pick){
    const src=S[c.src],PIECE=300;
    for(let a=c.in;a<c.out-.05;a+=PIECE){
      if(!alive())throw new Error('cancel');const b=Math.min(c.out,a+PIECE);
      ui.set(`소리 읽는 중… (${pick.indexOf(c)+1}/${pick.length})`,doneDur/totalDur);
      const pcm=await audioRange(src,a,b,null,alive);
      ui.set(`음성 인식 중… ${Math.round(doneDur/totalDur*100)}%`,doneDur/totalDur);
      const r=fake?await fake(pcm,a,b):await asrCall({type:'run',audio:pcm,lang:opt.lang},null,[pcm.buffer]);
      for(const ck of r.chunks||[]){let[s,e]=ck.timestamp||[];if(s==null)continue;if(e==null||e<=s)e=s+2.5;
        const tx=String(ck.text||'').replace(/\s+/g,' ').trim();if(!tx||/^[\[\(（【].*[\]\)）】]$/.test(tx)||/^[\s.…!?♪~-]*$/.test(tx))continue;
        for(const[p,ps,pe]of capSplit(tx,a+s,Math.min(b,a+e),opt.max)){const st=c.start+(ps-c.in)/c.speed,en=Math.min(end(c),c.start+(pe-c.in)/c.speed);if(en-st>.08)caps.push([p,st,en]);}}
      doneDur+=b-a;}
  }
  if(!alive())throw new Error('cancel');
  caps.sort((a,b)=>a[1]-b[1]);for(let i=1;i<caps.length;i++)if(caps[i][1]<caps[i-1][2])caps[i-1][2]=caps[i][1];
  const list=caps.filter(x=>x[2]-x[1]>.08);if(!list.length)return 0;
  pushHistory();const tr=freeTrack(VT.slice(1).reverse(),list[0][1],list[list.length-1][2])||VT[VT.length-1],ids=[];
  for(const[p,st,en]of list){const n=mkText(tr,st,{text:p,x:50,y:86,size:54,bold:true,fill:'#ffffff',strokes:[{c:'#000000',w:5}]});n.in=0;n.out=en-st;n.speed=1;n.cap=true;placeOverwrite(n);ids.push(n.id);}
  selIds=new Set(ids);selId=ids[0];relayout();refresh(true);const f0=byId(ids[0]);if(f0)loadFont(f0);return ids.length;
}
function captionDialog(){
  if(!cur){toast('먼저 작품을 열어 주세요.');return;}
  modal(b=>{b.append(h('h3',null,'🎙 자동 자막'));
    b.append(h('p','hint','영상·음성의 말소리를 인식해 자막 클립을 만듭니다. 인식은 내 컴퓨터 안에서 실행되고 소리는 어디에도 전송되지 않습니다. 처음 한 번만 인식 모델을 인터넷에서 내려받습니다.'));
    const mk=(opts,v)=>{const s=h('select');for(const[k,n]of opts){const o=h('option',null,n);o.value=k;s.append(o);}s.value=v;return s;};
    const lang=mk([['korean','한국어'],['english','영어'],['japanese','일본어'],['chinese','중국어'],['','자동 감지']],lsGet('velo.capLang','korean'));
    const model=mk([['onnx-community/whisper-base','빠름 (약 150MB)'],['onnx-community/whisper-small','정확 (약 500MB, 느림)']],lsGet('velo.capModel','onnx-community/whisper-base'));
    const max=mk([['18','짧게 (18자)'],['28','보통 (28자)'],['40','길게 (40자)']],'28');
    b.append(row('언어',lang),row('정확도',model),row('한 줄 길이',max));
    const n=selected().filter(c=>c.kind==='audio'||c.kind==='video').length;
    b.append(h('p','hint',n?`선택한 클립 ${n}개의 소리로 자막을 만듭니다.`:'선택한 클립이 없어 영상에 딸린 소리 전체로 자막을 만듭니다. (배경 음악은 제외하려면 말소리 클립만 선택하세요)'));
    const bar=h('div');bar.style.cssText='height:8px;border-radius:4px;background:#ffffff1a;overflow:hidden;margin:10px 0 4px;display:none';const fill=h('div');fill.style.cssText='height:100%;width:0;background:#2fd5c5';bar.append(fill);
    const msg=h('p','hint','');b.append(bar,msg);
    const a=h('div','acts'),x=h('button',null,'닫기'),g=h('button','primary','자막 만들기');
    const ui={cancel:false,set:(t,p)=>{msg.textContent=t;bar.style.display='block';fill.style.width=(clamp(p||0,0,1)*100).toFixed(1)+'%';}};
    x.onclick=()=>{ui.cancel=true;closeModal();};
    g.onclick=async()=>{g.disabled=true;x.textContent='취소';lsSet('velo.capLang',lang.value);lsSet('velo.capModel',model.value);
      try{const k=await autoCaptions({lang:lang.value,model:model.value,max:+max.value},ui);if(ui.cancel)return;closeModal();
        toast(k?`자막 ${k}개를 만들었습니다. 틀린 글자는 자막을 눌러 고치세요. (모두 선택된 상태라 애니메이션·스타일을 한 번에 바꿀 수 있습니다)`:'말소리를 찾지 못했습니다.');}
      catch(e){if(ui.cancel||e.message==='cancel')return;g.disabled=false;x.textContent='닫기';msg.textContent='실패: '+(e.message||e);window.__capErr=String(e&&e.stack||e);}};
    a.append(x,g);b.append(a);});
}
$('bCap').onclick=captionDialog;

window.VELO_OK=1;
