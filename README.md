# Guia de Leonida

Guia de bolso em português: mapa com bolhas por bairro, checklist por capítulo e alertas do que some antes de avançar.
No iPhone: abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início.

## Créditos e licenças

- Mapa: GTA VI Community Map v18, de Yanis e da comunidade do [GTADB.ORG](https://map.gtadb.org), licença
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Alterações: recortado, sem a legenda, dividido em blocos de 1024 px.
- Posições dos bairros: GTA VI Landmarks Data, GTADB.ORG, CC BY 4.0.
- [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2-Clause) e Leaflet.markercluster 1.5.3 (MIT), em `lib/`.

Projeto de fã, não oficial, sem vínculo com a Rockstar Games ou a Take-Two Interactive.

## Como os capítulos são atualizados

Cada capítulo é um módulo separado em `data/`:

- `data/index.json`: a lista de capítulos e as novidades. Capítulo pronto tem `"file"`; capítulo que ainda vai entrar tem `"soon": true` e aparece apagado no app.
- `data/nodes.json`: os lugares do mapa, usados por todos os capítulos.
- `data/capN.json`: um capítulo inteiro: `title`, `pnr` (missão sem volta), `region`, `view` (x1, y1, x2, y2 do mapa), `lost`, `kept` e `items`.

Cada item tem `id` fixo (o progresso marcado depende dele), `c` (categoria: carta, arma, carro, ouro, bunker, missao, missavel, principal, egg), `ch` (capítulo), `t` (nome) e, se houver, `s` (subtítulo), `d` (como fazer), `o` (recompensa ou nota), `a` (lugar em nodes.json), `dl` (prazo), `m` (some ao avançar), `p` (ponto sem volta) e `u` (não confirmado).

Para lançar o capítulo 4: criar `data/cap4.json`, trocar `"soon": true` por `"file": "data/cap4.json"` no índice e colocar uma linha nova em `news` com `v` maior. Quem já instalou recebe a atualização na próxima vez que abrir o app com internet e vê o aviso de novidades.
