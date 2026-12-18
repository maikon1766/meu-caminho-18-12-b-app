/* Meu Caminho — 30-roteiro.js · 🗺 roteiro de vida em passos pequenos */
(function () {
  'use strict';
  const AREAS = {
    cuidado: ['🩺 Cuidado', ['Marcar consulta na UBS (pedir encaminhamento para psicólogo/psiquiatra)', 'Levar o relatório do 📈 Progresso na consulta', 'Tomar o remédio no horário (só se tiver receita)']],
    sono: ['😴 Sono', ['Deitar todo dia no mesmo horário', 'Deixar o celular longe 30 min antes de dormir']],
    corpo: ['🚶 Corpo', ['Andar 10 minutos', 'Tomar um pouco de sol de manhã', 'Beber água e comer uma refeição de verdade']],
    gente: ['🤝 Gente', ['Mandar mensagem para o meu amigo', 'Conversar com meu pai numa hora calma, sem briga']],
    sentido: ['🎯 Sentido', ['Fazer 1 tarefa pequena do jurídico/app', 'Anotar uma ideia para o canal da minha história']],
    bom: ['🌱 Coisas boas', ['Anotar 1 coisa boa do dia (aba 🌤 Hoje)', 'Ouvir uma música de que eu gosto']]
  };
  const SECOES = [['onde', '🧭 Para onde eu quero ir (daqui a 3 meses)'], ['ajuda', '💪 O que me ajuda'], ['piora', '⚠️ O que me piora'], ['porque', '❤️ Por que vale a pena (meus motivos)']];
  OF.registrar({ id: 'roteiro', icone: '🗺', nome: 'Roteiro', montar(el) {
    const pintar = () => {
      const hoje = OF.hoje();
      el.innerHTML = '<div class="card"><h2>🗺 Meu roteiro</h2><p class="mu">Passos <b>pequenos</b>. Marcar 1 já conta. Toque ➕ nas ideias para pôr no seu roteiro, ou escreva o seu.</p></div>' +
        Object.entries(AREAS).map(([k, [nome, ideias]]) => {
          const meus = OF.D.passos.filter((p) => p.area === k);
          return '<div class="card"><h3>' + nome + '</h3>' + (meus.map((p) => '<div class="passo"><input type="checkbox" data-p="' + p.id + '"' + ((p.feitos || []).includes(hoje) ? ' checked' : '') + '><span class="t">' + OF.esc(p.texto) + ' <span class="mu" style="font-size:12px">' + ((p.feitos || []).length ? '✔ ' + p.feitos.length + 'x' : '') + '</span></span><button data-del="' + p.id + '">🗑</button></div>').join('') || '<p class="mu">Nenhum passo ainda.</p>') +
            '<details><summary class="mu">💡 ideias</summary>' + ideias.map((t) => '<div class="passo"><span class="t mu">' + OF.esc(t) + '</span><button data-add="' + k + '" data-t="' + OF.esc(t) + '">➕</button></div>').join('') + '</details>' +
            '<div class="lin"><input type="text" data-novo="' + k + '" placeholder="Meu passo…" style="flex:1"><button class="bt b2" data-addm="' + k + '" style="width:auto;flex:none">➕</button></div></div>';
        }).join('') +
        '<div class="card"><h3>✍️ O meu roteiro escrito</h3>' + SECOES.map(([k, n]) => '<b>' + n + '</b><textarea data-r="' + k + '" style="min-height:70px">' + OF.esc(OF.D.roteiro[k] || '') + '</textarea>').join('') +
        '<div class="lin"><button class="bt" id="rIA">🤖 Me ajude a montar (com a IA)</button><button class="bt b2" id="rCopiar">📋 Copiar o roteiro</button></div><div id="rResp"></div></div>';
    };
    pintar();
    el.onclick = async (e) => {
      const b = e.target.closest('button,input[type=checkbox]'); if (!b) return;
      if (b.dataset.add) { OF.D.passos.push({ id: OF.uid(), area: b.dataset.add, texto: b.dataset.t, feitos: [] }); OF.salvar(); pintar(); }
      if (b.dataset.addm) { const i = el.querySelector('[data-novo="' + b.dataset.addm + '"]'); if (i.value.trim()) { OF.D.passos.push({ id: OF.uid(), area: b.dataset.addm, texto: i.value.trim(), feitos: [] }); OF.salvar(); pintar(); } }
      if (b.dataset.del && confirm('Tirar este passo?')) { OF.D.passos = OF.D.passos.filter((p) => p.id !== b.dataset.del); OF.salvar(); pintar(); }
      if (b.dataset.p) { const p = OF.D.passos.find((x) => x.id === b.dataset.p), h = OF.hoje(); p.feitos = p.feitos || []; if (b.checked) { if (!p.feitos.includes(h)) p.feitos.push(h); OF.toast('🌱 Feito. Um passo de cada vez.'); } else p.feitos = p.feitos.filter((x) => x !== h); OF.salvar(); }
      if (b.id === 'rCopiar') OF.copiar(texto());
      if (b.id === 'rIA') {
        if (!OF.ia.temChave()) { OF.copiar(pedido()); OF.toast('Sem chave de IA aqui: copiei o pedido — cole em qualquer IA.', 6000); return; }
        b.disabled = true; b.textContent = '⏳ Pensando…';
        try { const r = await OF.ia.perguntar([{ eu: 1, t: pedido() }]); OF.$('rResp').innerHTML = '<div class="card"><b>🤖 Sugestão (você decide o que usar):</b><div style="white-space:pre-wrap;margin-top:6px">' + OF.esc(r) + '</div></div>'; }
        catch (x) { OF.toast('🤖 ' + x.message, 6000); }
        b.disabled = false; b.textContent = '🤖 Me ajude a montar (com a IA)';
      }
    };
    el.addEventListener('change', (e) => { if (e.target.dataset.r) { OF.D.roteiro[e.target.dataset.r] = e.target.value; OF.salvar(); } });
    function texto() { return SECOES.map(([k, n]) => n + '\n' + (OF.D.roteiro[k] || '—')).join('\n\n') + '\n\nMeus passos:\n' + OF.D.passos.map((p) => '- ' + AREAS[p.area][0] + ': ' + p.texto).join('\n'); }
    function pedido() { return 'Me ajude a montar um roteiro de vida simples, em passos pequenos e possíveis, para melhorar da depressão. Use o que eu escrevi:\n\n' + texto() + '\n\nComo estão meus últimos dias: ' + OF.resumoDias(14) + '\n\nResponda curto: 3 a 5 passos para esta semana, cada um bem pequeno, e 1 frase de incentivo. Lembre de incluir a consulta com profissional.'; }
  } });
})();
