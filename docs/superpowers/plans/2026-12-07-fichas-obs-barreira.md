# Observações nas fichas + Barreira + fichas de traçados — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Observação por imagem nas fichas; novo traçado "Sensor / Barreira Perimetral"; fichas (com fotos e observações) para cada trecho de cerca e de barreira.

**Architecture:** `planta.cercas[]` vira a lista genérica de traçados de perímetro com `tipoId` (ausente = `'cerca'`); tipos com `tracado:true` em `EQUIP_TYPES` entram no modo traçado. Fichas passam a iterar pins (como hoje) e depois traçados por tipo/número; o recorte do traçado centra no bounding box.

**Tech Stack:** ES modules sem build; html2canvas/jsPDF; harness `test-harness.html`.

**Spec:** `docs/superpowers/specs/2026-12-07-fichas-obs-barreira-design.md`

## Global Constraints

- Barreira: `{id:'barreira', label:'Sensor / Barreira Perimetral', color:'#D6336C', cameraLike:false, tracado:true}`; `cerca` ganha `tracado:true`; `CATEGORIAS_INSERIR` Perímetro = `['cerca','barreira']`; `barreira` antes de `outro` em `EQUIP_TYPES` (outro continua o último).
- Traçado sem `tipoId` = `'cerca'` (`.json` antigos idênticos em comportamento e numeração).
- Campos novos (todos opcionais): pin e traçado `obsCorte`, `obsLocal`, `obsView`; traçado `fotoLocal`, `fotoView`, `cropFrac`.
- Observação no PDF: `escHtml`, `white-space:pre-wrap`, ~14px, `#33415A`, logo abaixo da imagem; vazia (ou só espaços) = nada. Coluna de foto ausente não aparece nem se tiver observação.
- PDF sem `clip-path`/`object-fit` novos (html2canvas 1.4.1).
- Vista aérea: cerca e barreira não disponíveis (equipamento).
- Harness: servidor estático Node em `http://localhost:8765` (se não estiver no ar, subir um com `http.createServer`+`fs.readFile`; nunca `npx`), Chrome headless `--dump-dom --virtual-time-budget=15000`; baseline 290 PASS / 0 FAIL; novos testes dentro do `try`, antes de `}catch(err){`, restaurando o estado global.
- Commits direto na master, pt-BR, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. `.json` antigo com cercas sem `tipoId` → mesma Estrutura, mesma numeração "Trecho N", mesma legenda. Teste na Task 2.
2. Projeto com cerca e barreira em plantas diferentes → numeração separada por tipo e contínua entre plantas. Teste na Task 2.
3. Observação com `<`, aspas e quebra de linha → sai escapada e com as quebras no PDF; digitar não perde o foco do campo. Teste na Task 1.
4. Traçado de 2 pontos muito distantes (atravessando a planta) → recorte contém o traçado inteiro sem estourar o canvas. Teste na Task 3.
5. Validação/contadores da aba Gerar contam traçados sem foto. Teste na Task 3.

---

### Task 1: Observações nas fichas dos pins

**Files:** Modify `js/tabs/equipamentos.js`, `js/pdf.js`, `js/main.js`; Test `test-harness.html`

**Interfaces (produz):** `setObsFicha(chave, campo, valor)` em `equipamentos.js` (exposto no window) onde `chave` identifica o item da ficha — nesta task `'p:'+li+':'+pi`; a Task 3 estende para traçados `'t:'+li+':'+ci`. Helper `obsHtml(txt)` em `pdf.js` → `''` se vazio/só espaços, senão o `<div>` escapado. `pageEquipamento` imprime `obsCorte` abaixo do recorte (depois da legenda/info de foco), `obsLocal`/`obsView` abaixo das respectivas fotos.

- [ ] Testes (falham): textarea `#obs-p-0-0-obsCorte` (e `obsLocal`, `obsView`) existe na aba Fichas; `setObsFicha('p:0:0','obsLocal','a<b "c"\nd')` grava no pin sem re-render (o elemento ativo continua o mesmo); `pageEquipamento` com `obsCorte:'x<y'` contém `x&lt;y`; com `obsView` mas sem `fotoView` não contém o texto; obs `'   '` não gera div; pin sem obs gera HTML idêntico ao de antes (comparar com string esperada do bloco, ou ausência de `data-obs`).
- [ ] Implementar (o `<div>` da obs leva `data-obs` para os testes).
- [ ] Harness tudo PASS; commit `Fichas: observação por imagem (aba e PDF)`.

### Task 2: Traçado genérico + Sensor / Barreira Perimetral

**Files:** Modify `js/constants.js`, `js/tabs/planta.js`, `js/numeracao.js`, `js/tabs/estrutura.js`, `js/pdf.js`, `js/persistence.js` (se precisar), `css/style.css` (se precisar); Test `test-harness.html`

**Interfaces (produz):** `tipoDoTracado(c)` → `c.tipoId||'cerca'` (em `utils.js`); `trechosCerca(tipoId='cerca')` → `[{cerca, plantaIdx, cercaIdx, numero}]` só daquele tipo; `TIPOS_TRACADO` = ids de `EQUIP_TYPES` com `tracado` (ordem de EQUIP_TYPES). Editor: qualquer `selectedTipo` em `TIPOS_TRACADO` usa o modo traçado (barra "Traçado de {label}:"), concluir grava `{id, tipoId, label:tipo.label, pontos}`; cores de segmentos/vértices/ícone da linha pelo tipo; prefixo da linha da lista `C{n}` cerca / `B{n}` barreira (n = índice entre traçados daquele tipo na planta). Estrutura gerada: um grupo por tipo traçado (ordem de `TIPOS_TRACADO`) após os pins, linhas `Trecho N — {label}`. `legendaResumo`/`legendaVista`: contagem de trechos por tipo traçado. Mapeamento do PDF: segmento na cor do tipo.

- [ ] Testes (falham): menu Inserir tem "Sensor / Barreira Perimetral" em Perímetro e cada tipo aparece uma vez (teste existente continua passando); selecionar `barreira` mostra a barra de traçado; 2 cliques + concluir cria `cercas[n].tipoId==='barreira'`; cerca sem `tipoId` + barreira em planta 2 → `trechosCerca('cerca')` e `trechosCerca('barreira')` numeram 1.. separadamente; `gruposGerados()` tem grupos `01x Cerca / Concertina` e `01x Sensor / Barreira Perimetral`; `legendaResumo()` conta os dois tipos; segmento da barreira no Mapeamento tem `#D6336C`; vista aérea não oferece barreira no Inserir; `.json` antigo (cercas sem tipoId) normalizado → Estrutura e legenda iguais às de antes.
- [ ] Implementar.
- [ ] Harness tudo PASS; commit `Sensor / Barreira Perimetral: traçado próprio com cor, numeração, Estrutura e legendas`.

### Task 3: Fichas para traçados

**Files:** Modify `js/tabs/equipamentos.js`, `js/pdf.js`, `js/validacao.js`, `js/tabs/gerar.js`, `js/main.js`; Test `test-harness.html`

**Interfaces:** consome Task 1 (`setObsFicha`, `obsHtml`) e Task 2 (`trechosCerca(tipoId)`, `TIPOS_TRACADO`, `tipoDoTracado`). Produz: `generateCropTracadoURL(tracado, pl)` → dataURL 500×350 (recorte centrado no bbox dos pontos; fração = `max(cropFrac||default, bboxW/cw + margem, bboxH/ch + margem)` limitada a 1; desenha a polilinha na cor do tipo, ~5px, com bolinhas nos vértices; muros desenhados como no recorte do pin); fichas na aba após as dos pins (`{Tipo} — Trecho N`, subtítulo com planta quando multi + rótulo), com slider de zoom (`setCropFracTracado(li, ci, val)`), uploads (`handleEquipPhoto` aceita a chave do traçado ou função irmã) e as 3 observações (`chave 't:li:ci'`); `pageEquipamento` reaproveitado para traçados com título `{Tipo} — Trecho N` (parametrizar o rótulo "Ponto"/"Trecho" sem duplicar a função); em `gerarPDF` as páginas dos traçados vêm depois das dos pins; `validarProposta` e a aba Gerar contam traçados nas fichas (`semFoto` e `X/Y`).

- [ ] Testes (falham): aba Fichas mostra card "Cerca / Concertina — Trecho 1" e "Sensor / Barreira Perimetral — Trecho 1"; upload grava `fotoLocal` no traçado; `generateCropTracadoURL` de traçado de (5,50)→(95,50) resolve dataURL de 500×350 e o recorte cobre o traçado (fração ≥ 0.9); `pageEquipamento` do traçado tem título com "Trecho 1" e a legenda da Estrutura pelo id; páginas do PDF (lista montada por `gerarPDF` ou função extraída) incluem as fichas dos traçados depois das dos pins; `validarProposta()` acusa traçado sem foto; contador X/Y da aba Gerar inclui traçados.
- [ ] Implementar.
- [ ] Harness tudo PASS; gerar PDF real (Chrome headless com página temporária) e conferir a ficha de um traçado e uma observação em PNG; apagar a página temporária; commit `Fichas para trechos de cerca e barreira (aba e PDF), validação conta traçados`.

### Task 4: Documentação

- [ ] `CLAUDE.md`: aba 02 (barreira/traçados), aba 04 (observações + fichas de traçados), modelo de dados (`cercas[].tipoId`, campos obs/fotos), `EQUIP_TYPES` (barreira, `tracado`), PDF (observações, fichas de traçados), contagem do harness, entrega 16, limitação sobre recorte de traçados longos se houver. Commit `Docs: observações nas fichas, barreira e fichas de traçados`.
