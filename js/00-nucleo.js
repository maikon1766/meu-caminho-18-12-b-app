/* =========================================================================
   Meu Caminho — 00-nucleo.js
   O "coração": cada módulo chama OF.registrar({...}) e ganha a sua aba.
   Para criar um módulo novo: veja a aba 📚 Como funciona.
   ========================================================================= */
(function () {
  'use strict';
  const OF = (window.OF = window.OF || {});
  OF.versao = '18/12-B';
  const modulos = [];
  OF.$ = (id) => document.getElementById(id);
  OF.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  OF.fmt = (b) => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
  OF.pausa = () => new Promise((r) => setTimeout(r, 0));

  /** Registra um módulo: { id, icone, nome, montar(elemento) } */
  OF.registrar = (m) => { modulos.push(m); };

  /** Abre uma aba pelo id */
  OF.abrir = (id) => {
    const m = modulos.find((x) => x.id === id) || modulos[0]; if (!m) return;
    document.querySelectorAll('#abas button').forEach((b) => b.classList.toggle('on', b.dataset.id === m.id));
    modulos.forEach((x) => { if (x.el) x.el.hidden = x !== m; });
    if (!m.el) { m.el = document.createElement('section'); OF.$('palco').appendChild(m.el); try { m.montar(m.el); } catch (e) { m.el.innerHTML = '<div class="card ruim">❌ O módulo "' + OF.esc(m.nome) + '" deu erro: ' + OF.esc(e.message) + '</div>'; } }
    m.el.hidden = false; OF.guardar('aba', m.id); window.scrollTo(0, 0);
  };

  /** Mensagem rápida embaixo */
  OF.toast = (t, ms) => { const d = document.createElement('div'); d.textContent = t; OF.$('toast').appendChild(d); setTimeout(() => d.remove(), ms || 3200); };

  /** Baixar um arquivo (texto ou Blob) */
  OF.baixar = (nome, conteudo, tipo) => {
    const blob = conteudo instanceof Blob ? conteudo : new Blob([conteudo], { type: tipo || 'text/plain;charset=utf-8' });
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 8000);
  };
  OF.copiar = (t) => navigator.clipboard.writeText(t).then(() => OF.toast('📋 Copiado'), () => OF.toast('Não deu para copiar — use ⬇ Baixar'));

  /** Guardar/ler preferências pequenas (fica só neste aparelho) */
  OF.guardar = (k, v) => { try { localStorage.setItem('caminho:' + k, JSON.stringify(v)); } catch (e) {} };
  OF.ler = (k, padrao) => { try { const v = localStorage.getItem('caminho:' + k); return v == null ? padrao : JSON.parse(v); } catch (e) { return padrao; } };

  /** Carrega um script da internet só quando precisa (pdf.js, JSZip…) */
  const carregados = {};
  OF.script = (url) => carregados[url] || (carregados[url] = new Promise((ok, erro) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = () => { delete carregados[url]; erro(new Error('Sem internet para baixar uma peça (' + url.split('/').slice(2, 3) + ')')); }; document.head.appendChild(s); }));

  OF.iniciar = () => {
    OF.$('versao').textContent = 'v' + OF.versao;
    OF.$('abas').innerHTML = modulos.map((m) => '<button data-id="' + m.id + '"><span>' + m.icone + '</span>' + OF.esc(m.nome) + '</button>').join('');
    OF.$('abas').onclick = (e) => { const b = e.target.closest('button'); if (b) OF.abrir(b.dataset.id); };
    OF.abrir(OF.ler('aba', modulos[0] && modulos[0].id));
  };
  OF.modulos = modulos;
})();
