(function () {
  'use strict';
  if (window.__jmConfigV946) return;
  window.__jmConfigV946 = true;

  const el = id => document.getElementById(id);
  const cfg = () => (typeof loadCfg === 'function' ? loadCfg() : {});
  const save = value => { if (typeof saveCfgObj === 'function') saveCfgObj(value); };
  const style = document.createElement("style"); style.textContent = `.config-v946-overview{padding:20px;background:linear-gradient(135deg,var(--card),var(--sec));border:1px solid var(--line)} .config-v946-overview-head{display:flex;justify-content:space-between;gap:14px;align-items:flex-start} .config-v946-overview h2{font-size:24px;margin:4px 0} .config-v946-overview p{margin:0;color:var(--muted);font-size:13px} .eyebrow{font-size:10px;letter-spacing:.12em;font-weight:900;color:var(--red)} .config-v946-status{font-size:11px;color:#16a34a;white-space:nowrap;font-weight:800} .config-v946-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:18px} .config-v946-menu{display:grid;grid-template-columns:28px 1fr 14px;align-items:center;gap:7px;text-align:left;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--text);min-height:58px} .config-v946-menu span{font-size:20px;text-align:center}.config-v946-menu strong{font-size:12px}.config-v946-menu small{font-size:20px;color:var(--muted)} .config-v946-section{scroll-margin-top:16px;margin:18px 0 24px}.config-v946-heading{display:flex;align-items:flex-start;gap:12px;padding:4px 4px 0}.config-v946-heading h2{margin:0;font-size:19px}.config-v946-heading p{margin:3px 0 0;color:var(--muted);font-size:12px}.config-v946-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--sec);font-size:20px}.config-v946-card{margin:10px 0}.config-v946-card h3{margin:0 0 10px;font-size:15px}.config-v946-link{width:100%;padding:11px 14px;border:1px solid var(--line);border-radius:10px;background:var(--sec);color:var(--text);font-weight:800}.config-v946-switch{display:flex;align-items:center;gap:10px;text-transform:none;font-size:14px;color:var(--text)!important;margin:12px 0}.config-v946-switch input{width:20px;height:20px;margin:0}.config-v946-audit summary{font-weight:800;cursor:pointer}.config-v946-audit-row{display:grid;grid-template-columns:1fr auto;gap:4px;padding:9px 0;border-bottom:1px solid var(--line);font-size:12px}.config-v946-audit-row small{grid-column:1/-1;color:var(--muted)} body.privacy-mode .kpi b,body.privacy-mode .kpi-tile-val,body.privacy-mode .tot-box b{filter:blur(7px)} @media(max-width:480px){.config-v946-overview-head{display:block}.config-v946-status{display:block;margin-top:8px}.config-v946-grid{grid-template-columns:1fr}.config-v946-overview h2{font-size:22px}}`; document.head.appendChild(style);
  const card = (title, body) => {
    const node = document.createElement('div');
    node.className = 'card config-v946-card';
    node.innerHTML = `<h3>${title}</h3>${body}`;
    return node;
  };
  const section = (id, title, icon, description) => {
    let node = el(id);
    if (node) return node;
    node = document.createElement('div');
    node.id = id;
    node.className = 'config-v946-section';
    node.innerHTML = `<div class="config-v946-heading"><span class="config-v946-icon">${icon}</span><div><h2>${title}</h2><p>${description}</p></div></div>`;
    el('config').appendChild(node);
    return node;
  };
  const link = target => `<button type="button" class="config-v946-link" data-config-target="${target}">Abrir área</button>`;
  const scrollTo = id => {
    const node = el(id);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const config = el('config');
  if (!config) return;
  const overview = document.createElement('div');
  overview.id = 'configOverview';
  overview.className = 'card config-v946-overview';
  overview.innerHTML = `<div class="config-v946-overview-head"><div><span class="eyebrow">CENTRAL DE CONTROLE</span><h2>Configurações</h2><p>Organize a operação da JM Estoque em um só lugar.</p></div><span class="config-v946-status">● Dados locais protegidos</span></div><div class="config-v946-grid"></div>`;
  const grid = overview.querySelector('.config-v946-grid');
  const menu = [
    ['configGeral', '🏢', 'Geral e empresa'], ['configEstoqueFixos', '📦', 'Estoque'],
    ['configGas', '🔥', 'Gás'], ['configAgua', '💧', 'Água'], ['configFarmacia', '💊', 'Farmácia'],
    ['configNotificacoes', '🔔', 'Notificações'],
    ['configPagamentos', '💳', 'Pagamentos'], ['configBackup', '☁️', 'Backup e sincronização'],
    ['configAparencia', '🎨', 'Aparência'], ['configSeguranca', '🛡️', 'Segurança'], ['configSobre', 'ℹ️', 'Sobre o aplicativo']
  ];
  for (const [id, icon, label] of menu) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'config-v946-menu'; b.dataset.configTarget = id;
    b.innerHTML = `<span>${icon}</span><strong>${label}</strong><small>›</small>`;
    grid.appendChild(b);
  }
  config.prepend(overview);

  const geral = section('configGeral', 'Geral e empresa', '🏢', 'Identidade da loja e preferências de operação.');
  geral.appendChild(card('Dados da empresa', '<label for="companyName">Nome da empresa</label><input id="companyName" maxlength="80" placeholder="Drogaria JM"><label for="companyPhone">Telefone da loja</label><input id="companyPhone" inputmode="tel" maxlength="24" placeholder="(00) 00000-0000"><button type="button" class="btn" id="saveCompany">Salvar dados da empresa</button><p class="note">Esses dados ficam no aparelho e podem ser incluídos nos próximos relatórios.</p>'));

  const estoque = section('configEstoqueFixos', 'Estoque e totais físicos fixos', '📦', 'Totais físicos são a referência inicial; movimentações continuam no histórico.');
  const legacyStock = el('configEstoque');
  if (legacyStock) estoque.appendChild(legacyStock);
  const audit = document.createElement('details');
  audit.id = 'totaisAudit'; audit.className = 'card config-v946-audit';
  audit.innerHTML = '<summary>Histórico de alterações dos totais</summary><div id="totaisAuditList" class="note">Nenhuma alteração registrada.</div>';
  estoque.appendChild(audit);

  const gas = section('configGas', 'Gás', '🔥', 'Regras, operação e atalhos de botijões.');
  gas.appendChild(card('Operação de Gás', '<p class="note">O saldo de Gás é calculado pelas movimentações e pelo total físico configurado.</p>' + link('cfg')));
  const agua = section('configAgua', 'Água', '💧', 'Regras de água e separação de galões.');
  agua.appendChild(card('Operação de Água', '<p class="note">A regra de água separada pode ser ajustada em Estoque. O histórico permanece preservado.</p>' + link('cfg')));
  const farmacia = section('configFarmacia', 'Farmácia', '💊', 'Atalhos e identificação da operação de farmácia.');
  farmacia.appendChild(card('Atalho de farmácia', '<label for="farmaciaLabel">Nome exibido no atalho</label><input id="farmaciaLabel" maxlength="40" placeholder="Farmácia"><button type="button" class="btn" id="saveFarmacia">Salvar atalho</button><p class="note">O atalho do widget abre o lançamento rápido sem criar uma segunda base de dados.</p>'));

  const notify = section('configNotificacoes', 'Notificações', '🔔', 'Acompanhe pedidos recebidos e o estado do processamento.');
  notify.appendChild(card('Pedidos e alertas', '<p id="notificationEnabledStatus" class="note">Carregando estado das notificações…</p><label class="config-v946-switch"><input id="notificationEnabled" type="checkbox"><span>Ativar alertas de pedidos</span></label><button type="button" class="btn gray" id="openNotificationSettings">Abrir acesso às notificações</button>'));

  const payments = section('configPagamentos', 'Pagamentos', '💳', 'Preferência usada no preenchimento rápido e nos relatórios.');
  payments.appendChild(card('Preferência de pagamento', '<label for="defaultPayment">Forma padrão</label><select id="defaultPayment"><option value="">Perguntar sempre</option><option>PIX</option><option>Débito</option><option>Crédito</option><option>Espécie</option></select><label class="config-v946-switch"><input id="reportShowPayments" type="checkbox"><span>Exibir vendas e pagamentos nos relatórios</span></label><button type="button" class="btn" id="savePayments">Salvar pagamentos</button>'));

  const backup = section('configBackup', 'Backup e sincronização', '☁️', 'Proteja os dados e sincronize entre os aparelhos autorizados.');
  const legacyData = el('configDados');
  if (legacyData) backup.appendChild(legacyData);

  const appearance = section('configAparencia', 'Aparência', '🎨', 'Tema, contraste e leitura confortável no celular.');
  const legacyAbout = el('configSobre');
  let appearanceCard = null;
  if (legacyAbout) for (const child of Array.from(legacyAbout.children)) if ((child.textContent || '').includes('Aparência')) appearanceCard = child;
  if (appearanceCard) appearance.appendChild(appearanceCard);
  else appearance.appendChild(card('Tema', '<label class="config-v946-switch"><input id="appearanceDark" type="checkbox"><span>Usar tema escuro</span></label>'));

  const security = section('configSeguranca', 'Segurança', '🛡️', 'Privacidade local sem apagar nem alterar o histórico.');
  security.appendChild(card('Privacidade da tela', '<label class="config-v946-switch"><input id="securityLock" type="checkbox"><span>Ocultar valores sensíveis na tela</span></label><p class="note">Apenas oculta valores visuais; os dados continuam intactos e disponíveis nos relatórios e backups.</p>'));

  function applyPrivacy(on) { document.body.classList.toggle('privacy-mode', !!on); }
  function fill() {
    const c = cfg();
    if (el('companyName')) el('companyName').value = c.companyName || '';
    if (el('companyPhone')) el('companyPhone').value = c.companyPhone || '';
    if (el('farmaciaLabel')) el('farmaciaLabel').value = c.farmaciaLabel || 'Farmácia';
    if (el('defaultPayment')) el('defaultPayment').value = c.defaultPayment || '';
    if (el('reportShowPayments')) el('reportShowPayments').checked = c.reportShowSalesPayments === true;
    const dark = c.dark !== false;
    if (el('appearanceDark')) el('appearanceDark').checked = dark;
    if (el('securityLock')) el('securityLock').checked = c.securityLock === true;
    applyPrivacy(c.securityLock === true);
    if (el('notificationEnabled')) el('notificationEnabled').checked = c.notificationEnabled !== false;
    if (el('notificationEnabledStatus')) el('notificationEnabledStatus').textContent = el('notificationEnabled')?.checked ? 'Alertas de pedidos ativados.' : 'Alertas de pedidos pausados.';
    renderAudit(c);
  }
  function renderAudit(c) {
    const list = el('totaisAuditList');
    if (!list) return;
    const rows = Array.isArray(c.physicalTotalAdjustments) ? c.physicalTotalAdjustments.slice().reverse() : [];
    list.innerHTML = rows.length ? rows.slice(0, 12).map(x => `<div class="config-v946-audit-row"><b>${x.product}</b><span>${x.previous} → ${x.value}</span><small>${new Date(x.at).toLocaleString()}</small></div>`).join('') : 'Nenhuma alteração registrada.';
  }
  el('saveCompany').onclick = () => { const c = cfg(); c.companyName = el('companyName').value.trim(); c.companyPhone = el('companyPhone').value.trim(); save(c); if (typeof toast === 'function') toast('Dados da empresa salvos.', 'ok'); };
  el('saveFarmacia').onclick = () => { const c = cfg(); c.farmaciaLabel = el('farmaciaLabel').value.trim() || 'Farmácia'; save(c); if (typeof toast === 'function') toast('Atalho salvo.', 'ok'); };
  el('savePayments').onclick = () => { const c = cfg(); c.defaultPayment = el('defaultPayment').value; c.reportShowSalesPayments = el('reportShowPayments').checked; save(c); if (typeof toast === 'function') toast('Preferências de pagamento salvas.', 'ok'); };
  el('securityLock').onchange = () => { const c = cfg(); c.securityLock = el('securityLock').checked; save(c); applyPrivacy(c.securityLock); };
  const appearanceInput = el('appearanceDark') || el('optDark');
  if (appearanceInput) appearanceInput.onchange = () => { const c = cfg(); c.dark = appearanceInput.checked; save(c); if (typeof applyDark === 'function') applyDark(c.dark); };
  el('notificationEnabled').onchange = () => { const native = el('jm945Enabled'); if (native) { native.checked = el('notificationEnabled').checked; el('jm945Save')?.click(); } const c = cfg(); c.notificationEnabled = el('notificationEnabled').checked; save(c); fill(); };
  el('openNotificationSettings').onclick = () => el('jm945Access')?.click();
  document.querySelectorAll('[data-config-target]').forEach(node => node.addEventListener('click', () => { const target = node.dataset.configTarget; if (target === 'cfg') { if (typeof show === 'function') show('cfg'); return; } scrollTo(target); }));
  document.querySelectorAll('.config-v946-link').forEach(node => node.addEventListener('click', () => { if (typeof show === 'function') show(node.dataset.configTarget); }));
  const totalsButton = el('jm945Totals');
  if (totalsButton && !totalsButton.dataset.auditWrapped) { const old = totalsButton.onclick; totalsButton.dataset.auditWrapped = '1'; totalsButton.onclick = async () => { await old?.(); renderAudit(cfg()); }; }
  window.jmOpenFarmacia = function(){ const host = el("lan"); if (!host) return; let box = el("pharmacyQuickForm"); if (!box) { box = document.createElement("div"); box.id = "pharmacyQuickForm"; box.className = "card config-v946-card"; box.innerHTML = `<h2>💊 Lançamento de Farmácia</h2><p class="note">Registro rápido separado do estoque de Gás e Água.</p><label>Cliente ou destino<input id="pharmacyClient" placeholder="Nome"></label><label>Item / medicamento<input id="pharmacyItem" placeholder="Descrição"></label><label>Quantidade<input id="pharmacyQty" type="number" min="1" value="1"></label><label>Observação<textarea id="pharmacyNote" rows="2"></textarea></label><button type="button" class="btn" id="savePharmacyLaunch">Salvar lançamento de Farmácia</button><div id="pharmacyHistory" class="note"></div>`; host.prepend(box); box.querySelector("#savePharmacyLaunch").onclick = function(){ const c = cfg(); const item = el("pharmacyItem").value.trim(); const client = el("pharmacyClient").value.trim(); const qty = Number(el("pharmacyQty").value); if(!item || !client || !Number.isSafeInteger(qty) || qty < 1){ if(typeof toast === "function") toast("Informe cliente, item e quantidade válida.", "err"); return; } c.farmaciaLancamentos = Array.isArray(c.farmaciaLancamentos) ? c.farmaciaLancamentos : []; c.farmaciaLancamentos.push({id:"farmacia_" + Date.now(), at:new Date().toISOString(), client, item, qty, note:el("pharmacyNote").value.trim()}); save(c); el("pharmacyItem").value = ""; el("pharmacyNote").value = ""; if(typeof toast === "function") toast("Lançamento de Farmácia salvo.", "ok"); renderPharmacyHistory(); }; } function renderPharmacyHistory(){ const c = cfg(); const out = el("pharmacyHistory"); if(out) out.innerHTML = (c.farmaciaLancamentos || []).slice(-5).reverse().map(x => "<div>" + x.qty + "× " + x.item + " · " + x.client + "</div>").join("") || "Nenhum lançamento recente."; } show("lan"); renderPharmacyHistory(); el("pharmacyClient")?.focus(); };
  window.jmApplyDefaultPayment = function(){ const value = cfg().defaultPayment; if (!value) return; document.querySelectorAll("input[name=pag]").forEach(input => { input.checked = input.value === value; }); }; const originalShowV946 = window.show; if (typeof originalShowV946 === "function" && !window.__jmShowV946) { window.__jmShowV946 = true; window.show = function(){ const result = originalShowV946.apply(this, arguments); if (arguments[0] === "lan") setTimeout(window.jmApplyDefaultPayment, 0); return result; }; }
  window.jmConfigV946Fill = fill;
  fill();
})();
