import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
const root=new URL('../',import.meta.url).pathname;
const dir=mkdtempSync(join(tmpdir(),'pulpkit-package-'));
const npm=process.platform==='win32'?'npm.cmd':'npm';
function run(args,cwd){
  const r=spawnSync(npm,args,{cwd,encoding:'utf8',shell:process.platform==='win32'});
  assert.equal(r.status,0,r.stderr||r.stdout);return r.stdout;
}
try {
  const pack=JSON.parse(run(['pack','--ignore-scripts','--json','--pack-destination',dir],root))[0];
  assert(pack.files.some(f=>f.path==='LICENSE'));
  assert(pack.files.some(f=>f.path==='pulpkit-ui.d.ts'));
  assert(!pack.files.some(f=>f.path.startsWith('.github/')||f.path.startsWith('tools/')));
  writeFileSync(join(dir,'package.json'),'{"private":true}\n');
  run(['install','--offline','--ignore-scripts','--no-audit','--no-fund',join(dir,pack.filename)],dir);
  const req=createRequire(join(dir,'package.json'));
  const installed=JSON.parse(readFileSync(req.resolve('pulpkit-ui/package.json'),'utf8'));
  assert.equal(installed.version,pack.version);
  for(const [key,entry] of Object.entries(installed.exports)){
    const expected=typeof entry==='string'?entry:entry.default;
    assert(req.resolve('pulpkit-ui'+(key==='.'?'':key.slice(1))).endsWith(expected.slice(2)),key);
  }
  console.log('Offline archive installation and all package export paths passed:',pack.filename);
}finally{rmSync(dir,{recursive:true,force:true});}
