/* Meu Caminho — 50-progresso.js · 📈 gráfico, questionário PHQ-9 (uso livre) e relatório para levar na consulta */
(function () {
  'use strict';
  const PHQ = ['Pouco interesse ou pouco prazer em fazer as coisas', 'Se sentir "para baixo", deprimido(a) ou sem perspectiva', 'Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume', 'Se sentir cansado(a) ou com pouca energia', 'Falta de apetite ou comendo demais',
    'Se sentir mal consigo mesmo(a) — ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo(a)', 'Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão',
    'Lentidão para se movimentar ou falar, a ponto das outras pessoas perceberem? Ou o oposto — estar tão agitado(a) ou inquieto(a) que você fica andando de um lado para o outro muito mais do que de costume', 'Pensar em se ferir de alguma maneira ou que seria melhor estar morto(a)'];
  const OPC = ['Nenhuma vez', 'Vários dias', 'Mais da metade dos dias', 'Quase todos os dias'];
  const faixa = (t) => t <= 4 ? 'mínimo' : t <= 9 ? 'leve' : t <= 14 ? 'moderado' : t <= 19 ? 'moderadamente grave' : 'grave';
  const ultimos = (n) => { const out = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = OF.hoje(d); out.push([k, OF.D.dias[k] || null]); } return out; };
  const media = (l, k) => { const v = l.map(([, d]) => d && d[k]).filter((x) => x != null); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : '—'; };
  OF.resumoDias = (n) => { const l = ultimos(n), reg = l.filter(([, d]) => d).length; return reg + ' de ' + n + ' dias registrados; humor médio ' + media(l, 'humor') + '/10, energia ' + media(l, 'energia') + ', ansiedade ' + media(l, 'ansiedade') + ', sono ' + media(l, 'sono') + '.'; };
  function grafico(l) {
    const W = 600, H = 180, pts = l.map(([k, d], i) => d && d.humor != null ? [i * (W - 30) / Math.max(1, l.length - 1) + 15, H - 15 - d.humor * (H - 30) / 10] : null);
    const lin = pts.filter(Boolean).map((p) => p.join(',')).join(' ');
    return '<svg class="graf" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Humor dos últimos dias">' + [0, 5, 10].map((v) => '<line x1="0" x2="' + W + '" y1="' + (H - 15 - v * (H - 30) / 10) + '" y2="' + (H - 15 - v * (H - 30) / 10) + '" stroke="currentColor" opacity=".15"/>').join('') +
      (lin ? '<polyline points="' + lin + '" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>' : '') + pts.filter(Boolean).map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="var(--acc)"/>').join('') + '</svg>';
  }
  function relatorio() {
    const l = ultimos(30), notas = l.filter(([, d]) => d && d.nota).slice(-6), bons = l.filter(([, d]) => d && d.bom).slice(-6);
    const cont = (k) => l.filter(([, d]) => d && d[k]).length, prox = OF.D.consultas.filter((c) => c.data >= OF.hoje() && !c.feita);
    return ['RELATÓRIO PARA A CONSULTA — Meu Caminho', 'Gerado em ' + new Date().toLocaleDateString('pt-BR') + ' (últimos 30 dias). Registrado pela própria pessoa — não é diagnóstico.', '',
      'Resumo: ' + OF.resumoDias(30), 'Remédio tomado: ' + cont('remedio') + ' dia(s) · Saiu de casa: ' + cont('saiu') + ' · Comeu direito: ' + cont('comeu') + ' · Conversou com alguém: ' + cont('falou'), '',
      'Humor por dia: ' + l.map(([k, d]) => OF.br(k).slice(0, 5) + '=' + (d && d.humor != null ? d.humor : '·')).join('  '), '',
      'Questionário PHQ-9: ' + (OF.D.phq.length ? OF.D.phq.slice(-4).map((p) => OF.br(p.data) + ': ' + p.total + ' (' + faixa(p.total) + ')' + (p.r[8] > 0 ? ' — item 9 marcado' : '')).join('; ') : 'não respondido'), '',
      'Como tenho me sentido (minhas palavras):', ...notas.map(([k, d]) => '- ' + OF.br(k) + ': ' + d.nota.slice(0, 300)), '', 'Coisas boas:', ...bons.map(([k, d]) => '- ' + OF.br(k) + ': ' + d.bom), '',
      'Perguntas que quero fazer:', ...prox.filter((c) => c.perguntas).map((c) => '- ' + c.perguntas)].join('\n');
  }
  OF.registrar({ id: 'progresso', icone: '📈', nome: 'Progresso', montar(el) {
    const pintar = () => {
      const l14 = ultimos(14), ult = OF.D.phq[OF.D.phq.length - 1];
      const passosSemana = OF.D.passos.reduce((n, p) => n + (p.feitos || []).filter((d) => d >= OF.hoje(new Date(Date.now() - 6 * 864e5))).length, 0);
      el.innerHTML = '<div class="card"><h2>📈 Meu progresso</h2><p class="mu">' + OF.resumoDias(14) + '</p>' + grafico(l14) + '<p class="mu" style="margin-top:4px">Humor (0 a 10) nos últimos 14 dias. Dias sem ponto = sem registro (tudo bem).</p>' +
        '<p>🌱 Passos do roteiro feitos nos últimos 7 dias: <b>' + passosSemana + '</b> · 🩺 Consultas a que fui: <b>' + OF.D.consultas.filter((c) => c.feita).length + '</b></p></div>' +
        '<div class="card"><h3>📄 Relatório para levar na consulta</h3><p class="mu">Junta os últimos 30 dias num texto curto para o médico ou psicólogo.</p><div class="lin"><button class="bt" id="pRel">⬇ Baixar o relatório</button><button class="bt b2" id="pRelC">📋 Copiar</button></div></div>' +
        '<div class="card"><h3>📝 Questionário PHQ-9 (a cada 2 semanas)</h3><p class="mu">Questionário usado no mundo todo para acompanhar a depressão. <b>Não é diagnóstico</b> — mostre o resultado ao profissional.' + (ult ? ' Último: ' + OF.br(ult.data) + ' = <b>' + ult.total + '</b> (' + faixa(ult.total) + ').' : '') + '</p>' +
        '<details id="pPhq"><summary class="bt b2" style="text-align:center;list-style:none">Responder agora</summary><p class="mu">Nas <b>últimas 2 semanas</b>, com que frequência você foi incomodado(a) por:</p>' +
        PHQ.map((q, i) => '<div style="margin:10px 0"><b>' + (i + 1) + '. ' + q + '</b>' + OPC.map((o, v) => '<label class="op"><input type="radio" name="q' + i + '" value="' + v + '"><span>' + o + '</span></label>').join('') + '</div>').join('') +
        '<button class="bt" id="pPhqOk">💾 Guardar respostas</button></details>' +
        (OF.D.phq.length ? '<table class="ind" style="margin-top:8px"><tr><th>Data</th><th>Pontos</th><th>Faixa</th></tr>' + OF.D.phq.slice().reverse().map((p) => '<tr><td>' + OF.br(p.data) + '</td><td>' + p.total + '</td><td>' + faixa(p.total) + '</td></tr>').join('') + '</table>' : '') + '<div id="pAjuda"></div></div>';
    };
    pintar();
    el.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'pRel') OF.baixar('relatorio-consulta-' + OF.hoje() + '.txt', relatorio());
      if (b.id === 'pRelC') OF.copiar(relatorio());
      if (b.id === 'pPhqOk') {
        const r = PHQ.map((q, i) => { const m = el.querySelector('input[name=q' + i + ']:checked'); return m ? +m.value : null; });
        if (r.includes(null)) return OF.toast('Falta responder ' + r.filter((x) => x == null).length + ' pergunta(s).');
        const total = r.reduce((a, b) => a + b, 0); OF.D.phq.push({ data: OF.hoje(), r, total }); OF.salvar(); pintar();
        OF.toast('💾 Guardado: ' + total + ' pontos (' + faixa(total) + ').', 5000);
        if (r[8] > 0) OF.$('pAjuda').innerHTML = OF.cartaoAjuda() + '<p class="mu">Conte isso ao profissional na próxima consulta — é importante e ele está lá para ajudar.</p>';
      }
    };
  } });
})();
