import asyncio,time
from playwright.async_api import async_playwright
PJ=open('/tmp/shells/x1.12.0/resources/js/peerjs.min.js').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        errs=[];pages=[]
        async def mk(name,col):
            ctx=await b.new_context(viewport={'width':1500,'height':900});pg=await ctx.new_page()
            pg.on('pageerror',lambda e:errs.append(name+' '+str(e)[:200]))
            await ctx.add_init_script("window.PEER_OPTS={host:'127.0.0.1',port:9000,path:'/p',config:{iceServers:[]}};if(!localStorage.getItem('cutroom.profile'))localStorage.setItem('cutroom.profile',JSON.stringify({name:'%s',color:'%s'}));"%(name,col))
            await ctx.route('**/peerjs.min.js',lambda r:r.fulfill(body=PJ,content_type='text/javascript'))
            await pg.goto('http://localhost:8765/app/');await pg.wait_for_timeout(1200);pages.append(pg);return pg
        H=await mk('호스트','#ff8844');A=await mk('철수','#44aaff');B=await mk('영희','#88ff66')
        await H.evaluate("(async()=>{lsSet('velo.atkAuto',false);const r=newRecord('함께',1280,720);await openProject(r,true);})()")
        await A.evaluate("lsSet('velo.atkAuto',false)");await B.evaluate("lsSet('velo.atkAuto',false)")
        await H.set_input_files('#file','/tmp/t/big330.mp4');await H.wait_for_function("P.clips.length>0",timeout=60000);await H.wait_for_timeout(1500)
        await H.evaluate("p2pHost()");await H.wait_for_function("net.role==='host'",timeout=15000);code=await H.evaluate("net.code");await H.evaluate("closeModal()")
        t=time.time();await A.evaluate(f"p2pJoin('{code}')");await A.wait_for_function("net.role==='guest'&&cur",timeout=20000)
        await A.wait_for_timeout(1500);print('progress:',await A.evaluate("$('netInfo').textContent"))
        # chat during transfer
        await A.locator('#bChat').click();await A.locator('#chatIn').fill('안녕하세요 <b>테스트</b>');await A.locator('#chatIn').press('Enter')
        await H.wait_for_function("chatLog.length>0",timeout=20000);print('host chat',await H.evaluate("[chatLog[0].name,chatLog[0].text,$('bChat').textContent,playing]"),'latency ok',round(time.time()-t,1))
        await A.wait_for_function("Object.values(S).filter(s=>s.type==='video').every(s=>s.file&&!s.offline)",timeout=120000)
        print('A got 330MB in',round(time.time()-t,1),'s',await A.evaluate("Object.values(S).find(s=>s.type==='video').file.size"))
        await B.evaluate(f"p2pJoin('{code}')");await B.wait_for_function("net.role==='guest'&&cur",timeout=20000);await B.wait_for_timeout(500)
        print('B history',await B.evaluate("chatLog.map(m=>m.text)"))
        await H.locator('#bChat').click();await H.locator('#chatIn').fill('반갑습니다');await H.locator('#chatIn').press('Enter')
        # guest A adds a new video → should reach host and B
        await A.set_input_files('#file','/tmp/t/src20.mp4');
        for pg,n in((H,'host'),(B,'B')):
            await pg.wait_for_function("Object.values(S).filter(s=>s.type==='video').length===2&&Object.values(S).filter(s=>s.type==='video').every(s=>s.file&&!s.offline)",timeout=120000);print(n,'has both videos')
        await A.screenshot(path='/tmp/t/co.png')
        print('B chat',await B.evaluate("chatLog.map(m=>m.name+':'+m.text)"))
        await H.evaluate("p2pReset()");await B.wait_for_function("!net.role",timeout=15000)
        # B restarts app
        await B.wait_for_timeout(2500);await B.reload();await B.wait_for_timeout(1500)
        await B.evaluate("openProject(projects.mine[0],false)");await B.wait_for_function("cur",timeout=9000);await B.wait_for_timeout(1000)
        print('B after restart: offline?',await B.evaluate("Object.values(S).filter(s=>s.type==='video').map(s=>[s.name,!!s.offline,s.file&&s.file.size])"),'vault',await B.evaluate("(async()=>(await vaultLoad()).map(e=>[e.name,e.st]))()"),'chat hidden',await B.evaluate("$('bChat').hidden"))
        print('ERR',errs);await b.close()
asyncio.run(main())
