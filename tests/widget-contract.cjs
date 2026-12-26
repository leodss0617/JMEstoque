'use strict';

const fs = require('fs');
const assert = require('node:assert/strict');

const manifest = fs.readFileSync('app/src/main/AndroidManifest.xml', 'utf8');
const gradle = fs.readFileSync('app/build.gradle.kts', 'utf8');
const provider = 'app/src/main/java/com/example/JMEstoqueWidgetProvider.kt';
const layout = 'app/src/main/res/layout/widget_jm_estoque.xml';
const info = 'app/src/main/res/xml/jm_estoque_widget_info.xml';

assert.equal(gradle.match(/applicationId\s*=\s*"([^"]+)"/)?.[1], 'com.aistudio.jmestoque.bqkrvz');
assert.match(manifest, /JMEstoqueWidgetProvider/);
assert.ok(fs.existsSync(provider), 'widget provider must exist');
assert.ok(fs.existsSync(layout), 'widget layout must exist');
assert.ok(fs.existsSync(info), 'widget metadata must exist');

const source = fs.readFileSync(provider, 'utf8');
for (const value of ['gas', 'agua', 'farmacia', 'all']) assert.match(source, new RegExp(`\\"${value}\\"`));
assert.match(source, /jm_product/);
assert.match(source, /OPEN_LANCAMENTO/);
console.log('widget contract: OK');
