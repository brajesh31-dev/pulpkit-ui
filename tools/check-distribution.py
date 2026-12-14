"""Check local package-manager installation and actual hosted shadcn item consumption."""
import json, os, subprocess, tempfile, tarfile
from pathlib import Path
from urllib.request import urlopen
ROOT=Path(__file__).resolve().parents[1]
PKG=json.loads((ROOT/'package.json').read_text())
NAMES=['toggle','stepper','button','matrix','harvest','citrus-tabs','orchard-combobox','pectin-chips','zest-choice','preserve-palette']
ENV={**os.environ,'CI':'true','NO_COLOR':'1'}
def run(args,cwd=ROOT):
    subprocess.run(args,cwd=cwd,check=True,timeout=240,env=ENV,stdin=subprocess.DEVNULL)
def dump(path,data): path.write_text(json.dumps(data,indent=2)+'\n')
with tempfile.TemporaryDirectory(prefix='pulpkit-distribution-') as d:
    tmp=Path(d)
    mode=os.getenv('CHECK_MODE','npm')
    if mode=='registry':
        built=tmp/'registry'
        run(['node','tools/hosted-registry.mjs',str(built)])
        app=tmp/'app'; app.mkdir()
        dump(app/'package.json',{'name':'pulpkit-registry-fixture','version':'0.0.0','private':True,'type':'module','dependencies':{'react':'19.1.1'},'devDependencies':{'vite':'7.1.7'}})
        dump(app/'tsconfig.json',{'compilerOptions':{'baseUrl':'.','paths':{'@/*':['./src/*']}}})
        dump(app/'components.json',{'$schema':'https://ui.shadcn.com/schema.json','style':'new-york','rsc':False,'tsx':True,'tailwind':{'config':'','css':'src/index.css','baseColor':'neutral','cssVariables':True,'prefix':''},'aliases':{'components':'@/components','utils':'@/lib/utils','ui':'@/components/ui','lib':'@/lib','hooks':'@/hooks'},'iconLibrary':'lucide'})
        (app/'src').mkdir(); (app/'src/index.css').write_text('/* fixture */\n')
        (app/'public').mkdir(); (app/'public/sentinel.txt').write_text('unchanged\n')
        from functools import partial
        from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
        from threading import Thread
        with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(built))) as server:
            thread=Thread(target=server.serve_forever,daemon=True); thread.start()
            try:
                base=f'http://127.0.0.1:{server.server_port}'
                run(['npx','--yes','shadcn@4.24.1','add',*[f'{base}/{n}.json' for n in NAMES],'--yes','--overwrite'],app)
                for n in NAMES:
                    assert (app/'public/pulpkit-ui'/f'{n}.js').read_bytes().rstrip(b'\n')==(ROOT/n/f'{n}.js').read_bytes().rstrip(b'\n'),n
                assert (app/'public/pulpkit-ui/LICENSE').read_bytes().rstrip(b'\n')==(ROOT/'LICENSE').read_bytes().rstrip(b'\n')
                assert (app/'public/sentinel.txt').read_text()=='unchanged\n'
            finally: server.shutdown(); thread.join()
        print(f'PASS {len(NAMES)} shadcn CLI installs with exact source and license')
    else:
        commands={'npm':['npm','install','--offline','--ignore-scripts','--no-audit','--no-fund'],'pnpm':['npx','--yes','--package=pnpm@12.29.0','--','pnpm','install','--offline','--ignore-scripts','--no-frozen-lockfile'],'yarn':['npx','--yes','--package=yarn@1.22.22','--','yarn','install','--offline','--ignore-scripts','--non-interactive'],'bun':['npx','--yes','--package=bun@1.3.4','--','bun','install','--ignore-scripts','--no-progress']}
        run(['npm','pack','--ignore-scripts','--pack-destination',str(tmp)])
        archive=tmp/f"pulpkit-ui-{PKG['version']}.tgz"
        app=tmp/'app';app.mkdir()
        dump(app/'package.json',{'name':'pulpkit-consumer','version':'0.0.0','private':True,'dependencies':{'pulpkit-ui':'file:'+str(archive)}})
        run(commands[mode],app)
        installed=app/'node_modules/pulpkit-ui'
        with tarfile.open(archive,'r:gz') as tar:
            for item in tar.getmembers():
                assert item.isfile() and item.name.startswith('package/')
                name=item.name.removeprefix('package/')
                assert (installed/name).read_bytes()==tar.extractfile(item).read()==(ROOT/name).read_bytes(),name
        print('PASS',mode,'exact archive and installed file parity')
