'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('app/src/main/assets/index.html', 'utf8') + fs.readFileSync('app/src/main/assets/config-v946.js', 'utf8');
const required = {
  geral: 'configGeral', estoque: 'configEstoqueFixos', gas: 'configGas', agua: 'configAgua',
  farmacia: 'configFarmacia', notificacoes: 'configNotificacoes',
  pagamentos: 'configPagamentos', backup: 'configBackup', aparencia: 'configAparencia',
  seguranca: 'configSeguranca', sobre: 'configSobre'
};
for (const [name, id] of Object.entries(required)) assert.ok(html.includes("section('" + id + "'") || html.includes('id="' + id + '"'), "missing section: " + name);
for (const id of ["companyName","companyPhone","securityLock","notificationEnabled"]) assert.ok(html.includes("id=\"" + id + "\""), "missing control: " + id); assert.ok(html.includes("totaisAudit"), "missing control: totaisAudit");
assert.match(html, /jmApplyDefaultPayment/); assert.match(html, /farmaciaLancamentos/);
assert.match(html, /physicalTotalAdjustments/);
console.log('configuration UI contract: OK');
