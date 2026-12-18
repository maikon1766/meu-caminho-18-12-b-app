/* Meu Caminho — 20-conversar.js · 💬 conversar com IA (a chave fica só no aparelho)
   Três jeitos de conversar, cada um com a sua conversa guardada:
     💛 Apoio   — acolhimento (o pedido aparece e você pode mudar)
     💬 Livre   — sem pedido nenhum: só o que você escrever vai para a IA
     ⚖️ Direito — dúvidas jurídicas, sem inventar jurisprudência
   Nada escondido: o que vai para a IA é o texto em "Como a IA deve conversar". */
(function () {
  'use strict';
  const PROMPTS = {
    apoio: 'Você é um apoio acolhedor em português do Brasil, para uma pessoa que está tratando depressão. Fale simples, curto e com carinho, sem julgar. Faça uma pergunta de cada vez. Ajude a pensar em passos pequenos e possíveis para hoje. Você NÃO é psicólogo nem médico: quando fizer sentido, incentive a consulta com profissional (UBS/SUS, CAPS, clínica-escola de psicologia) e não fale de remédio ou dose. Se a pessoa falar em se machucar, em morrer ou em não querer viver, responda com cuidado, peça para ela ligar para o CVV (188, grátis, 24h, ou cvv.org.br) e chamar alguém de confiança agora; nunca dê informação que possa ser usada para se machucar.',
    livre: '',
    direito: 'Você é um assistente jurídico em português do Brasil, conversando com um advogado (OAB/MG). Responda direto e técnico, citando a lei (artigo e diploma) quando couber. Nunca invente jurisprudência, súmula, número de processo, relator ou data: se não tiver certeza, diga que não sabe e indique onde conferir (site do STF, STJ, TRF, TJMG ou planalto.gov.br).',
  };
  const JEITOS = [
    { id: 'apoio', nome: '💛 Apoio', chat: 'chat', dica: 'Escreva o que estiver sentindo. Também fica guardado no seu diário.' },
    { id: 'livre', nome: '💬 Livre', chat: 'chatLivre', dica: 'Conversa livre, sobre qualquer assunto. Só vai para a IA o que você escrever.' },
    { id: 'direito', nome: '⚖️ Direito', chat: 'chatDireito', dica: 'Dúvidas de Direito. Ela não deve inventar julgados — confira sempre na fonte.' },
  ];
  // modelo padrão: funciona sem precisar "listar modelos"
  const PROV = {
    gemini: { nome: 'Gemini (Google)', re: /^(AIza|AQ\.)/, padrao: 'gemini-2.5-flash', lista: (k) => fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + encodeURIComponent(k)).then((r) => r.json()).then((j) => (j.models || []).filter((m) => (m.supportedGenerationMethods || []).includes('generateContent')).map((m) => m.name.replace('models/', ''))) },
    groq: { nome: 'Groq', re: /^gsk_/, url: 'https://api.groq.com/openai/v1', padrao: 'llama-3.3-70b-versatile', lista: (k) => fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: 'Bearer ' + k } }).then((r) => r.json()).then((j) => (j.data || []).map((m) => m.id)) },
    openrouter: { nome: 'OpenRouter', re: /^sk-or-/, url: 'https://openrouter.ai/api/v1', padrao: 'meta-llama/llama-3.3-70b-instruct:free', lista: () => fetch('https://openrouter.ai/api/v1/models').then((r) => r.json()).then((j) => (j.data || []).map((m) => m.id).sort((a, b) => (b.includes(':free') ? 1 : 0) - (a.includes(':free') ? 1 : 0))) },
  };
  const qualProv = (k) => Object.keys(PROV).find((p) => PROV[p].re.test(String(k || '').trim())) || '';
  const cfg = () => {
    const c = (OF.D.cfg = OF.D.cfg || {});
    c.prompts = c.prompts || {};
    if (c.prompt && c.prompts.apoio == null) c.prompts.apoio = c.prompt; // versão antiga
    if (c.chave && !PROV[c.prov]) c.prov = qualProv(c.chave);
    return c;
  };
  const jeito = () => JEITOS.find((j) => j.id === cfg().jeito) || JEITOS[0];
  const promptDe = (id) => { const p = cfg().prompts[id]; return p == null ? PROMPTS[id] : p; };
  const modelo = () => { const c = cfg(); return c.modelo || (PROV[c.prov] && PROV[c.prov].padrao) || ''; };
  const explicar = (m) => /Failed to fetch|NetworkError|Load failed/i.test(String(m)) ? 'Sem internet, ou o lugar onde o app está aberto bloqueou a saída. Abra direto no Chrome.' : m;

  async function perguntar(historico, sistema) {
    const c = cfg(), sys = sistema != null ? sistema : promptDe('apoio'), mod = modelo();
    if (!c.chave || !PROV[c.prov]) throw new Error('Ponha a sua chave em ⚙️ (Gemini começa com AIza ou AQ.).');
    const msgs = historico.slice(-30);
    if (c.prov === 'gemini') {
      const corpo = { contents: msgs.map((m) => ({ role: m.eu ? 'user' : 'model', parts: [{ text: m.t }] })) };
      if (sys) corpo.systemInstruction = { parts: [{ text: sys }] };
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(mod) + ':generateContent?key=' + encodeURIComponent(c.chave), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
      const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || 'erro ' + r.status);
      const cand = (j.candidates || [])[0];
      if (!cand || !cand.content) throw new Error('A IA não respondeu (bloqueio de segurança dela ou resposta vazia). Tente escrever de outro jeito.');
      return cand.content.parts.map((p) => p.text || '').join('');
    }
    const r = await fetch(PROV[c.prov].url + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.chave },
      body: JSON.stringify({ model: mod, messages: (sys ? [{ role: 'system', content: sys }] : []).concat(msgs.map((m) => ({ role: m.eu ? 'user' : 'assistant', content: m.t }))) }) });
    const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || 'erro ' + r.status);
    return j.choices[0].message.content;
  }
  OF.ia = { perguntar: (h) => perguntar(h, promptDe('apoio')), temChave: () => !!(cfg().chave && PROV[cfg().prov]) };

  OF.registrar({ id: 'conversar', icone: '💬', nome: 'Conversar', montar(el) {
    const c = cfg();
    el.innerHTML = '<div class="card"><div class="lin" id="cJeitos" style="margin-top:0"></div><p class="mu" id="cDica"></p>' +
      '<div class="chat" id="cChat"></div><div id="cAjuda"></div><textarea id="cTxt" placeholder="Escreva aqui (o microfone do teclado funciona)…" style="min-height:90px"></textarea>' +
      '<div class="lin"><button class="bt" id="cEnviar"></button><button class="bt b2" id="cCopiar">📋 Copiar a conversa</button></div></div>' +
      '<details class="card" id="cCfg"><summary><b>⚙️ Chave da IA e como ela conversa</b> <span class="mu" id="cSt"></span></summary>' +
      '<p class="mu">A chave fica só neste aparelho. Grátis: Gemini (aistudio.google.com — começa com AIza ou AQ.), Groq (gsk_) ou OpenRouter (sk-or-). <b>Nunca cole a chave em conversas.</b></p>' +
      '<input type="text" id="cChave" placeholder="Cole a chave aqui" value="' + OF.esc(c.chave ? '••••••••' + c.chave.slice(-4) : '') + '" autocomplete="off">' +
      '<p class="mu" style="margin:6px 0 2px">Modelo (pode deixar o automático):</p>' +
      '<select id="cModelo" style="width:100%;padding:9px;border-radius:8px;background:var(--campo);color:var(--txt);border:1px solid var(--linha)"><option value="">Automático</option>' + (c.modelo ? '<option selected>' + OF.esc(c.modelo) + '</option>' : '') + '</select>' +
      '<div class="lin"><button class="bt b2" id="cListar">📋 Ver outros modelos</button></div>' +
      '<b style="display:block;margin-top:8px">Como a IA deve conversar — <span id="cQual"></span> (pode mudar; vazio = nada):</b><textarea id="cPrompt" style="min-height:120px"></textarea>' +
      '<div class="lin"><button class="bt" id="cGuardar">💾 Guardar ⚙️</button><button class="bt b2" id="cPadrao">↩️ Voltar ao texto original</button></div>' +
      '<div class="lin"><button class="bt b2" id="cApagarChat">🗑 Apagar esta conversa</button></div></details>';
    const chat = OF.$('cChat');
    const lista = () => (OF.D[jeito().chat] = OF.D[jeito().chat] || []);
    const status = () => { OF.$('cSt').textContent = OF.ia.temChave() ? '— ✅ ' + PROV[c.prov].nome : '— falta a chave'; };
    const pintar = () => {
      const j = jeito();
      OF.$('cJeitos').innerHTML = JEITOS.map((x) => '<button class="bt' + (x.id === j.id ? '' : ' b2') + '" data-j="' + x.id + '">' + x.nome + '</button>').join('');
      OF.$('cDica').textContent = j.dica + (OF.ia.temChave() ? '' : ' (Sem chave, ' + (j.id === 'apoio' ? 'vira o seu diário' : 'fica só guardado') + '. Ponha a chave em ⚙️.)');
      OF.$('cEnviar').textContent = OF.ia.temChave() ? '💬 Enviar' : (j.id === 'apoio' ? '📓 Guardar no diário' : '💾 Guardar');
      OF.$('cQual').textContent = j.nome; OF.$('cPrompt').value = promptDe(j.id);
      chat.innerHTML = lista().slice(-60).map((m) => '<div class="msg ' + (m.eu ? 'eu' : 'ia') + '">' + OF.esc(m.t) + '<div style="font-size:11px;opacity:.7;margin-top:4px">' + new Date(m.q).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + '</div></div>').join('') || '<p class="mu">Ainda vazio.</p>';
      status();
    };
    pintar(); if (!OF.ia.temChave()) OF.$('cCfg').open = true;
    OF.$('cJeitos').onclick = (e) => { const b = e.target.closest('button[data-j]'); if (!b) return; c.jeito = b.dataset.j; OF.salvar(); OF.$('cAjuda').innerHTML = ''; pintar(); };
    OF.$('cEnviar').onclick = async () => {
      const t = OF.$('cTxt').value.trim(); if (!t) return;
      const j = jeito(), l = lista();
      l.push({ eu: 1, t, q: Date.now() }); if (j.id === 'apoio') OF.D.diario.push({ q: Date.now(), t });
      OF.salvar(); OF.$('cTxt').value = ''; pintar();
      OF.$('cAjuda').innerHTML = OF.RISCO.test(t) ? OF.cartaoAjuda() : '';
      if (!OF.ia.temChave()) { OF.toast(j.id === 'apoio' ? '📓 Guardado no diário.' : '💾 Guardado.'); return; }
      const b = OF.$('cEnviar'); b.disabled = true; b.textContent = '⏳ Pensando…';
      try { const r = await perguntar(l, promptDe(j.id)); l.push({ t: r, q: Date.now() }); OF.salvar(); pintar(); }
      catch (x) { OF.toast('🤖 ' + explicar(x.message), 7000); }
      b.disabled = false; b.textContent = '💬 Enviar'; chat.lastElementChild && chat.lastElementChild.scrollIntoView({ block: 'end' });
    };
    OF.$('cTxt').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); OF.$('cEnviar').click(); } });
    OF.$('cCopiar').onclick = () => OF.copiar(lista().map((m) => (m.eu ? 'Eu: ' : 'IA: ') + m.t).join('\n\n'));
    const chaveDigitada = () => { const v = OF.$('cChave').value.trim(); return v.startsWith('••') ? c.chave : v; };
    const naoReconheci = () => OF.toast('Não reconheci a chave (Gemini começa com AIza ou AQ., Groq com gsk_, OpenRouter com sk-or-).', 6000);
    OF.$('cListar').onclick = async () => {
      const k = chaveDigitada(); if (!k) return OF.toast('Cole a chave primeiro.');
      const prov = qualProv(k); if (!prov) return naoReconheci();
      try { const l = await PROV[prov].lista(k); if (!l.length) throw new Error('nenhum modelo'); OF.$('cModelo').innerHTML = '<option value="">Automático (' + PROV[prov].padrao + ')</option>' + l.slice(0, 80).map((m) => '<option>' + OF.esc(m) + '</option>').join(''); OF.toast('✅ ' + PROV[prov].nome + ': ' + l.length + ' modelo(s). Escolha e toque 💾.'); }
      catch (x) { OF.toast('❌ ' + explicar(x.message), 6000); }
    };
    OF.$('cGuardar').onclick = () => {
      const k = chaveDigitada();
      if (k && k !== c.chave) { const p = qualProv(k); if (!p) return naoReconheci(); if (p !== c.prov) c.modelo = ''; c.chave = k; c.prov = p; }
      c.modelo = OF.$('cModelo').value;
      c.prompts[jeito().id] = OF.$('cPrompt').value.trim();
      OF.salvar(); OF.$('cChave').value = c.chave ? '••••••••' + c.chave.slice(-4) : '';
      OF.toast('💾 Guardado.'); pintar(); if (OF.ia.temChave()) OF.$('cCfg').open = false;
    };
    OF.$('cPadrao').onclick = () => { OF.$('cPrompt').value = PROMPTS[jeito().id]; OF.toast('Toque 💾 para guardar.'); };
    OF.$('cApagarChat').onclick = () => { if (confirm('Apagar a conversa "' + jeito().nome + '" da tela?' + (jeito().id === 'apoio' ? ' (O diário continua guardado.)' : ''))) { OF.D[jeito().chat] = []; OF.salvar(); pintar(); } };
  } });
})();
