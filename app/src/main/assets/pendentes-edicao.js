(function(){
  'use strict';

  const style = document.createElement('style');
  style.textContent = '.jm-pend-edit-modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.68)}.jm-pend-edit-dialog{width:min(100%,440px);max-height:92vh;overflow:auto;padding:18px;border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--text);box-shadow:0 18px 60px rgba(0,0,0,.3)}.jm-pend-edit-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.jm-pend-edit-head h2{margin:0;font-size:20px}.jm-pend-edit-close{border:0;background:transparent;color:var(--muted);font-size:28px;line-height:1;cursor:pointer}.jm-pend-edit-dialog label{display:block;margin:13px 0 0;font-weight:800}.jm-pend-edit-dialog input,.jm-pend-edit-dialog select{width:100%;box-sizing:border-box;margin-top:6px}.jm-pend-edit-actions{display:flex;gap:10px;margin-top:18px}.jm-pend-edit-actions button{flex:1;margin:0}.jm-pend-edit-error{display:none;margin-top:12px;padding:10px;border-radius:10px;background:rgba(220,38,38,.1);color:#dc2626;font-weight:800;font-size:13px}@media(max-width:480px){.jm-pend-edit-modal{align-items:flex-end;padding:8px}.jm-pend-edit-dialog{max-height:90vh;border-radius:18px 18px 10px 10px;padding:16px}}';
  document.head?.appendChild(style);
  const PRODUCTS = ['Gás', 'Água'];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const isoDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value || ''));

  function validate(input){
    const errors = {};
    if(!String(input?.cliente || '').trim()) errors.cliente = 'Informe o nome do cliente.';
    if(!PRODUCTS.includes(String(input?.prod || ''))) errors.prod = 'Selecione Gás ou Água.';
    if(!isoDate(input?.data)) errors.data = 'Informe uma data válida.';
    return errors;
  }

  function updateRecord(records, id, input){
    const errors = validate(input);
    if(Object.keys(errors).length) throw new Error(Object.values(errors)[0]);
    let found = false;
    const result = records.map(record => {
      if(String(record?.id) !== String(id)) return record;
      found = true;
      return {...record, cliente:String(input.cliente).trim(), prod:String(input.prod), data:String(input.data)};
    });
    if(!found) throw new Error('Registro de pendência não encontrado.');
    return result;
  }

  window.JMEditPendencia = {validate, updateRecord};

  const relevant = record => {
    if(!record || !String(record.cliente || record.empresa || '').trim()) return false;
    const type = String(record.tipo || '');
    return typeof isSeparar === 'function' && (
      isSeparar(type) || isEntregaSep(type) || isDevolucao(type) ||
      isDeixouVazio(type) || isRetirouVazio(type) ||
      isEmprestimoConcedido(type) || isEmprestimoDevolucaoRecebida(type) ||
      !!record.faltaVazio || !!record.naoTrouxeVazio
    );
  };

  function recordsFor(name){
    const key = typeof norm === 'function' ? norm(name) : String(name).trim().toLowerCase();
    return loadLan().filter(record => {
      const owner = record.cliente || record.empresa || '';
      const same = (typeof norm === 'function' ? norm(owner) : String(owner).trim().toLowerCase()) === key;
      return same && relevant(record);
    }).sort((a,b) => String(b.data || '').localeCompare(String(a.data || '')));
  }

  function closeModal(){
    document.querySelector('.jm-pend-edit-modal')?.remove();
  }

  function showError(target, message){
    target.textContent = message || '';
    target.style.display = message ? 'block' : 'none';
  }

  function openEditor(name){
    const records = recordsFor(name);
    if(!records.length){ toast('Nenhum registro editável encontrado.', 'err'); return; }
    closeModal();
    const modal = document.createElement('div');
    modal.className = 'jm-pend-edit-modal';
    modal.innerHTML = `
      <div class="jm-pend-edit-dialog" role="dialog" aria-modal="true" aria-labelledby="jmPendEditTitle">
        <div class="jm-pend-edit-head"><h2 id="jmPendEditTitle">Editar pendência</h2><button type="button" class="jm-pend-edit-close" aria-label="Fechar">×</button></div>
        <p class="note">Edite somente o registro selecionado. O histórico e o identificador original serão preservados.</p>
        <label>Registro
          <select class="jm-pend-edit-record">${records.map((record,index)=>`<option value="${esc(record.id)}">${esc(record.data || 'Sem data')} · ${esc(record.prod || 'Produto')} · ${esc(record.tipo || 'Movimento')} · ${Number(record.qtd)||0}</option>`).join('')}</select>
        </label>
        <label>Nome do cliente<input class="jm-pend-edit-client" maxlength="120" autocomplete="name"></label>
        <label>Produto<select class="jm-pend-edit-product"><option>Gás</option><option>Água</option></select></label>
        <label>Data da pendência<input class="jm-pend-edit-date" type="date"></label>
        <div class="jm-pend-edit-error" role="alert"></div>
        <div class="jm-pend-edit-actions"><button type="button" class="btn gray jm-pend-edit-cancel">Cancelar</button><button type="button" class="btn blue jm-pend-edit-save">Salvar</button></div>
      </div>`;
    document.body.appendChild(modal);

    const recordSelect = modal.querySelector('.jm-pend-edit-record');
    const client = modal.querySelector('.jm-pend-edit-client');
    const product = modal.querySelector('.jm-pend-edit-product');
    const date = modal.querySelector('.jm-pend-edit-date');
    const error = modal.querySelector('.jm-pend-edit-error');
    const loadSelected = () => {
      const record = records.find(item => String(item.id) === String(recordSelect.value)) || records[0];
      client.value = record.cliente || record.empresa || '';
      product.value = PRODUCTS.includes(record.prod) ? record.prod : (isGas(record.prod) ? 'Gás' : 'Água');
      date.value = isoDate(record.data) ? record.data : todayStr();
      showError(error, '');
    };
    recordSelect.addEventListener('change', loadSelected);
    modal.querySelector('.jm-pend-edit-close').onclick = closeModal;
    modal.querySelector('.jm-pend-edit-cancel').onclick = closeModal;
    modal.addEventListener('click', event => { if(event.target === modal) closeModal(); });
    modal.querySelector('.jm-pend-edit-save').onclick = () => {
      const input = {cliente:client.value, prod:product.value, data:date.value};
      const errors = JMEditPendencia.validate(input);
      const message = Object.values(errors)[0];
      if(message){ showError(error, message); return; }
      try {
        const updated = JMEditPendencia.updateRecord(loadLan(), recordSelect.value, input);
        saveLanArr(updated);
        closeModal();
        renderPendentes();
        if(typeof renderDash === 'function') renderDash();
        if(typeof renderLista === 'function') renderLista();
        toast('Pendência atualizada sem criar novo lançamento.', 'ok');
      } catch(e){ showError(error, e.message || 'Não foi possível salvar.'); }
    };
    loadSelected();
    client.focus();
  }

  function decorate(){
    const root = document.getElementById('pendLista');
    if(!root) return;
    root.querySelectorAll('.card').forEach(card => {
      if(card.querySelector('.jm-pend-edit')) return;
      const nameEl = [...card.querySelectorAll('div,strong')].find(node => (node.textContent || '').trim().startsWith('👤'));
      if(!nameEl) return;
      const name = (nameEl.textContent || '').replace(/^👤\s*/, '').trim();
      const header = nameEl.parentElement;
      if(!name || !header) return;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'btn gray jm-pend-edit'; button.textContent = '✏️ Editar';
      button.style.cssText = 'width:auto;margin:0;padding:5px 10px;font-size:11px;font-weight:800';
      button.onclick = event => { event.preventDefault(); event.stopPropagation(); openEditor(name); };
      header.appendChild(button);
    });
  }

  const current = window.renderPendentes;
  if(typeof current === 'function' && !window.__jmPendEditWrapped){
    window.__jmPendEditWrapped = true;
    window.renderPendentes = function(){ const result = current.apply(this, arguments); setTimeout(decorate, 0); return result; };
  }
  window.addEventListener('jm:resume', () => setTimeout(decorate, 0));
  setTimeout(decorate, 250);
})();
