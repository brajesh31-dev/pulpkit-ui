import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createRequire} from 'node:module';

const parts=['citrus-tabs','orchard-combobox','pectin-chips','zest-choice','preserve-palette'];
const mode=process.argv.slice(2);
assert(mode.length<=2 && (!mode.length || (mode[0]==='--out' && mode[1])), 'Use --out <directory> or run without flags.');
const temp=mkdtempSync(join(tmpdir(),'pulpkit-components-'));
const archiveDir=mode.length?resolve(mode[1]):join(temp,'archives');
mkdirSync(archiveDir,{recursive:true});
const root=new URL('../',import.meta.url);
const npm=process.platform==='win32'?'npm.cmd':'npm';
const run=(args,cwd)=>{
  const p=spawnSync(npm,args,{cwd,encoding:'utf8',shell:process.platform==='win32'});
  assert.equal(p.status,0,p.stderr||p.stdout);return p.stdout;
};
try{
  const manifest=[];
  for(const part of parts){
    const source=new URL(part+'/',root);
    const name='@brajesh31-dev/pulpkit-ui-'+part;
    const data=JSON.parse(readFileSync(new URL('package.json',source),'utf8'));
    assert.equal(data.name,name);
    assert.equal(data.license,'MIT');
    assert(!data.private && !data.scripts && !Object.keys(data.dependencies??{}).length);
    assert.equal(data.repository.directory,part);
    const result=JSON.parse(run(['pack','--offline','--ignore-scripts','--json','--pack-destination',archiveDir],source))[0];
    assert.equal(result.name,name);
    assert.deepEqual(result.files.map(file=>file.path).sort(),['LICENSE','README.md','package.json',part+'.d.ts',part+'.js'].sort());
    const fixture=join(temp,part);
    mkdirSync(fixture);
    writeFileSync(join(fixture,'package.json'),'{"private":true}\n');
    const archive=join(archiveDir,result.filename);
    run(['install','--offline','--ignore-scripts','--no-audit','--no-fund',archive],fixture);
    const check=createRequire(join(fixture,'package.json'));
    assert(check.resolve(name).endsWith(part+'.js'));
    assert(existsSync(join(fixture,'node_modules',name,part+'.d.ts')));
    const checksum=createHash('sha256').update(readFileSync(archive)).digest('hex');
    manifest.push({name,version:data.version,archive:result.filename,sha256:checksum,integrity:result.integrity});
  }
  if(mode.length)writeFileSync(join(archiveDir,'gallery-components.json'),JSON.stringify(manifest,null,2)+'\n');
  console.log('Offline archive and installation verified for '+manifest.map(p=>p.name+'@'+p.version).join(', '));
}finally{rmSync(temp,{recursive:true,force:true});}
