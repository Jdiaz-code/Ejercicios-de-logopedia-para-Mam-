/* =========================================================
   SECCIÓN "MEDICINAS" — solo consulta, con fotos
   Uso:  Medicinas.montar(document.getElementById('donde'), { ruta: 'medicinas/' })
   Necesita cargar antes:  medicinas/datos.js
   No usa librerías, no guarda nada, no toca el resto de la app.
   Todo su estilo va bajo la clase .mdx para no chocar con tu CSS.
   ========================================================= */
(function () {
  const CSS = `
.mdx{--mdx-pri:#0f766e;--mdx-acc:#fb923c;--mdx-bg:#f4f7f6;--mdx-card:#fff;--mdx-tx:#1f2933;--mdx-mut:#64748b;--mdx-line:#e2e8f0;
  font:17px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--mdx-tx);background:var(--mdx-bg);border-radius:20px;padding:14px;max-width:900px;margin:0 auto;box-sizing:border-box}
.mdx *{box-sizing:border-box}
.mdx h2{margin:0 0 2px;font-size:22px}
.mdx .mdx-sub{color:var(--mdx-mut);margin:0 0 12px;font-size:15px}
.mdx .mdx-vista{display:flex;gap:8px;margin-bottom:12px}
.mdx .mdx-vista button{flex:1;border:0;border-radius:12px;padding:11px;font:inherit;font-weight:700;cursor:pointer;background:#e6f4f1;color:var(--mdx-pri);min-height:46px}
.mdx .mdx-vista button.on{background:var(--mdx-pri);color:#fff}
.mdx .mdx-tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x mandatory}
.mdx .mdx-tab{flex:0 0 auto;scroll-snap-align:start;border:2px solid transparent;background:var(--mdx-card);border-radius:16px;padding:10px 12px;cursor:pointer;text-align:center;min-width:96px;box-shadow:0 1px 3px #0001;font:inherit}
.mdx .mdx-tab .e{font-size:30px;display:block}
.mdx .mdx-tab b{display:block;font-size:13px;line-height:1.2}
.mdx .mdx-tab small{color:var(--mdx-mut);font-size:12px}
.mdx .mdx-tab.on{border-color:var(--mdx-pri);background:#ecfdf5}
.mdx .mdx-tab.ahora:not(.on){border-color:var(--mdx-acc)}
.mdx .mdx-tit{display:flex;align-items:center;gap:10px;margin:8px 0 12px}
.mdx .mdx-tit .e{font-size:36px}
.mdx .mdx-tit h3{margin:0;font-size:21px}
.mdx .mdx-tit span{color:var(--mdx-mut);font-size:15px}
.mdx .mdx-ahora{display:inline-block;background:#fff7ed;color:#c2410c;border-radius:99px;padding:2px 10px;font-size:13px;font-weight:700;margin-left:6px}
.mdx .mdx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.mdx .mdx-card{border:0;background:var(--mdx-card);border-radius:18px;padding:10px 10px 12px;box-shadow:0 1px 3px #0002;cursor:pointer;text-align:center;display:flex;flex-direction:column;gap:3px;font:inherit;color:inherit}
.mdx .mdx-card .ph{aspect-ratio:1;border-radius:12px;background:#fff;display:grid;place-items:center;overflow:hidden;margin-bottom:6px}
.mdx .mdx-card .ph img{width:100%;height:100%;object-fit:contain}
.mdx .mdx-card b{font-size:16px;line-height:1.2}
.mdx .mdx-card .pq{color:var(--mdx-pri);font-weight:800;font-size:16px}
.mdx .mdx-card .ct{color:var(--mdx-mut);font-size:13px}
.mdx .mdx-vacio{background:var(--mdx-card);border-radius:16px;padding:24px;text-align:center;color:var(--mdx-mut)}
.mdx .mdx-dia{display:flex;flex-direction:column;gap:10px}
.mdx .mdx-fila{background:var(--mdx-card);border-radius:16px;padding:12px;box-shadow:0 1px 3px #0001}
.mdx .mdx-fila.ahora{outline:3px solid var(--mdx-acc)}
.mdx .mdx-fila h4{margin:0 0 8px;font-size:17px;display:flex;align-items:center;gap:8px}
.mdx .mdx-fila h4 small{color:var(--mdx-mut);font-weight:500}
.mdx .mdx-mini{display:flex;gap:10px;flex-wrap:wrap}
.mdx .mdx-mini button{border:1px solid var(--mdx-line);background:#fff;border-radius:12px;padding:6px;width:96px;cursor:pointer;font:inherit;color:inherit;text-align:center}
.mdx .mdx-mini img{width:100%;height:70px;object-fit:contain;display:block}
.mdx .mdx-mini span{display:block;font-size:12px;font-weight:700;color:var(--mdx-pri);margin-top:3px}
.mdx-modal{position:fixed;inset:0;background:#0007;z-index:9999;display:flex;align-items:flex-end;justify-content:center;font:17px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1f2933}
.mdx-modal .in{background:#f4f7f6;width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px 14px calc(22px + env(safe-area-inset-bottom))}
.mdx-modal .top{display:flex;align-items:flex-start;gap:10px}
.mdx-modal h3{margin:0;font-size:22px;flex:1}
.mdx-modal .x{border:0;background:#e2e8f0;border-radius:12px;width:46px;height:46px;font-size:20px;cursor:pointer}
.mdx-modal .pq{display:inline-block;background:#ecfdf5;color:#0f766e;border-radius:99px;padding:3px 12px;font-weight:800;margin:6px 6px 0 0}
.mdx-modal .fotos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.mdx-modal figure{margin:0;background:#fff;border-radius:14px;padding:8px;text-align:center}
.mdx-modal figure img{width:100%;height:190px;object-fit:contain;display:block}
.mdx-modal figcaption{font-size:13px;color:#64748b;margin-top:4px}
.mdx-modal .cuando{background:#fff;border-radius:14px;padding:10px 12px;margin-top:10px}
@media(max-width:420px){.mdx-modal .fotos{grid-template-columns:1fr}.mdx .mdx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const min = hm => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };

  function momentoActual(D) {
    const d = new Date(), n = d.getHours() * 60 + d.getMinutes();
    // El momento "actual" es el siguiente que toca (o el que acaba de pasar hace menos de 1 h)
    const conMed = D.momentos.filter(m => D.medicinas.some(x => x.momentos.includes(m.id)));
    const sig = conMed.find(m => min(m.hora) + 60 >= n);
    return (sig || conMed[0] || D.momentos[0]).id;
  }

  function montar(el, opt = {}) {
    const D = opt.datos || window.MEDICINAS_DATOS;
    const ruta = (opt.ruta ?? 'medicinas/') + 'img/';
    if (!D) { el.textContent = 'Falta cargar medicinas/datos.js'; return; }
    if (!document.getElementById('mdx-css')) {
      const st = document.createElement('style'); st.id = 'mdx-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    const ahora = momentoActual(D);
    let sel = ahora, vista = 'momento';
    const medsDe = id => D.medicinas.filter(m => m.momentos.includes(id));
    const img = f => f ? `<img src="${esc(ruta + f)}" alt="" loading="lazy">` : '<span style="font-size:50px">💊</span>';

    function pintar() {
      const M = D.momentos.find(m => m.id === sel), lista = medsDe(sel);
      el.innerHTML = `<div class="mdx">
        <h2>💊 Medicinas de ${esc(D.persona)}</h2>
        <p class="mdx-sub">Toca una caja para ver la pastilla y para qué es.</p>
        <div class="mdx-vista">
          <button data-v="momento" class="${vista === 'momento' ? 'on' : ''}">Por momento</button>
          <button data-v="dia" class="${vista === 'dia' ? 'on' : ''}">Todo el día</button>
        </div>
        ${vista === 'momento' ? `
        <div class="mdx-tabs">${D.momentos.map(m => `<button class="mdx-tab ${m.id === sel ? 'on' : ''} ${m.id === ahora ? 'ahora' : ''}" data-m="${m.id}">
          <span class="e">${m.icono}</span><b>${esc((t => t[0].toUpperCase() + t.slice(1))(m.nombre.replace('Después del ', '').replace('Después de la ', '')))}</b><small>${esc(m.hora)} · ${medsDe(m.id).length}</small></button>`).join('')}</div>
        <div class="mdx-tit"><span class="e">${M.icono}</span><div><h3>${esc(M.nombre)}${sel === ahora ? '<span class="mdx-ahora">Ahora</span>' : ''}</h3><span>🕐 ${esc(M.hora)} · ${lista.length} ${lista.length === 1 ? 'medicina' : 'medicinas'}</span></div></div>
        ${lista.length ? `<div class="mdx-grid">${lista.map(x => `<button class="mdx-card" data-i="${D.medicinas.indexOf(x)}">
          <div class="ph">${img(x.caja)}</div><b>${esc(x.nombre)}</b><span class="pq">${esc(x.paraQue)}</span><span class="ct">${esc(x.cantidad)}</span></button>`).join('')}</div>`
          : '<div class="mdx-vacio">Nada en este momento del día 🙂</div>'}`
        : `<div class="mdx-dia">${D.momentos.map(m => { const l = medsDe(m.id); return `<div class="mdx-fila ${m.id === ahora ? 'ahora' : ''}">
          <h4>${m.icono} ${esc(m.nombre)} <small>${esc(m.hora)}</small>${m.id === ahora ? '<span class="mdx-ahora">Ahora</span>' : ''}</h4>
          ${l.length ? `<div class="mdx-mini">${l.map(x => `<button data-i="${D.medicinas.indexOf(x)}">${img(x.caja)}<span>${esc(x.paraQue)}</span></button>`).join('')}</div>` : '<span style="color:#64748b">Nada</span>'}</div>`; }).join('')}</div>`}
      </div>`;
      el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vista = b.dataset.v; pintar(); });
      el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { sel = b.dataset.m; pintar(); });
      el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => detalle(D.medicinas[+b.dataset.i]));
      const t = el.querySelector('.mdx-tab.on'); if (t) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    }

    function detalle(x) {
      const cuando = D.momentos.filter(m => x.momentos.includes(m.id));
      const w = document.createElement('div'); w.className = 'mdx-modal';
      w.innerHTML = `<div class="in"><div class="top"><h3>${esc(x.nombre)}</h3><button class="x" aria-label="Cerrar">✕</button></div>
        <span class="pq">${esc(x.paraQue)}</span><span class="pq">${esc(x.cantidad)}</span>
        <div class="fotos"><figure>${img(x.caja)}<figcaption>La caja</figcaption></figure>
          <figure>${img(x.pastilla)}<figcaption>Así es: ${esc(x.aspecto || 'la pastilla')}</figcaption></figure></div>
        <p style="margin:0">${esc(x.explicacion || '')}</p>
        <div class="cuando"><b>Cuándo:</b> ${cuando.map(m => `${m.icono} ${esc(m.nombre)} (${esc(m.hora)})`).join(' · ')}</div></div>`;
      const cerrar = () => { w.remove(); document.removeEventListener('keydown', k); };
      const k = e => { if (e.key === 'Escape') cerrar(); };
      w.onclick = e => { if (e.target === w) cerrar(); };
      w.querySelector('.x').onclick = cerrar;
      document.addEventListener('keydown', k);
      document.body.appendChild(w);
    }

    pintar();
  }

  window.Medicinas = { montar };
})();
