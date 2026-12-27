import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':1500,'height':950});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:250]))
        await pg.goto('http://localhost:8765/app/');await pg.wait_for_timeout(1200)
        await pg.evaluate("(async()=>{lsSet('velo.atkAuto',false);await openProject(newRecord('작품A',1280,720),true);})()")
        # A) picker-style import: only a handle to the 'original' is remembered
        await pg.evaluate("""(async()=>{const r=await fetch('/diag/speech.mp4');const bl=await r.blob();const d=await navigator.storage.getDirectory(),h2=await d.getFileHandle('원본.mp4',{create:true}),w=await h2.createWritable();await w.write(bl);await w.close();
          const f=await h2.getFile();f._h=h2;await importFiles([f]);})()""");await pg.wait_for_timeout(1500)
        print('A',await pg.evaluate("vault.map(e=>[e.name,e.st,e.size])"),'idb is handle',await pg.evaluate("(async()=>IS_HANDLE(await idbDo('readonly',st=>st.get(vault[0].id))))()"))
        # B) plain file
        await pg.set_input_files('#file','/tmp/t/multi.mp4');await pg.wait_for_function("vault.length===2",timeout=30000)
        # delete from bin, delete original
        await pg.evaluate("(async()=>{removeSource(Object.values(S).find(s=>s.name==='multi').id);const d=await navigator.storage.getDirectory();await d.removeEntry('원본.mp4');await saveNow(true);})()")
        print('toast',await pg.evaluate("$('toast').textContent"))
        await pg.reload();await pg.wait_for_timeout(1200);await pg.evaluate("openProject(projects.mine[0],false)");await pg.wait_for_timeout(1200)
        print('original deleted, project reopened:',await pg.evaluate("Object.values(S).filter(s=>s.type==='video').map(s=>[s.name,!!s.offline,s.file&&s.file.size])"))
        # delete the whole project, then use the vault from home
        await pg.evaluate("goHome()");await pg.wait_for_timeout(600);await pg.evaluate("(async()=>{await deleteProjectNow(projects.mine[0]);renderHome();})()")
        await pg.locator('#bVault').click();await pg.wait_for_selector('.vitem');await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/t/vault.png')
        print('after project delete vault',await pg.locator('.vitem').count(),await pg.evaluate("projects.mine.length"))
        await pg.locator('.vitem:has-text("원본") button:has-text("새 작품으로")').click();await pg.wait_for_function("cur&&P.clips.length>0",timeout=20000);await pg.wait_for_timeout(800)
        print('new project',await pg.evaluate("[cur.name,P.clips.map(c=>c.kind),Object.values(S).filter(s=>s.type==='video').map(s=>[s.name,!!s.offline])]"))
        await pg.locator('#binBar button:has-text("저장고")').click();await pg.wait_for_selector('.vitem');await pg.locator('.vitem:has-text("multi") button:has-text("넣기")').click();await pg.wait_for_timeout(600)
        print('inserted',await pg.evaluate("Object.values(S).filter(s=>s.type==='video').map(s=>s.name)"))
        await pg.evaluate("seek(1)");await pg.wait_for_timeout(700)
        # remove from vault
        await pg.evaluate("goHome()");await pg.wait_for_timeout(500);await pg.locator('#bVault').click();await pg.wait_for_selector('.vitem')
        await pg.locator('.vitem:has-text("multi") input').check();await pg.locator('#box button:has-text("고른 1개 지우기")').click();await pg.locator('#box .acts button.primary').click();await pg.wait_for_timeout(700)
        print('after vault delete',await pg.evaluate("vault.map(e=>e.name)"));await pg.reload();await pg.wait_for_timeout(1000);await pg.locator('#bVault').click();await pg.wait_for_selector('.vitem');print('after restart',await pg.evaluate("vault.map(e=>[e.name,e.st])"))
        print('ERR',errs);await b.close()
asyncio.run(main())
