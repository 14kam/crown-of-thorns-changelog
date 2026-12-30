const assert=require('node:assert/strict')
global.window={notes:{}}
require('./wydania.js')
const versions=window.worldforgeReleases
if(process.argv[2])assert.equal(versions[0][0],Number(process.argv[2]))
// v122 remains reserved for resident routines. v101 is deferred until the world supports stairs and uneven terrain.
const expected=Array.from({length:Math.floor(versions[0][0])},(_,i)=>Math.floor(versions[0][0])-i).filter(id=>id!==101&&id!==122)
expected.splice(expected.indexOf(135)+1,0,134.9,134.8,134.7,134.6,134.5,134.4,134.3,134.2,134.1)
expected.splice(expected.indexOf(115),0,115.1)
expected.splice(expected.indexOf(108),0,108.1)
assert.deepEqual(versions.map(v=>v[0]),expected)
for(const lang of ['en','de','es','fr','it']){
 require('./'+lang+'.js')
 for(const [i,[id,date,title,tags,lines]] of versions.entries()){
  assert.equal(id,expected[i])
  assert(Date.parse(date)&&title&&tags.length&&lines.length)
  const entry=window.notes[lang][id]
  assert(entry?.length>1&&entry.every(s=>s.trim().length),lang+id)
 }
}
console.log('Checked',versions.length,'releases in six languages')
const fs=require('node:fs')
const path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8')
for(const [,file] of html.matchAll(/(?:src="|href="|url\()([\w.-]+\.(?:js|png))/g)){
 assert(fs.statSync(path.join(__dirname,file)).size>0,file)
}
for(const [id,date,title,tags,lines] of versions){
 assert(/^\d{4}-\d{2}-\d{2}$/.test(date)&&title.trim()&&lines.every(line=>line.trim()),String(id))
 assert(tags.every(tag=>['Świat','Walka','Grafika','Interfejs','Wydajność','Edytor','Łupy','Przeciwnicy','Poprawki','Rozgrywka'].includes(tag)),String(id))
}
