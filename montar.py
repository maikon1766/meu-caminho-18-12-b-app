# arquivo: montar.py
# Junta a Meu Caminho (index + css + js) num arquivo único: meu-caminho-um-arquivo.html
# Uso: dois cliques, ou "python montar.py" nesta pasta.
import os, re
AQUI = os.path.dirname(os.path.abspath(__file__))
h = open(os.path.join(AQUI, "index.html"), encoding="utf-8").read()
def css(m):
    return "<style>\n" + open(os.path.join(AQUI, m.group(1)), encoding="utf-8").read() + "\n</style>"
def js(m):
    t = open(os.path.join(AQUI, m.group(1)), encoding="utf-8").read().replace("</script", "<\\/script")
    return "<script>/* " + m.group(1) + " */\n" + t + "\n</script>"
h = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, h)
h = re.sub(r'<script src="(js/[^"]+)"></script>', js, h)
h = re.sub(r'<link rel="(manifest|icon)"[^>]*>\n?', "", h)
saida = os.path.join(AQUI, "meu-caminho-um-arquivo.html")
open(saida, "w", encoding="utf-8").write(h)
print("Pronto:", saida, "(%d KB)" % (len(h.encode()) // 1024))
