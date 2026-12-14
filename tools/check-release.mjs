import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const sourceUrl = p => new URL('../'+p, import.meta.url);
const read = p => readFileSync(sourceUrl(p), 'utf8');
const pkg = JSON.parse(read('package.json'));
const registry = JSON.parse(read('registry.json'));
const ids = ['toggle','stepper','button','matrix'];
assert.deepEqual(registry.items.map(x=>x.name).sort(), [...ids,'harvest'].sort());
assert.equal(pkg.name, 'pulpkit-ui');
assert.equal(read('VERSION').trim(),pkg.version);
assert.equal(pkg.license,'MIT');
assert.match(read('LICENSE'), /MIT License/);
assert.deepEqual(read('LICENSE').match(/^Copyright .*$/gm), ['Copyright (c) 2026 Brajesh Kumar']);
for (const entry of Object.values(pkg.exports)) for (const target of typeof entry==='string' ? [entry] : Object.values(entry)) assert(existsSync(new URL('../'+target,import.meta.url)),target);
for (const p of pkg.files) assert(existsSync(new URL('../'+p,import.meta.url)),p);
for (const id of ids) {
  const p = id+'/'+id+'.js';
  assert(read(p).includes("customElements.define('pulpkit-"+id+"'"),p);
  assert(read(id+'/index.html').includes(id+'.js'));
  assert(registry.items.find(x=>x.name===id).files.some(f=>f.path===p));
  assert(pkg.files.includes(p));
  assert(read(p).includes(read('LICENSE').trim()), 'Missing standalone copyright notice: '+p);
}
assert(pkg.files.includes('harvest/harvest.js'));
assert(read('harvest/harvest.js').includes(read('LICENSE').trim()));
assert(read('harvest/index.html').includes('harvest.js'));
const authoredSources = ids.map(id => {
  const local = `${id}/element.js`;
  return existsSync(sourceUrl(local)) ? local : `src/elements/${id}.js`;
});
const bundles = ids.map(id => `${id}/${id}.js`);
for (const p of ['harvest/harvest.js','core.js','pulpkit-ui.js',...bundles,...authoredSources]) {
  const result = spawnSync(process.execPath,['--check',sourceUrl(p).pathname],{stdio:'inherit'});
  assert.equal(result.status,0,p);
}
console.log('Release structure, component registrations, package exports and syntax verified');
