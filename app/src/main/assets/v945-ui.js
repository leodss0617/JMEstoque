(function(){
'use strict';
if(window.__jm945)return; window.__jm945=true;
const el=id=>document.getElementById(id);
let searchTimer; window.jmPendLimit=40;
window.jm945BuscaPendentes=()=>{ clearTimeout(searchTimer); window.jmPendLimit=40; searchTimer=setTimeout(()=>requestAnimationFrame(()=>typeof renderPendentes==='function'&&renderPendentes()),140); };
const metrics={}; window.jm945Metrics=metrics;
function measure(name,fn){const start=performance.now();try{const value=fn();metrics[name]={ms:+(performance.now()-start).toFixed(2),at:Date.now(),itens:document.querySelectorAll('#pend .card').length};return value;}catch(e){metrics[name]={ms:+(performance.now()-start).toFixed(2),at:Date.now(),error:e.message};throw e;}}
for(const name of ['show','renderDash','renderPendentes','gerarImgRelatorio']){const old=window[name];if(typeof old==='function')window[name]=function(...args){return measure(name==='show'?'aba:'+args[0]:name,()=>old.apply(this,args));};}
const totals=document.createElement('div'); totals.className='card'; totals.innerHTML='<h3>📦 Total físico do estoque</h3><label>Total físico de Gás (13kg)<input id="jm945Gas" type="number" min="0" step="1"></label><label>Total físico de Água (20L)<input id="jm945Water" type="number" min="0" step="1"></label><button class="btn" id="jm945Totals">Salvar totais físicos</button>';
const stock=el('configEstoque'); if(stock) stock.prepend(totals);
function fillTotals(){const current=calc(); if(el('jm945Gas'))el('jm945Gas').value=current.totG; if(el('jm945Water'))el('jm945Water').value=current.totA;}
fillTotals();
if(el('jm945Totals'))el('jm945Totals').onclick=async()=>{const values=[el('jm945Gas').value,el('jm945Water').value];if(values.some(x=>x.trim()===''||!Number.isSafeInteger(Number(x))||Number(x)<0)){toast('Informe inteiros maiores ou iguais a zero.','err');return;}const [gas,water]=values.map(Number);if(!await jmConfirm(`Alterar total físico para Gás ${gas} e Água ${water}? Lançamentos e pendências serão preservados.`,'Confirmar ajuste'))return;const c=loadCfg(),current=calc(),changes=[['Gás','totGas',gas,current.totG],['Água','totAgua',water,current.totA]].filter(([,k,v,p])=>p!==v);c.physicalTotalAdjustments=c.physicalTotalAdjustments||[];for(const [product,key,value,previous] of changes){c.physicalTotalAdjustments.push({at:new Date().toISOString(),product,previous,value,origin:'Config v9.4.7'});c[key]=Number(c[key])+value-previous;}saveCfgObj(c);fillTotals();if(typeof fillCfgUI==='function')fillCfgUI();if(typeof renderDash==='function')renderDash();toast('Totais físicos salvos.','ok');};
window.addEventListener('jm:resume',fillTotals); document.addEventListener('visibilitychange',()=>{if(!document.hidden)fillTotals();});
})();
