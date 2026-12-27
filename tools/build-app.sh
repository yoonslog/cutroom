#!/bin/bash
export LANG=C.UTF-8 LC_ALL=C.UTF-8
# Velo Windows 앱 빌드: update/resources.neu, download/Velo-Windows.zip, download/Velo-Setup.exe
# 필요: node, npx(@electron/asar), python3+PIL, makensis, /tmp/rs(resedit,pe-library)
set -e
VER=$(grep -oP "VELO_VERSION='\K[^']+" app/index.html)
ROOT=$(pwd); W=/tmp/velo-build; rm -rf $W; mkdir -p $W
npx -y @electron/asar extract update/resources.neu $W/ex
# 앱 화면: 웹용 스크립트 태그를 앱용(로컬 파일)으로 바꾼다
python3 - "$W/ex/resources/index.html" <<'PY'
import sys;src=open('app/index.html',encoding='utf-8').read()
a='<script src="../fb-config.js"></script>\n<script>window.CUTROOM_WEB=true;</script>\n<script src="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js"></script>'
assert src.count(a)==1,'script tags changed'
loader='''<script>
(function(){
  function ver(t){var m=/VELO_VERSION='([\\d.]+)'/.exec(t||'');return m?m[1].split('.').map(Number):[0];}
  function newer(a,b){a=ver(a);b=ver(b);for(var i=0;i<4;i++){var x=a[i]||0,y=b[i]||0;if(x!==y)return x>y;}return false;}
  function exec(t){var s=document.createElement('script');s.textContent=t;document.body.appendChild(s);}
  function run(live){
    var t=document.getElementById('velo-main').textContent;
    var bad=null;try{bad=sessionStorage.getItem('velo.badlive');}catch(e){}
    if(live&&live.length>50000&&newer(live,t)&&bad!==ver(live).join('.')){
      window.VELO_OK=0;exec(live);
      if(!window.VELO_OK){var again=false;try{sessionStorage.setItem('velo.badlive',ver(live).join('.'));again=sessionStorage.getItem('velo.badlive')===ver(live).join('.');}catch(e){}if(again)location.reload();}
      return;
    }
    exec(t);
  }
  try{
    if(!window.Neutralino){run();return;}
    Neutralino.init();window.__nlInit=1;
    (async function(){
      try{
        var dir=(await Neutralino.os.getPath('data'))+'/Velo';window.VELO_DIR=dir;var txt=null;
        try{txt=await Neutralino.filesystem.readFile(dir+'/velo-data.json');}catch(e){}
        if(!txt){try{txt=await Neutralino.filesystem.readFile(dir+'/velo-data.json.bak');}catch(e){}}
        if(txt){var o=JSON.parse(txt);for(var k in o){if(localStorage.getItem(k)==null)localStorage.setItem(k,o[k]);}}
      }catch(e){}
      var live=null,cf=window.VELO_DIR+'/velo-main-live.js';
      try{
        var ac=new AbortController();var to=setTimeout(function(){ac.abort();},3500);
        var r=await fetch('https://yoonslog.github.io/cutroom/app/velo-main.js?t='+Date.now(),{cache:'no-store',signal:ac.signal});
        clearTimeout(to);
        if(r.ok){var tx=await r.text();if(tx.indexOf("VELO_VERSION='")>=0&&tx.length>50000){live=tx;try{await Neutralino.filesystem.createDirectory(window.VELO_DIR);}catch(e){}try{await Neutralino.filesystem.writeFile(cf,tx);}catch(e){}}}
      }catch(e){}
      if(!live){try{live=await Neutralino.filesystem.readFile(cf);}catch(e){}}
      window.VELO_LIVE=!!live;
      run(live);
    })();
  }catch(e){run();}
})();
</script>'''
src=src.replace(a,'<script src="js/neutralino.js"></script>\n<script src="js/peerjs.min.js"></script>\n<script src="fb-config.js"></script>\n'+loader)
# 본문 스크립트(로더 바로 뒤의 <script>)를 실행 보류 상태로 바꾼다
j=src.index('<script>\n',src.index(loader)+len(loader))
src=src[:j]+'<script type="text/plain" id="velo-main">\n'+src[j+len('<script>\n'):]
open(sys.argv[1],'w',encoding='utf-8').write(src)
k=src.index('</script>',j);main=src[j+len('<script type="text/plain" id="velo-main">\n'):k]
# 설치된 앱은 화면 틀(HTML·CSS)이 옛 버전일 수 있다. 바로 받는 스크립트가 자기 버전의 틀을 함께 들고 가서 먼저 갈아 끼운다.
import json
css=src[src.index('<style>')+7:src.index('</style>')]
body=src[src.index('<body>')+6:src.index('<script src="js/neutralino.js">')]
assert '<script' not in body and 'VELO_VERSION=' not in body+css
pro='"use strict";\n(function(css,body){var st=document.querySelector("head style")||document.head.appendChild(document.createElement("style"));st.textContent=css;'\
 'Array.prototype.slice.call(document.body.children).forEach(function(e){if(e.tagName!=="SCRIPT")e.remove();});'\
 'document.body.insertAdjacentHTML("afterbegin",body);})('+json.dumps(css,ensure_ascii=False)+','+json.dumps(body,ensure_ascii=False)+');\n'
open('app/velo-main.js','w',encoding='utf-8').write(pro+main+'\nwindow.VELO_OK=1;\n')
PY
cp app/favicon.png app/logo.png $W/ex/resources/; cp app/logo.png $W/ex/resources/icons/appIcon.png
cp fb-config.js $W/ex/resources/fb-config.js 2>/dev/null || true
python3 - "$W/ex/neutralino.config.json" "$VER" <<'PY'
import json,sys;p=sys.argv[1];c=json.load(open(p))
c['applicationId']='kr.cutroom.app';c['port']=52817;c['version']=sys.argv[2]
w=c['modes']['window'];w['title']='Velo';w['icon']='/resources/icons/appIcon.png';w['exitProcessOnClose']=True
c['cli']['binaryName']='Velo'
json.dump(c,open(p,'w'),indent=2,ensure_ascii=False)
PY
npx -y @electron/asar pack $W/ex update/resources.neu
# 실행 파일 + 아이콘
python3 -c "
from PIL import Image
Image.open('app/logo.png').convert('RGBA').save('$W/Velo.ico',sizes=[(16,16),(24,24),(32,32),(48,48),(64,64),(128,128),(256,256)])"
node /tmp/rs/seticon.js installer/base.exe $W/Velo.ico $W/Velo.exe
mkdir -p $W/Velo; cp $W/Velo.exe update/resources.neu $W/Velo/; cp $W/Velo.ico $W/Velo/Velo.ico
sed "s/{VER}/$VER/" installer/README-first.txt > $W/Velo/읽어주세요.txt
rm -f download/Velo-Windows.zip; (cd $W && zip -qr $ROOT/download/Velo-Windows.zip Velo)
cp $W/Velo/읽어주세요.txt $W/Velo/README-first.txt
makensis -V2 -DOUTFILE=$ROOT/download/Velo-Setup.exe -DICONFILE=$W/Velo.ico -DSRCDIR=$W/Velo -DAPPVER=$VER installer/velo.nsi
# 예전 주소로 받는 사람도 새 파일을 받도록 같은 파일을 옛 이름으로도 둔다
cp download/Velo-Setup.exe download/CutRoom-Setup.exe; cp download/Velo-Windows.zip download/CutRoom-Windows.zip
echo "built v$VER"; ls -la download update/resources.neu
