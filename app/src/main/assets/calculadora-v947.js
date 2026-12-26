(function(root){
  'use strict';

  const HISTORY_KEY = 'jm_calc_history';
  const MAX_HISTORY = 30;
  const OPS = '+-*/';

  function normalizeExpression(input){
    return String(input == null ? '' : input).replace(/[×x]/gi,'*').replace(/[÷]/g,'/').replace(/,/g,'.').replace(/\s+/g,'');
  }
  function round(value){
    const n = Number(value);
    if(!Number.isFinite(n)) throw new Error('Resultado inválido.');
    return Number(n.toFixed(10));
  }
  function tokenize(expression){
    const text=normalizeExpression(expression);
    if(!text) throw new Error('Digite uma operação.');
    const tokens=[]; let i=0; let expectValue=true;
    while(i<text.length){
      const ch=text[i];
      if((ch>='0'&&ch<='9')||ch==='.'){
        let start=i, dots=0;
        while(i<text.length && ((text[i]>='0'&&text[i]<='9')||text[i]==='.')){if(text[i]==='.')dots++;i++;}
        const raw=text.slice(start,i);
        if(dots>1 || raw==='.') throw new Error('Número inválido.');
        const n=Number(raw); if(!Number.isFinite(n)) throw new Error('Número inválido.');
        tokens.push({type:'number',value:n}); expectValue=false; continue;
      }
      if(ch==='('){tokens.push({type:'('});i++;expectValue=true;continue;}
      if(ch===')'){if(expectValue)throw new Error('Operação incompleta.');tokens.push({type:')'});i++;expectValue=false;continue;}
      if(OPS.includes(ch)){
        if(ch==='-' && expectValue){tokens.push({type:'unary'});i++;continue;}
        if(expectValue)throw new Error('Operação incompleta.');
        tokens.push({type:'op',value:ch});i++;expectValue=true;continue;
      }
      if(ch==='%'){
        if(expectValue)throw new Error('Porcentagem inválida.');
        tokens.push({type:'percent'});i++;expectValue=false;continue;
      }
      throw new Error('Entrada inválida.');
    }
    if(expectValue)throw new Error('Operação incompleta.');
    return tokens;
  }
  function evaluate(expression){
    const tokens=tokenize(expression); let pos=0;
    function primary(){
      const t=tokens[pos++];
      if(!t)throw new Error('Operação incompleta.');
      if(t.type==='unary')return -primary();
      if(t.type==='number')return t.value;
      if(t.type==='('){const v=addSub();if(!tokens[pos]||tokens[pos].type!==')')throw new Error('Parênteses inválidos.');pos++;return v;}
      throw new Error('Operação inválida.');
    }
    function postfix(){let v=primary();while(tokens[pos]&&tokens[pos].type==='percent'){v/=100;pos++;}return v;}
    function mulDiv(){let v=postfix();while(tokens[pos]&&tokens[pos].type==='op'&&'*/'.includes(tokens[pos].value)){const op=tokens[pos++].value,b=postfix();if(op==='/'&&b===0)throw new Error('Não é possível dividir por zero.');v=op==='*'?v*b:v/b;}return v;}
    function addSub(){let v=mulDiv();while(tokens[pos]&&tokens[pos].type==='op'&&'+-'.includes(tokens[pos].value)){const op=tokens[pos++].value,b=mulDiv();v=op==='+'?v+b:v-b;}return v;}
    const value=round(addSub()); if(pos!==tokens.length)throw new Error('Operação inválida.'); return {value, normalized:normalizeExpression(expression)};
  }
  function format(value){
    const rounded=round(value);
    return rounded.toLocaleString('pt-BR',{useGrouping:false,minimumFractionDigits:2,maximumFractionDigits:10});
  }
  root.JMCalculatorEngine={evaluate,format,normalizeExpression};

  let expression=''; let resultValue=null; let lastError=''; let justEvaluated=false;
  const el=id=>root.document && root.document.getElementById ? root.document.getElementById(id) : null;
  const historyRead=()=>{try{const x=JSON.parse(root.localStorage?.getItem(HISTORY_KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return []}};
  const historyWrite=items=>{try{root.localStorage?.setItem(HISTORY_KEY,JSON.stringify(items.slice(0,MAX_HISTORY)))}catch(e){}};
  function displayExpression(){return expression.replace(/\*/g,'×').replace(/\//g,'÷').replace(/\./g,',');}
  function currentNumber(){const m=expression.match(/(?:^|[+\-*/(])(-?(?:\d+(?:[.,]\d*)?|[.,]\d+))%?$/);return m?m[1]:'';}
  function preview(){
    if(!expression)return '0';
    try{return format(evaluate(expression).value)}catch(e){
      const partial=expression.replace(/[+*/-]$/,'');
      if(partial && partial!==expression){try{return format(evaluate(partial).value)}catch(_){} }
      return currentNumber().replace('.',',')||'0';
    }
  }
  function updateHistory(){
    const host=el('calcHistoryList'); if(!host)return;
    const items=historyRead();
    host.innerHTML=items.length?items.map((x,i)=>'<button type="button" class="calc-history-item" data-index="'+i+'"><span>'+escapeHtml(x.expression.replace(/\*/g,'×').replace(/\//g,'÷').replace(/\./g,','))+'</span><b>'+escapeHtml(x.result)+'</b></button>').join(''):'<div class="note">Nenhum cálculo salvo ainda.</div>';
    host.querySelectorAll('[data-index]').forEach(button=>button.addEventListener('click',()=>calcRecoverHistory(Number(button.dataset.index))));
  }
  function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function updateCalcUI(){
    const cv=el('calcVal'), ce=el('calcExpr'), status=el('calcStatus');
    if(cv)cv.textContent=lastError||((resultValue!==null&&justEvaluated)?format(resultValue):preview());
    if(ce)ce.textContent=displayExpression();
    if(status)status.textContent=lastError||((expression&&!justEvaluated)?'Resultado atualizado durante a digitação':'');
    updateHistory();
  }
  function append(value){
    lastError='';
    if(justEvaluated){expression=OPS.includes(value)?String(resultValue):'';resultValue=null;justEvaluated=false;}
    if(value===',')value='.';
    if(value==='.'){
      const current=currentNumber(); if(current.includes('.'))return; if(!current)expression+='0';
    }
    expression+=value; updateCalcUI();
  }
  function calcNum(n){append(String(n));}
  function calcOp(op){
    lastError=''; if(justEvaluated){expression=String(resultValue);resultValue=null;justEvaluated=false;}
    if(!expression){if(op==='-')expression='-';else return;}
    if(/[+*/-]$/.test(expression))expression=expression.slice(0,-1)+op;else expression+=op;
    updateCalcUI();
  }
  function calcEq(){
    if(!expression)return;
    try{
      const evaluated=evaluate(expression); resultValue=evaluated.value; justEvaluated=true; lastError='';
      const items=historyRead(); items.unshift({expression:evaluated.normalized,result:format(evaluated.value),at:new Date().toISOString()}); historyWrite(items);
    }catch(e){lastError=e.message||'Operação inválida.';resultValue=null;justEvaluated=false;}
    updateCalcUI();
  }
  function calcClear(){expression='';resultValue=null;lastError='';justEvaluated=false;updateCalcUI();}
  function calcBack(){
    lastError=''; if(justEvaluated){expression=String(resultValue??'');resultValue=null;justEvaluated=false;}
    expression=expression.slice(0,-1);updateCalcUI();
  }
  function calcPct(){if(justEvaluated){expression=String(resultValue);resultValue=null;justEvaluated=false;} if(expression && !/%$/.test(expression))expression+='%';updateCalcUI();}
  function calcRecoverHistory(index){const item=historyRead()[index];if(!item)return;expression=item.expression;resultValue=null;lastError='';justEvaluated=false;updateCalcUI();}
  function calcCopyResult(){
    const text=el('calcVal')?.textContent||'0';
    const done=()=>{if(typeof root.toast==='function')root.toast('Resultado copiado.','ok');};
    try{if(root.navigator?.clipboard?.writeText){root.navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopy(text));}else fallbackCopy(text);}catch(e){fallbackCopy(text);}
  }
  function fallbackCopy(text){try{const input=root.document.createElement('textarea');input.value=text;input.style.position='fixed';root.document.body.appendChild(input);input.select();root.document.execCommand('copy');input.remove();if(typeof root.toast==='function')root.toast('Resultado copiado.','ok');}catch(e){if(typeof root.toast==='function')root.toast('Não foi possível copiar o resultado.','err');}}
  root.calcNum=calcNum;root.calcOp=calcOp;root.calcEq=calcEq;root.calcClear=calcClear;root.calcBack=calcBack;root.calcPct=calcPct;root.calcCopyResult=calcCopyResult;root.calcRecoverHistory=calcRecoverHistory;
  root.addEventListener?.('jm:resume',updateCalcUI); root.addEventListener?.('DOMContentLoaded',updateCalcUI); setTimeout(updateCalcUI,0);
})(window);
