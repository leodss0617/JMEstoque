'use strict';
const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('app/src/main/assets/widget-launch.js', 'utf8');
const events = {};
const nodes = new Map();
function node(id) { return nodes.get(id) || nodes.set(id, { id, checked: false, focusCount: 0, focus() { this.focusCount++; } }).get(id); }
let pharmacyOpens = 0;
const context = { window: { __jmWidgetLaunch: false, jmOpenFarmacia: () => { pharmacyOpens++; }, addEventListener: (name, fn) => { events[name] = fn; } }, document: { getElementById: node }, show: id => { context.shown = id; }, jmOpenFarmacia: () => { pharmacyOpens++; }, syncProd: () => { context.synced = true; context.syncCount = (context.syncCount || 0) + 1; }, console };
vm.createContext(context);
vm.runInContext(source, context);
assert.equal(typeof events['jm:widget-launch'], 'function');
for (const product of ['gas', 'agua', 'farmacia', 'all']) {
  context.shown = null; context.synced = false;
  events['jm:widget-launch']({ detail: { product } });
  if (product === 'farmacia') assert.equal(pharmacyOpens, 1);
  assert.equal(context.shown, 'lan');
  assert.equal(node('fCliente').focusCount > 0, true);
}
assert.equal(node('rpAgua').checked, true);
assert.equal(context.syncCount > 0, true);
events['jm:widget-launch']({ detail: { product: 'invalid' } });
console.log('widget launch: OK');
