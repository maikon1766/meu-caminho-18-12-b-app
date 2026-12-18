# 🧬 Receita para recriar: Meu Caminho

_Gerada sem IA, lendo 36 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Meu Caminho
- **Partes de código:** 13 (2 tela, 10 logica, 0 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** nenhuma

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-nucleo.js       ← Meu Caminho — 00-nucleo.js O "coração": cada módulo chama OF.registrar (era js/00-nucleo.js)
js/15-dados.js        ← Meu Caminho — 05-dados.js: tudo fica SÓ neste aparelho (localStorage). (era js/05-dados.js)
js/20-hoje.js         ← Meu Caminho — 10-hoje.js · 🌤 como foi o dia (1 minuto) (era js/10-hoje.js)
js/25-conversar.js    ← Meu Caminho — 20-conversar.js · 💬 conversar com IA (a chave fica só n (era js/20-conversar.js)
js/30-roteiro.js      ← Meu Caminho — 30-roteiro.js · 🗺 roteiro de vida em passos pequenos (era js/30-roteiro.js)
js/35-consultas.js    ← Meu Caminho — 40-consultas.js · 🩺 marcar médico/psicólogo, lembrete n (era js/40-consultas.js)
js/40-progresso.js    ← Meu Caminho — 50-progresso.js · 📈 gráfico, questionário PHQ-9 (uso li (era js/50-progresso.js)
js/45-ajuda.js        ← Meu Caminho — 60-ajuda.js · 🆘 ajuda agora, meu plano para dias difíce (era js/60-ajuda.js)
js/50-iniciar.js      ← Meu Caminho — 99-iniciar.js (era js/99-iniciar.js)
js/55-montar.js       ← arquivo: montar.py Junta a Meu Caminho (index + css + js) num arquivo  (era montar.py)
js/60-hub.js          ← Meu-Caminho-18-12-B — Meu-Caminho-18-12-B (era hub.html)
js/65-inicio.js       ← Meu Caminho (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/00-nucleo.js` | `js/10-nucleo.js` | logica | Meu Caminho — 00-nucleo.js O "coração": cada módulo chama OF.registrar({...}) e ganha a su | — |
| 2 | `js/05-dados.js` | `js/15-dados.js` | logica | Meu Caminho — 05-dados.js: tudo fica SÓ neste aparelho (localStorage). Backup em arquivo n | — |
| 3 | `js/10-hoje.js` | `js/20-hoje.js` | logica | Meu Caminho — 10-hoje.js · 🌤 como foi o dia (1 minuto) | — |
| 4 | `js/20-conversar.js` | `js/25-conversar.js` | logica | Meu Caminho — 20-conversar.js · 💬 conversar com IA (a chave fica só no aparelho) Três jei | — |
| 5 | `js/30-roteiro.js` | `js/30-roteiro.js` | logica | Meu Caminho — 30-roteiro.js · 🗺 roteiro de vida em passos pequenos | — |
| 6 | `js/40-consultas.js` | `js/35-consultas.js` | logica | Meu Caminho — 40-consultas.js · 🩺 marcar médico/psicólogo, lembrete na agenda, perguntas  | — |
| 7 | `js/50-progresso.js` | `js/40-progresso.js` | logica | Meu Caminho — 50-progresso.js · 📈 gráfico, questionário PHQ-9 (uso livre) e relatório par | — |
| 8 | `js/60-ajuda.js` | `js/45-ajuda.js` | logica | Meu Caminho — 60-ajuda.js · 🆘 ajuda agora, meu plano para dias difíceis, pessoas, backup | — |
| 9 | `js/99-iniciar.js` | `js/50-iniciar.js` | logica | Meu Caminho — 99-iniciar.js | — |
| 10 | `montar.py` | `js/55-montar.js` | logica | arquivo: montar.py Junta a Meu Caminho (index + css + js) num arquivo único: meu-caminho-u | ([^, [^ |
| 11 | `hub.html` | `js/60-hub.js` | tela | Meu-Caminho-18-12-B — Meu-Caminho-18-12-B | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 12 | `css/app.css` | css/app.css | estilo | Oficina SK — visual no estilo do Caça-Bug. Tema claro | — |
| 13 | `index.html` | `js/65-inicio.js` | tela | Meu Caminho | app.css, manifest.json, favicon.ico, icon.svg |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Meu Caminho" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-nucleo.js` (era `js/00-nucleo.js`, 55 linhas)

```text
Crie js/10-nucleo.js. Ele faz: Meu Caminho — 00-nucleo.js O "coração": cada módulo chama OF.registrar({...}) e ganha a sua aba. Para criar um módulo novo: veja a aba 📚 Como funciona.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-dados.js` (era `js/05-dados.js`, 17 linhas)

```text
Crie js/15-dados.js. Ele faz: Meu Caminho — 05-dados.js: tudo fica SÓ neste aparelho (localStorage). Backup em arquivo na aba Ajuda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-hoje.js` (era `js/10-hoje.js`, 28 linhas)

```text
Crie js/20-hoje.js. Ele faz: Meu Caminho — 10-hoje.js · 🌤 como foi o dia (1 minuto).
No app original ele tinha estas funções/partes: pintar, reg.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-conversar.js` (era `js/20-conversar.js`, 120 linhas)

```text
Crie js/25-conversar.js. Ele faz: Meu Caminho — 20-conversar.js · 💬 conversar com IA (a chave fica só no aparelho) Três jeitos de conversar, cada um com a sua conversa guardada: 💛 Apoio   — acolhimento (o pedido aparece e você pode mudar) 💬 Livre   — sem pedido nenhum: só o que você escrever vai para a IA.
No app original ele tinha estas funções/partes: qualProv, cfg, jeito, promptDe, modelo, explicar, perguntar, lista, status, pintar, chaveDigitada, naoReconheci.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models?key=, https://api.groq.com/openai/v1/models, https://openrouter.ai/api/v1/models, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-roteiro.js` (era `js/30-roteiro.js`, 47 linhas)

```text
Crie js/30-roteiro.js. Ele faz: Meu Caminho — 30-roteiro.js · 🗺 roteiro de vida em passos pequenos.
No app original ele tinha estas funções/partes: pintar, texto, pedido.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-consultas.js` (era `js/40-consultas.js`, 40 linhas)

```text
Crie js/35-consultas.js. Ele faz: Meu Caminho — 40-consultas.js · 🩺 marcar médico/psicólogo, lembrete na agenda, perguntas para levar.
No app original ele tinha estas funções/partes: ics, fim, pintar, item.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-progresso.js` (era `js/50-progresso.js`, 56 linhas)

```text
Crie js/40-progresso.js. Ele faz: Meu Caminho — 50-progresso.js · 📈 gráfico, questionário PHQ-9 (uso livre) e relatório para levar na consulta.
No app original ele tinha estas funções/partes: faixa, ultimos, media, grafico, relatorio, cont, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-ajuda.js` (era `js/60-ajuda.js`, 24 linhas)

```text
Crie js/45-ajuda.js. Ele faz: Meu Caminho — 60-ajuda.js · 🆘 ajuda agora, meu plano para dias difíceis, pessoas, backup.
No app original ele tinha estas funções/partes: txt.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-iniciar.js` (era `js/99-iniciar.js`, 3 linhas)

```text
Crie js/50-iniciar.js. Ele faz: Meu Caminho — 99-iniciar.js.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-montar.js` (era `montar.py`, 18 linhas)

```text
Crie js/55-montar.js. Ele faz: arquivo: montar.py Junta a Meu Caminho (index + css + js) num arquivo único: meu-caminho-um-arquivo.html Uso: dois cliques, ou "python montar.py" nesta pasta.
No app original ele tinha estas funções/partes: css.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-hub.js` (era `hub.html`, 81 linhas)

```text
Crie js/60-hub.js. Ele faz: Meu-Caminho-18-12-B — Meu-Caminho-18-12-B.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-inicio.js` (era `index.html`, 41 linhas)

```text
Crie js/65-inicio.js. Ele faz: Meu Caminho.
Ele usa o que já foi criado em: js/10-nucleo.js, js/15-dados.js, js/20-hoje.js, js/25-conversar.js, js/30-roteiro.js, js/35-consultas.js, js/40-progresso.js, js/45-ajuda.js, js/50-iniciar.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-nucleo.js, js/15-dados.js, js/20-hoje.js, js/25-conversar.js, js/30-roteiro.js, js/35-consultas.js, js/40-progresso.js, js/45-ajuda.js, js/50-iniciar.js, js/55-montar.js, js/60-hub.js, js/65-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
