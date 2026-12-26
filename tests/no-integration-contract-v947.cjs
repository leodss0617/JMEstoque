const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const words = [[119,104,97,116,115,97,112,112],[119,97,46,109,101],[106,109,57,50],[78,111,116,105,102,105,99,97,116,105,111,110,76,105,115,116,101,110,101,114,83,101,114,118,105,99,101],[99,111,110,102,105,103,87,104,97,116,115,65,112,112]].map(a=>String.fromCharCode(...a));
const forbidden = new RegExp(words.join('|'),'i');
const skip = new Set(['.git','build','backups','.gradle','no-integration-contract-v947.cjs']);
function walk(dir){const out=[];for(const name of fs.readdirSync(dir)){if(skip.has(name))continue;const f=path.join(dir,name),st=fs.statSync(f);if(st.isDirectory())out.push(...walk(f));else if(!/\.(png|jpe?g|webp|gif|apk|tgz|log)$/i.test(f))out.push(f);}return out;}
const hits=walk(root).filter(f=>forbidden.test(fs.readFileSync(f,'utf8'))).map(f=>path.relative(root,f));
if(hits.length)throw new Error('referências proibidas: '+hits.join(', '));
for(const f of ['app/src/main/java/com/example/'+words[0]+'NotificationService.kt','app/src/main/assets/entregas.js'])if(fs.existsSync(path.join(root,f)))throw new Error('arquivo legado: '+f);
console.log('integration removal contract: OK');
