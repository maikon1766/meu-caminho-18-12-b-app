/* Meu Caminho — 40-consultas.js · 🩺 marcar médico/psicólogo, lembrete na agenda, perguntas para levar */
(function () {
  'use strict';
  const TIPOS = ['Psicólogo(a)', 'Psiquiatra', 'Clínico geral / UBS', 'CAPS', 'Outro'];
  function ics(c) {
    const dt = (c.data + 'T' + (c.hora || '09:00')).replace(/[-:]/g, '') + '00';
    const fim = (() => { const d = new Date(c.data + 'T' + (c.hora || '09:00')); d.setHours(d.getHours() + 1); return OF.hoje(d).replace(/-/g, '') + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00'; })();
    const e = (s) => String(s || '').replace(/[,;\\]/g, (x) => '\\' + x).replace(/\n/g, '\\n');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Meu Caminho//PT', 'BEGIN:VEVENT', 'UID:' + c.id + '@meucaminho', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + dt, 'DTEND:' + fim,
      'SUMMARY:' + e('🩺 ' + c.tipo + (c.quem ? ' — ' + c.quem : '')), 'LOCATION:' + e(c.onde), 'DESCRIPTION:' + e((c.perguntas ? 'Perguntas: ' + c.perguntas + '\n' : '') + 'Levar o relatório do Meu Caminho.'),
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Consulta amanhã', 'END:VALARM', 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Consulta daqui a 2 horas', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  OF.registrar({ id: 'consultas', icone: '🩺', nome: 'Consultas', montar(el) {
    const pintar = () => {
      const hoje = OF.hoje(), L = OF.D.consultas.slice().sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
      const prox = L.filter((c) => c.data >= hoje && !c.feita), pass = L.filter((c) => c.data < hoje || c.feita);
      const item = (c) => '<div class="card"><b>' + OF.br(c.data) + ' ' + OF.esc(c.hora || '') + ' · ' + OF.esc(c.tipo) + '</b>' + (c.quem ? ' — ' + OF.esc(c.quem) : '') + (c.onde ? '<div class="mu">📍 ' + OF.esc(c.onde) + '</div>' : '') +
        (c.perguntas ? '<div class="mu">❓ ' + OF.esc(c.perguntas) + '</div>' : '') + (c.obs ? '<div class="mu">📝 ' + OF.esc(c.obs) + '</div>' : '') +
        '<div class="lin"><button class="bt b2" data-ics="' + c.id + '">📅 Pôr na agenda (lembra 1 dia e 2 h antes)</button><button class="bt b2" data-feita="' + c.id + '">' + (c.feita ? '↩ Não fui' : '✅ Fui') + '</button><button class="bt b2" data-del="' + c.id + '" style="flex:0 0 60px">🗑</button></div></div>';
      el.innerHTML = '<div class="card"><h2>🩺 Consultas</h2><p class="mu">Marque aqui e toque 📅 para o celular lembrar. Leve o relatório do 📈 Progresso — ajuda muito o profissional.</p>' +
        '<select id="qTipo" style="width:100%;padding:9px;border-radius:8px;background:var(--campo);color:var(--txt);border:1px solid var(--linha)">' + TIPOS.map((t) => '<option>' + t + '</option>').join('') + '</select>' +
        '<div class="lin" style="margin-top:6px"><input type="date" id="qData" value="' + hoje + '" style="flex:1;padding:8px;border-radius:8px;border:1px solid var(--linha);background:var(--campo);color:var(--txt)"><input type="time" id="qHora" value="09:00" style="flex:1;padding:8px;border-radius:8px;border:1px solid var(--linha);background:var(--campo);color:var(--txt)"></div>' +
        '<input type="text" id="qQuem" placeholder="Nome do profissional (se souber)" style="margin-top:6px"><input type="text" id="qOnde" placeholder="Onde (UBS, clínica, endereço…)" style="margin-top:6px">' +
        '<textarea id="qPerg" placeholder="Perguntas que quero fazer (ex.: o sono, o cansaço, o remédio)" style="min-height:60px;margin-top:6px"></textarea><button class="bt" id="qAdd">➕ Marcar</button></div>' +
        '<h3>📌 Próximas</h3>' + (prox.map(item).join('') || '<p class="mu">Nenhuma marcada.</p>') +
        (pass.length ? '<details><summary class="mu">🕘 Anteriores (' + pass.length + ')</summary>' + pass.reverse().map(item).join('') + '</details>' : '') +
        '<div class="card"><h3>🆓 Onde conseguir atendimento sem pagar</h3><ul class="mu" style="padding-left:18px"><li><b>UBS / posto de saúde (SUS):</b> consulta com o clínico, que encaminha para psicólogo ou psiquiatra.</li><li><b>CAPS</b> (Centro de Atenção Psicossocial): atendimento em saúde mental pelo SUS — pergunte na UBS qual atende o seu bairro.</li><li><b>Clínica-escola de psicologia</b> das faculdades da sua cidade: costuma ser gratuita ou bem barata.</li><li><b>CVV 188</b>: para conversar agora, de graça, 24 h.</li></ul></div>';
    };
    pintar();
    el.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.id === 'qAdd') { const c = { id: OF.uid(), tipo: OF.$('qTipo').value, data: OF.$('qData').value, hora: OF.$('qHora').value, quem: OF.$('qQuem').value.trim(), onde: OF.$('qOnde').value.trim(), perguntas: OF.$('qPerg').value.trim() }; if (!c.data) return OF.toast('Escolha a data.'); OF.D.consultas.push(c); OF.salvar(); pintar(); OF.toast('✅ Marcada. Toque 📅 para o celular lembrar.'); }
      const c = OF.D.consultas.find((x) => x.id === (b.dataset.ics || b.dataset.feita || b.dataset.del));
      if (b.dataset.ics && c) OF.baixar('consulta-' + c.data + '.ics', ics(c), 'text/calendar');
      if (b.dataset.feita && c) { c.feita = !c.feita; OF.salvar(); pintar(); if (c.feita) OF.toast('💛 Muito bem por ter ido.'); }
      if (b.dataset.del && c && confirm('Tirar esta consulta?')) { OF.D.consultas = OF.D.consultas.filter((x) => x !== c); OF.salvar(); pintar(); }
    };
  } });
})();
