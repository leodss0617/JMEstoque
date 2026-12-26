const assert = require('assert');
const vm = require('vm');
const fs = require('fs');
const source = fs.readFileSync('app/src/main/assets/calculadora-v947.js', 'utf8');
const store = {};
const elements = {calcVal:{textContent:''},calcExpr:{textContent:''},calcStatus:{textContent:''},calcHistoryList:{innerHTML:'',querySelectorAll:()=>[]}};
const context = {
  console,
  Date,
  setTimeout,
  clearTimeout,
  navigator: {},
  localStorage: {getItem:k=>Object.prototype.hasOwnProperty.call(store,k)?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>delete store[k]},
  document: {getElementById:id=>elements[id]||null, querySelector:()=>null, createElement:()=>({style:{},select(){}}), body:{appendChild(){}}},
  window: null,
  addEventListener(){}
};
context.window = context;
vm.createContext(context);
vm.runInContext(source, context);
const E = context.JMCalculatorEngine;
assert(E, 'engine should be exposed');
const value = expression => E.evaluate(expression).value;
assert.strictEqual(value('125 + 50 + 30 + 20'), 225);
assert.strictEqual(value('100 - 25'), 75);
assert.strictEqual(value('12,50 + 7.50'), 20);
assert.strictEqual(value('10% * 200'), 20);
assert.strictEqual(value('200 * 10%'), 20);
assert.strictEqual(value('8 / 2 * 3'), 12);
assert.strictEqual(E.format(20), '20,00');
assert.strictEqual(E.format(20.5), '20,50');
assert.throws(() => E.evaluate('10 / 0'), /zero/i);
assert.throws(() => E.evaluate('12 +'), /incompleta|inválida/i);
context.addLan = () => { throw new Error('calculator must not create launch'); };
context.calcNum('1'); context.calcNum('2'); context.calcNum(','); context.calcNum('5'); context.calcOp('+'); context.calcNum('7'); context.calcNum(','); context.calcNum('5'); context.calcEq();
assert.strictEqual(elements.calcVal.textContent, '20,00');
context.calcOp('+'); context.calcNum('5'); context.calcEq();
assert.strictEqual(elements.calcVal.textContent, '25,00');
const history = JSON.parse(store.jm_calc_history);
assert.strictEqual(history.length, 2);
assert.strictEqual(history[0].result, '25,00');
context.calcRecoverHistory(1); context.calcEq();
assert.strictEqual(elements.calcVal.textContent, '20,00');
context.calcClear(); context.calcNum('1'); context.calcNum('0'); context.calcOp('/'); context.calcNum('0'); context.calcEq();
assert.match(elements.calcVal.textContent, /zero/i);
assert.strictEqual(JSON.parse(store.jm_calc_history).length, 3);
console.log('OK calculator engine, continuous UI, decimals, history, recovery, zero division, no launch writes');
