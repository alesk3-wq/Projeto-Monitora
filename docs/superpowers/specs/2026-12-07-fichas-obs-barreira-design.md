# Observações nas fichas + Sensor/Barreira Perimetral + fichas para traçados — design

## Por que

- O usuário quer anotar observações sobre cada imagem da ficha (o que observar na foto, detalhes da instalação).
- No projeto em andamento entram **sensores/barreiras perimetrais**. A barreira é um equipamento ativo, de alarme, e precisa aparecer separada da Cerca / Concertina, que é barreira física, na Estrutura e nas legendas.
- Os traçados de perímetro (cerca e barreira) hoje não têm ficha. O usuário quer pôr imagens neles como faz nos demais equipamentos.

## Aprovado pelo usuário (no chat)

1. **Caixa de observação** embaixo de cada imagem da ficha: recorte da planta, foto do local e foto da visualização. É texto livre.
   - No PDF, sai logo abaixo da imagem correspondente, em letra menor. Uma observação vazia não aparece.
   - O texto fica salvo no `.json`.
2. **Novo item "Sensor / Barreira Perimetral"**, separado da cerca, traçado ponto a ponto como a cerca, com cor própria.
   - Fica no menu Inserir › Perímetro.
   - Na Estrutura e nas legendas aparece como grupo próprio (`NNx Sensor / Barreira Perimetral`). A numeração "Trecho N" é própria, contínua entre plantas.
   - O nome foi escolha minha, a partir das palavras do usuário. Trocar depois é só mudar a constante.
3. **Cerca e barreira geram ficha**, uma por trecho, com:
   - título `{Tipo} — Trecho N`;
   - recorte da planta mostrando o traçado;
   - foto do local, foto da visualização e as 3 observações.

## Decisões de como fazer (minhas)

- **Modelo de dados.** Os traçados continuam em `planta.cercas[]`, que vira a lista de traçados de perímetro.
  - Cada traçado ganha `tipoId` (`'cerca'` | `'barreira'`). Sem `tipoId` vale `'cerca'`, então `.json` antigos funcionam iguais.
  - Novos campos opcionais no traçado: `fotoLocal`, `fotoView`, `cropFrac`, `obsCorte`, `obsLocal`, `obsView`.
  - Os pins ganham os mesmos campos `obsCorte`, `obsLocal` e `obsView`.
- **`EQUIP_TYPES`:** `{id:'barreira', label:'Sensor / Barreira Perimetral', color:'#D6336C', tracado:true}`, e `cerca` também ganha `tracado:true`. Ícone SVG desenhado à mão (duas torres com feixes). `CATEGORIAS_INSERIR` › Perímetro: `['cerca','barreira']`.
- **Editor:**
  - Qualquer tipo `tracado` entra no modo traçado, com a barra que hoje é só da cerca (texto "Traçado de {label}").
  - Concluir grava `{id, tipoId, label: tipo.label, pontos}`.
  - Os segmentos, os vértices e o ícone da linha na lista usam a cor do tipo.
  - A linha na lista mostra o tipo (C1/B1 ou o ícone do tipo).
  - A barreira não aparece na vista aérea (é equipamento, como a cerca).
- **Numeração:** `trechosCerca(tipoId='cerca')` filtra por tipo. Cada tipo tem sua sequência "Trecho N" contínua entre plantas.
- **Estrutura gerada:** um grupo por tipo de traçado (cerca e depois barreira), depois dos pins. A descrição fica presa ao `id`, como hoje.
- **Legendas:**
  - `legendaResumo`, `legendaVista` e a legenda do Mapeamento contam os trechos por tipo.
  - O Mapeamento do PDF desenha cada traçado na cor do seu tipo.
- **Fichas (aba e PDF):**
  - Primeiro as fichas dos pins, na ordem de hoje. Depois as dos traçados: cerca, depois barreira, por número.
  - O recorte do traçado centra no bounding box dos pontos, com a fração mínima que contém o traçado com margem. O slider "Zoom do recorte" continua funcionando (`cropFrac`).
  - O traçado é desenhado no recorte, na cor do tipo e com espessura visível.
  - A legenda da ficha (`legendaFicha`) acha a linha da Estrutura pelo `id`, como nos pins.
- **Observações:**
  - Na aba Fichas, um `textarea` (2 linhas, placeholder "Observação (opcional)") embaixo de cada uma das 3 imagens. Grava ao digitar, sem re-renderizar.
  - No PDF, o texto sai escapado (`escHtml`), com `white-space:pre-wrap`, ~14px, cor `#33415A`, abaixo da imagem.
  - Se só houver observação, e não foto, para uma coluna de foto, essa coluna **não** aparece. A observação acompanha a foto.
- **Validação e Gerar:**
  - "Fichas com fotos completas" passa a contar também os traçados sem foto.
  - O contador "Fichas completas X/Y" inclui os traçados.
  - "Pontos na planta" continua contando só pins.

## Não fazer

- Fonte do PDF selecionável (pausado pelo usuário).
- Metragem do traçado.
- Ficha para muro ou itens de cenário.
