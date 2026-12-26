const assert = require('node:assert/strict');
const fs = require('fs');
const vm = require('node:vm');
const source = fs.readFileSync('app/src/main/assets/pendentes-edicao.js', 'utf8');
const context = { console, setTimeout, clearTimeout, document: { createElement: () => ({ textContent: '', appendChild: () => {} }), querySelector: () => null, getElementById: () => null, body: {}, head: { appendChild: () => {} } }, window: null };
context.window = context;
context.addEventListener = () => {};
vm.createContext(context);
vm.runInContext(source, context);
const edit = context.JMEditPendencia;
assert.ok(edit, 'módulo de edição não encontrado');
const original = [
  { id: 'l_100_a', cliente: 'Maria', prod: 'Gás', data: '2026-11-01', tipo: 'Separar', qtd: 1, status: 'aberta', pag: 'PIX', obs: 'rota A' },
  { id: 'l_200_b', cliente: 'João', prod: 'Água', data: '2026-11-02', tipo: 'Separar', qtd: 2, status: 'aberta' }
];
const result = edit.updateRecord(original, 'l_100_a', { cliente: 'Mariana', prod: 'Água', data: '2026-11-08' });
assert.equal(result.length, 2, 'editar não pode criar registro');
assert.equal(JSON.stringify(result[0]), JSON.stringify({ ...original[0], cliente: 'Mariana', prod: 'Água', data: '2026-11-08' }));
assert.equal(result[0].id, 'l_100_a', 'id original deve ser preservado');
assert.equal(result[0].status, 'aberta', 'campos não editados devem ser preservados');
assert.equal(result[0].pag, 'PIX', 'campos financeiros não podem ser alterados por acidente');
assert.equal(JSON.stringify(result[1]), JSON.stringify(original[1]), 'outros registros não podem mudar');
assert.notStrictEqual(result, original, 'update deve persistir por nova lista sem mutar referência original');
assert.ok(edit.validate({ cliente: '', prod: 'Água', data: '2026-11-08' }).cliente, 'nome obrigatório');
assert.ok(edit.validate({ cliente: 'Maria', prod: 'Produto inválido', data: '2026-11-08' }).prod, 'produto obrigatório');
assert.ok(edit.validate({ cliente: 'Maria', prod: 'Gás', data: '08/11/2026' }).data, 'data deve usar ISO');
assert.throws(() => edit.updateRecord(original, 'inexistente', { cliente: 'X', prod: 'Gás', data: '2026-11-08' }), /não encontrado/);
assert.match(source, /jm-pend-edit-cancel/);
assert.match(source, /closeModal/);
assert.match(source, /saveLanArr\(updated\)/);
assert.doesNotMatch(source, /addLan\s*\(/, 'editar não pode chamar addLan nem gerar movimentação');
console.log('pendentes edit contract: OK');
