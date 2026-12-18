/* Meu Caminho — 60-ajuda.js · 🆘 ajuda agora, meu plano para dias difíceis, pessoas, backup */
(function () {
  'use strict';
  const PLANO = [['sinais', '1. Sinais de que estou piorando (o que eu penso/sinto/faço)'], ['sozinho', '2. Coisas que eu mesmo faço para aliviar (ex.: banho, música, sair na rua)'], ['lugares', '3. Pessoas e lugares que me distraem'], ['pedir', '4. Para quem eu peço ajuda (nome e telefone)'], ['profis', '5. Profissionais e serviços (UBS, CAPS, psicólogo, CVV 188)'], ['seguro', '6. Como deixar o meu ambiente mais seguro nos dias ruins'], ['motivo', '7. O que me faz querer continuar']];
  OF.registrar({ id: 'ajuda', icone: '🆘', nome: 'Ajuda', montar(el) {
    el.innerHTML = OF.cartaoAjuda() +
      '<div class="card"><h3>📋 Meu plano para dias difíceis</h3><p class="mu">Escreva num dia mais calmo, para usar num dia ruim. Fica só aqui.</p>' + PLANO.map(([k, n]) => '<b>' + n + '</b><textarea data-pl="' + k + '" style="min-height:60px">' + OF.esc(OF.D.plano[k] || '') + '</textarea>').join('') +
      '<div class="lin"><button class="bt b2" id="aCopiar">📋 Copiar o plano</button><button class="bt b2" id="aBaixar">⬇ Baixar o plano</button></div></div>' +
      '<div class="card"><h3>💾 Backup (seus dados)</h3><p class="mu">Tudo fica só neste aparelho. Baixe um backup de vez em quando e guarde num lugar seu.</p><div class="lin"><button class="bt" id="aBk">⬇ Baixar backup</button><button class="bt b2" id="aRest">⬆ Restaurar backup</button></div><input type="file" id="aArq" accept=".json" hidden></div>' +
      '<div class="card mu" style="font-size:13px">O Meu Caminho é um apoio para o dia a dia. Não substitui médico ou psicólogo — ele ajuda você a chegar lá mais preparado.</div>';
    const txt = () => PLANO.map(([k, n]) => n + '\n' + (OF.D.plano[k] || '—')).join('\n\n');
    el.addEventListener('change', (e) => { if (e.target.dataset.pl) { OF.D.plano[e.target.dataset.pl] = e.target.value; OF.salvar(); } });
    OF.$('aCopiar').onclick = () => OF.copiar(txt());
    OF.$('aBaixar').onclick = () => OF.baixar('meu-plano-dias-dificeis.txt', txt());
    OF.$('aBk').onclick = () => { const d = JSON.parse(JSON.stringify(OF.D)); if (d.cfg) delete d.cfg.chave; OF.baixar('meu-caminho-backup-' + OF.hoje() + '.json', JSON.stringify(d, null, 1), 'application/json'); OF.toast('⬇ Backup baixado (a chave da IA não vai junto).'); };
    OF.$('aRest').onclick = () => OF.$('aArq').click();
    OF.$('aArq').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (!d.dias) throw new Error('não é backup do Meu Caminho'); if (!confirm('Trocar os dados deste aparelho pelos do backup?')) return; const ch = OF.D.cfg && OF.D.cfg.chave; Object.keys(OF.D).forEach((k) => delete OF.D[k]); Object.assign(OF.D, d); if (ch) OF.D.cfg.chave = ch; OF.salvar(); OF.toast('⬆ Restaurado.'); setTimeout(() => location.reload(), 800); }
      catch (x) { OF.toast('❌ ' + x.message); }
    };
  } });
})();
