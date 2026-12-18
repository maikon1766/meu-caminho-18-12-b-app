/* Meu Caminho — 10-hoje.js · 🌤 como foi o dia (1 minuto) */
(function () {
  'use strict';
  const PERG = [['humor', '🙂 Humor', 'triste → bem'], ['energia', '🔋 Energia', 'sem nada → cheio'], ['ansiedade', '😟 Ansiedade', 'nada → muita'], ['sono', '😴 Sono da noite', 'péssimo → ótimo']];
  const SIMNAO = [['remedio', '💊 Tomei o remédio (se tenho receita)'], ['saiu', '🚶 Saí de casa / andei um pouco'], ['comeu', '🍽 Comi direito'], ['falou', '🤝 Conversei com alguém']];
  OF.registrar({ id: 'hoje', icone: '🌤', nome: 'Hoje', montar(el) {
    const pintar = (data) => {
      const d = OF.D.dias[data] || {};
      el.innerHTML = '<div class="card"><h2>🌤 Como foi ' + (data === OF.hoje() ? 'hoje' : 'o dia ' + OF.br(data)) + '?</h2><p class="mu">Um minuto. Sem certo nem errado — é só para você ver o caminho depois.</p>' +
        '<input type="date" id="hData" value="' + data + '" max="' + OF.hoje() + '" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--linha);background:var(--campo);color:var(--txt)"></div>' +
        PERG.map(([k, n, dica]) => '<div class="card"><b>' + n + '</b> <span class="mu">(' + dica + ')</span><div class="escala" data-k="' + k + '">' + [...Array(11).keys()].map((i) => '<button class="' + (d[k] === i ? 'on' : '') + '" data-v="' + i + '">' + i + '</button>').join('') + '</div></div>').join('') +
        '<div class="card">' + SIMNAO.map(([k, n]) => '<label class="op"><input type="checkbox" data-s="' + k + '"' + (d[k] ? ' checked' : '') + '><span>' + n + '</span></label>').join('') + '</div>' +
        '<div class="card"><b>🌱 Uma coisa boa de hoje (por menor que seja)</b><input type="text" id="hBom" value="' + OF.esc(d.bom || '') + '" placeholder="ex.: tomei um café quente"><b style="display:block;margin-top:8px">✍️ Como estou (pode usar o microfone do teclado)</b><textarea id="hNota" placeholder="Escreva do seu jeito…">' + OF.esc(d.nota || '') + '</textarea>' +
        '<button class="bt" id="hSalvar">💾 Guardar o dia</button></div><div id="hAjuda"></div>';
      const reg = () => (OF.D.dias[data] = OF.D.dias[data] || {});
      el.querySelectorAll('.escala').forEach((e) => (e.onclick = (ev) => { const b = ev.target.closest('button'); if (!b) return; reg()[e.dataset.k] = +b.dataset.v; e.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); OF.salvar(); }));
      el.querySelectorAll('[data-s]').forEach((c) => (c.onchange = () => { reg()[c.dataset.s] = c.checked; OF.salvar(); }));
      OF.$('hData').onchange = (e) => e.target.value && pintar(e.target.value);
      OF.$('hSalvar').onclick = () => {
        const r = reg(); r.bom = OF.$('hBom').value.trim(); r.nota = OF.$('hNota').value.trim(); r.quando = Date.now(); OF.salvar();
        OF.toast('💾 Guardado. Obrigado por cuidar de você hoje.');
        OF.$('hAjuda').innerHTML = (OF.RISCO.test(r.nota) || (r.humor != null && r.humor <= 1)) ? OF.cartaoAjuda() : '';
      };
    };
    pintar(OF.hoje());
  } });
})();
