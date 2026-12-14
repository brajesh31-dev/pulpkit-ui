"""Build immutable browser, source and npm-format distribution archives."""
import hashlib,json,subprocess,sys,tarfile,zipfile,shutil
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=True)
pkg=json.loads((root/'package.json').read_text()); version=pkg['version']
assert pkg['private'] is True
subprocess.run(['npm','pack','--ignore-scripts','--pack-destination',str(out)],cwd=root,check=True)
names=['toggle','stepper','button','matrix','harvest']
paths=['LICENSE','README.md','CHANGELOG.md','core.js','pulpkit-ui.js','pulpkit-ui.d.ts','types/elements.d.ts','llms.txt','registry.json']+[f'{n}/{n}.{ext}' for n in names for ext in ['js','d.ts']]+[f'{n}/README.md' for n in names]
with zipfile.ZipFile(out/f'pulpkit-ui-{version}-browser.zip','w',zipfile.ZIP_DEFLATED) as z:
    for name in sorted(paths):
        i=zipfile.ZipInfo(name,(2020,1,1,0,0,0)); i.compress_type=zipfile.ZIP_DEFLATED; i.external_attr=0o100644<<16
        z.writestr(i,(root/name).read_bytes())
subprocess.run(['git','archive','--format=zip','--prefix=frozen-source/','--output='+str(out/f'pulpkit-ui-{version}-source.zip'),'HEAD'],cwd=root,check=True)
stage=out/'scoped'; stage.mkdir()
with tarfile.open(out/f'pulpkit-ui-{version}.tgz','r:gz') as tar: tar.extractall(stage,filter='data')
p=stage/'package/package.json'; scoped=json.loads(p.read_text()); scoped.pop('private');scoped.pop('scripts',None);scoped['name']='@brajesh31-dev/pulpkit-ui';scoped['publishConfig']={'registry':'https://npm.pkg.github.com/'};p.write_text(json.dumps(scoped,indent=2)+'\n')
subprocess.run(['npm','pack','--offline','--ignore-scripts','--pack-destination',str(out)],cwd=p.parent,check=True)
shutil.rmtree(stage)
files=sorted(x for x in out.iterdir() if x.is_file())
(out/'SHA256SUMS').write_text(''.join(f'{hashlib.sha256(x.read_bytes()).hexdigest()}  {x.name}\n' for x in files))
with zipfile.ZipFile(out/f'PulpKit-UI-v{version}-release-assets.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in [*files,out/'SHA256SUMS']: z.write(f,f.name)
with (out/'SHA256SUMS').open('a') as f:
    p=out/f'PulpKit-UI-v{version}-release-assets.zip'; f.write(f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.name}\n')
print('Built release archives and checksums')
