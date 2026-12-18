/* Meu Caminho — 05-dados.js: tudo fica SÓ neste aparelho (localStorage). Backup em arquivo na aba Ajuda. */
(function () {
  'use strict';
  const K = 'caminho:dados';
  const PADRAO = { dias: {}, diario: [], passos: [], roteiro: {}, plano: {}, consultas: [], phq: [], contatos: [], chat: [], cfg: {} };
  let D;
  try { D = Object.assign({}, PADRAO, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { D = Object.assign({}, PADRAO); }
  OF.D = D;
  OF.salvar = () => { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) { OF.toast('⚠️ Não consegui salvar (memória cheia?). Faça um backup na aba Ajuda.'); } };
  OF.hoje = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  OF.br = (iso) => iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4) : '';
  OF.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  // palavras que pedem atenção: mostra o cartão de ajuda (não manda nada para ninguém)
  OF.RISCO = /\b(me matar|suic[ií]d|n[ãa]o quero (mais )?viver|queria (estar )?morr|vontade de morrer|acabar com (a minha|tudo|minha vida)|me machucar|me cortar|sumir de vez|melhor sem mim)/i;
  OF.cartaoAjuda = () => '<div class="card ajuda"><b>💛 Você não precisa passar por isso sozinho.</b><p>O <b>CVV</b> atende de graça, 24 horas: ligue <b>188</b> ou converse em <b>cvv.org.br</b>. Se puder, chame agora alguém de confiança para ficar com você.</p><div class="lin"><a class="bt" href="tel:188" style="text-align:center;text-decoration:none">📞 Ligar 188</a><a class="bt b2" href="https://cvv.org.br/" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">💬 cvv.org.br</a></div></div>';
})();
