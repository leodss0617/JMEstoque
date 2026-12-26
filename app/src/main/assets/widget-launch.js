(function () {
  'use strict';
  if (window.__jmWidgetLaunch) return;
  window.__jmWidgetLaunch = true;

  function openLaunch(product) {
    if (typeof show === 'function') show('lan');
    if (product === 'farmacia' && typeof window.jmOpenFarmacia === 'function') { window.jmOpenFarmacia(); return; }
    if (product === 'gas' || product === 'agua') {
      const id = product === 'gas' ? 'rpGas' : 'rpAgua';
      const radio = document.getElementById(id);
      if (radio) {
        radio.checked = true;
        if (typeof syncProd === 'function') syncProd();
      }
    }
    const client = document.getElementById('fCliente');
    if (client && typeof client.focus === 'function') client.focus();
  }

  window.addEventListener('jm:widget-launch', event => {
    const product = event && event.detail && event.detail.product;
    if (['gas', 'agua', 'farmacia', 'all'].includes(product)) openLaunch(product);
  });
})();
