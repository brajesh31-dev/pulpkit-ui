import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url));
const out = resolve(process.argv[2] || '_pages/r');
const registry = JSON.parse(readFileSync(resolve(root,'registry.json'),'utf8'));
const license = readFileSync(resolve(root,'LICENSE'),'utf8');
mkdirSync(out,{recursive:true});
const put=(name,data)=>writeFileSync(resolve(out,name),JSON.stringify(data,null,2)+'\n');
for(const item of registry.items){
  assert(/^[a-z-]+$/.test(item.name));
  const files=item.files.map(f=>{assert.equal(f.path,item.name+'/'+item.name+'.js');return {...f,content:readFileSync(resolve(root,f.path),'utf8')};});
  files.push({path:'LICENSE',type:'registry:file',target:'~/public/pulpkit-ui/LICENSE',content:license});
  put(item.name+'.json',{$schema:'https://ui.shadcn.com/schema/registry-item.json',...item,files});
}
put('registry.json',registry);
console.log('Hosted registry items generated:',registry.items.length);
