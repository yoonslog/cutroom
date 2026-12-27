# 앱 호환 시험: 옛 설치본(resources.neu를 /tmp/shells/x버전 에 풀어 둔 것)에 지금의 velo-main.js를 얹어 켜 본다.
# 배포 전에 반드시 실행: python3 tools/test/shell.py app/velo-main.js 1.8.1,1.10.0,1.12.0 (시험 영상: /tmp/t/multi.mp4)
import asyncio,sys,functools,threading,http.server
from playwright.async_api import async_playwright
live=open(sys.argv[1],encoding='utf-8').read(); vers=sys.argv[2].split(','); shot=len(sys.argv)>3
STUB="""window.NL_VERSION='x';(()=>{const fs={};window.Neutralino={init(){},events:{on(){},off(){}},app:{exit(){},restartProcess(){}},window:{},updater:{checkForUpdates:async()=>({version:'0'}),install:async()=>{}},
os:{getPath:async()=>'C:/d',open(){},showSaveDialog:async()=>null},filesystem:{readFile:async p=>{const v=sessionStorage.getItem('fs:'+p);if(v==null)throw new Error('NE');return v;},writeFile:async(p,t)=>{try{sessionStorage.setItem('fs:'+p,t)}catch(e){}},createDirectory:async()=>{},getStats:async()=>({size:0}),remove:async()=>{}}};})();"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        for v in vers:
            h=functools.partial(type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory=f'/tmp/shells/x{v}/resources')
            srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
            ctx=await b.new_context(viewport={'width':1600,'height':900});pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:140]))
            await pg.route('**/js/neutralino.js',lambda r:r.fulfill(body=STUB,content_type='text/javascript'))
            async def lv(r): await r.fulfill(body=live,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'})
            await pg.route('https://yoonslog.github.io/cutroom/app/velo-main.js*',lv)
            await pg.goto(f'http://localhost:{srv.server_port}/');await pg.wait_for_timeout(2500)
            try: st=await pg.evaluate("[typeof VELO_VERSION==='undefined'?'?':VELO_VERSION,!!document.getElementById('bSel'),!!document.getElementById('bMonMax'),document.querySelectorAll('#quick>*').length,document.getElementById('who').textContent.slice(0,30),document.querySelectorAll('#home').length]")
            except Exception as e: st=str(e)[:100]
            ed=''
            if not errs:
                try:
                    if shot and v==vers[0]: await pg.screenshot(path='/tmp/shells/home.png')
                    await pg.locator('#create').click();await pg.wait_for_function("cur&&!$('app').hidden",timeout=8000)
                    await pg.set_input_files('#file','/tmp/t/multi.mp4');await pg.wait_for_function("P&&P.clips.length>0",timeout=30000)
                    await pg.wait_for_timeout(1200);await pg.locator('#bMonMax').click();await pg.keyboard.press('Escape')
                    await pg.evaluate("(async()=>{addTrackFx('flashW');setPlaying(true);await new Promise(r=>setTimeout(r,600));setPlaying(false);})()")
                    ed='editor ok clips=%d'%await pg.evaluate("P.clips.length")
                    if shot and v==vers[0]: await pg.screenshot(path='/tmp/shells/ed.png')
                except Exception as e: ed='EDITOR FAIL '+str(e)[:200]
            print(v,st,ed,errs[:2],flush=True);await ctx.close();srv.shutdown()
        await b.close()
asyncio.run(main())
