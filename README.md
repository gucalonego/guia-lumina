# Guia do Lumina ERP

Site estático com o guia de telas do Lumina ERP para as obras Lyon (OBR001 Itupeva e OBR002 Cabreúva).

- `dados.js` — todo o conteúdo do guia (abas, tabelas, passos). Para atualizar o guia, edite só este arquivo.
- `index.html`, `estilo.css`, `app.js` — página, visual, abas e busca.
- `_headers` — pede aos buscadores para não indexar o site.

Endereço: https://guia-lumina.gustavo-calonego.workers.dev

Publicação: Cloudflare (Workers & Pages) ligado a este repositório. Cada `git push` na branch `main` publica sozinho, sem etapa de build (diretório de saída: raiz).

Busca por link: `/?q=distrato` abre o site já com a busca feita. Abas por link: `/#principal`, `/#custos`, etc.
