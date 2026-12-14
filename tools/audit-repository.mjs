import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync,lstatSync} from 'node:fs';
import {extname} from 'node:path';
const files=execFileSync('git',['ls-files','-z']).toString().split('\0').filter(Boolean);
const inventory=[];const errors=[];
for(const p of files){
 const st=lstatSync(p);assert(st.isFile()&&!st.isSymbolicLink(),p);
 const ext=extname(p);if(!['.js','.mjs','.json','.py','.sh','.yml','.yaml','.md','.html','.svg','.txt','.cff',''].includes(ext))continue;
 const s=new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(p));assert(!s.includes('\0'),p);
 if(/\.(js|mjs)$/.test(p)){if(spawnSync(process.execPath,['--check',p]).status!==0)errors.push(p+': syntax');}
 if(ext==='.json')JSON.parse(s);
 if(ext==='.py'&&spawnSync('python3',['-c','import ast,sys,pathlib;ast.parse(pathlib.Path(sys.argv[1]).read_text())',p]).status!==0)errors.push(p+': Python syntax');
 if(ext==='.sh'&&spawnSync('bash',['-n',p]).status!==0)errors.push(p+': shell syntax');
 if(p.startsWith('.github/workflows/'))for(const m of s.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)\s*/gm)){if(!m[1].startsWith('./')&&!/@[0-9a-f]{40}$/.test(m[1]))errors.push(p+': unpinned action '+m[1]);}
 if(/^(core\.js|src\/elements\/.*\.js|gallery\/index\.html)$/.test(p)){const hits=[...s.matchAll(/\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new\s+Function\s*\(|document\.write\s*\()/g)].length;if(hits)inventory.push({p,hits});}
}
const pkg=JSON.parse(readFileSync('package.json'));for(const k of ['dependencies','devDependencies','optionalDependencies','peerDependencies'])assert(!Object.keys(pkg[k]||{}).length,k);
console.log(JSON.stringify({files:files.length,markupExecutionSinkInventory:inventory,errors},null,2));assert.deepEqual(errors,[]);
