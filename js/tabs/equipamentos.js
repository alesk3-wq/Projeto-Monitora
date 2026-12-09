import { state } from '../state.js';
import { pontosPorTipo, trechosCerca } from '../numeracao.js';
import { ICONS, TIPOS_TRACADO } from '../constants.js';
import { typeById, fileToDataURL, defaultCropFrac, escHtml, alcanceDe, aberturaDe, ehEquipamento, tipoDoTracado } from '../utils.js';
import { renderContent } from '../nav.js';
import { segmentosMuros, poligonoVisao } from '../visao.js';
import { infoFocoHtml, temEscala, alcanceMDe, cegoDoPin, COR_CEGO } from '../escala.js';

// Textarea de observação de uma imagem da ficha (grava por oninput, sem re-render)
function obsTextarea(chave, id, campo, valor){
  return `<textarea id="${id}" rows="2" placeholder="Observação (opcional)" style="width:100%;margin-top:8px;box-sizing:border-box;" oninput="setObsFicha('${chave}','${campo}',this.value)">${escHtml(valor||'')}</textarea>`;
}

// 'p:li:pi' → pin; 't:li:ci' → traçado (cerca/barreira) da planta li
function itemDaFicha(chave){
  const [k, li, i] = String(chave).split(':');
  const pl = state.plantas[+li];
  if(k === 'p') return pl?.pins[+i] || null;
  if(k === 't') return pl?.cercas?.[+i] || null;
  return null;
}

// Todos os traçados (cerca, depois barreira; por número) — ordem das fichas de traçado na aba e no PDF
export function tracadosGlobais(){
  return TIPOS_TRACADO.flatMap(tid=>trechosCerca(tid));
}

export function setObsFicha(chave, campo, valor){
  const it = itemDaFicha(chave);
  if(it) it[campo] = valor;
}

// Card de uma ficha (pin ou traçado). c: {chave ('p:li:pi'/'t:li:ci'; ids obs-p-li-pi-campo), sufixo (ids do recorte), item, tipoId, titulo, subtitulo,
// sliderMax, onSlider (JS do onchange), fotoJs(campo) (JS do onchange do upload), extraCorte (HTML)}
function cardFicha(c){
  const it = c.item, t = typeById(c.tipoId);
  // upload + ✕ para remover a foto (só aparece quando há foto)
  const inputFoto = (campo)=> `<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
            <input type="file" accept="image/*" onchange="${c.fotoJs(campo)}" style="flex:1;min-width:0;">
            ${it[campo] ? `<button type="button" class="btn-remover-foto" title="Remover foto" onclick="removerFotoFicha('${c.chave}', '${campo}')" style="flex-shrink:0;width:28px;height:28px;border-radius:50%;border:1px solid #E3E8EF;background:#fff;color:#C0392B;font-weight:700;cursor:pointer;line-height:1;">✕</button>` : ''}
          </div>`;
  const obs = (campo)=> obsTextarea(c.chave, `obs-${c.chave.replace(/:/g,'-')}-${campo}`, campo, it[campo]);
  return `
      <div class="card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
          <span class="icon-dot" style="width:30px;height:30px;background:${t.color}">${ICONS[t.id]||''}</span>
          <div>
            <div style="font-weight:800;color:var(--text-dark);">${c.titulo}</div>
            <div style="font-size:12.5px;color:var(--text-mid);">${c.subtitulo}</div>
          </div>
        </div>
        <div class="row">
          <div>
            <label>Localização na planta (automática)</label>
            <img id="cropPreview-${c.sufixo}" style="width:100%;height:150px;object-fit:cover;border-radius:8px;border:1px solid #E3E8EF;background:#F4F6F9;">
            <label style="margin-top:8px;">Zoom do recorte</label>
            <input id="cropSlider-${c.sufixo}" type="range" min="10" max="${c.sliderMax}" step="1"
              value="${Math.round((it.cropFrac||0.28)*100)}"
              onchange="${c.onSlider}" style="width:100%;">
            ${c.extraCorte||''}
            ${obs('obsCorte')}
          </div>
          <div>
            <label>Foto do local de ${t.soFotoLocal ? 'fixação' : 'instalação'}</label>
            ${inputFoto('fotoLocal')}
            ${it.fotoLocal ? `<img src="${it.fotoLocal}" style="width:100%;height:110px;object-fit:cover;border-radius:8px;">` : ''}
            ${obs('obsLocal')}
          </div>
          ${t.soFotoLocal ? '' : `<div>
            <label>Foto do que o equipamento vai visualizar</label>
            ${inputFoto('fotoView')}
            ${it.fotoView ? `<img src="${it.fotoView}" style="width:100%;height:110px;object-fit:cover;border-radius:8px;">` : ''}
            ${obs('obsView')}
          </div>`}
        </div>
      </div>
    `;
}

export function tplEquipamentos(){
  const multi = state.plantas.length > 1;
  const nomePl = (li)=> state.plantas[li].nome||('Planta '+(li+1));
  const tracados = tracadosGlobais();
  const total = state.plantas.reduce((s,pl)=>s+pl.pins.filter(ehEquipamento).length, 0) + tracados.length;
  // Ordem das fichas = ordem da Estrutura: por tipo (EQUIP_TYPES) e, dentro do tipo, pelo número;
  // depois os traçados (cerca, barreira), por número
  const cardsPins = pontosPorTipo().map(g=>g.pontos.map(({pin:p, plantaIdx:li, pinIdx:pi, numero})=>cardFicha({
    chave:'p:'+li+':'+pi, sufixo:`${li}-${pi}`, item:p, tipoId:p.tipoId,
    titulo:`${typeById(p.tipoId).label} — Ponto ${numero}`,
    subtitulo:`${multi ? `Planta — ${nomePl(li)}${p.label?' · ':''}` : ''}${p.label||''}`,
    sliderMax:60, onSlider:`setCropFrac(${li}, ${pi}, this.value)`,
    fotoJs:(campo)=>`handleEquipPhoto(event, ${li}, ${pi}, '${campo}')`,
    extraCorte: infoFocoHtml(p, state.plantas[li]),
  })).join('')).join('');
  const cardsTracados = tracados.map(({cerca:c, plantaIdx:li, cercaIdx:ci, numero})=>{
    const t = typeById(tipoDoTracado(c));
    const rot = c.label && c.label!==t.label ? c.label : '';
    return cardFicha({
      chave:'t:'+li+':'+ci, sufixo:`t-${li}-${ci}`, item:c, tipoId:t.id,
      titulo:`${t.label} — Trecho ${numero}`,
      subtitulo:`${multi ? `Planta — ${nomePl(li)}${rot?' · ':''}` : ''}${rot}`,
      sliderMax:100, onSlider:`setCropFracTracado(${li}, ${ci}, this.value)`,
      fotoJs:(campo)=>`handleFotoFicha(event, 't:${li}:${ci}', '${campo}')`,
    });
  }).join('');
  return `
    <h1 class="pagetitle">04 · Fichas de Equipamentos</h1>
    <p class="pagesub">Uma página individual é gerada para cada equipamento posicionado na planta e para cada trecho de cerca/barreira, com a localização e as fotos do local.</p>
    ${total===0 ? `<div class="card"><div class="empty-hint">Nenhum equipamento posicionado ainda. Vá até a aba Planta para adicionar.</div></div>` : cardsPins + cardsTracados}
  `;
}

// Upload de foto de uma ficha pela chave ('p:li:pi' pin, 't:li:ci' traçado)
export async function handleFotoFicha(e, chave, field){
  const f = e.target.files[0]; if(!f) return;
  const it = itemDaFicha(chave); if(!it) return;
  it[field] = await fileToDataURL(f);
  renderContent();
}

// Remove a foto de uma ficha (botão ✕ ao lado do upload)
export function removerFotoFicha(chave, field){
  const it = itemDaFicha(chave); if(!it || !it[field]) return;
  if(!confirm('Remover esta foto da ficha?')) return;
  it[field] = null;
  renderContent();
}

export function handleEquipPhoto(e, li, pi, field){
  return handleFotoFicha(e, 'p:'+li+':'+pi, field);
}

export function setCropFrac(li, pi, val){
  const pl = state.plantas[li];
  pl.pins[pi].cropFrac = parseInt(val)/100;
  generateCropDataURL(pl.pins[pi], pl).then(url=>{
    const el = document.getElementById(`cropPreview-${li}-${pi}`);
    if(el && url) el.src = url;
  });
}

export function setCropFracTracado(li, ci, val){
  const pl = state.plantas[li], c = pl.cercas[ci];
  c.cropFrac = parseInt(val)/100;
  generateCropTracadoURL(c, pl).then(url=>{
    const el = document.getElementById(`cropPreview-t-${li}-${ci}`);
    if(el && url) el.src = url;
  });
}

export function afterEquipamentosRender(){
  state.plantas.forEach((pl,li)=>{
    if(pl.imagem){
      const img = new Image();
      img.onload = ()=>{
        pl.pins.forEach((p,pi)=>{
          if(!p.cropFrac){
            const s = document.getElementById(`cropSlider-${li}-${pi}`);
            if(s) s.value = Math.round(defaultCropFrac(img.naturalWidth)*100);
          }
        });
        // traçados: o slider mostra a fração efetiva (o bounding box pode exigir mais que o cropFrac)
        (pl.cercas||[]).forEach((c,ci)=>{
          const s = document.getElementById(`cropSlider-t-${li}-${ci}`);
          if(s) s.value = Math.round(fracRecorteTracado(c, img.naturalWidth, img.naturalHeight)*100);
        });
      };
      img.src = pl.imagem;
    }
    pl.pins.forEach((p,pi)=>{
      generateCropDataURL(p, pl).then(url=>{
        const el = document.getElementById(`cropPreview-${li}-${pi}`);
        if(el && url) el.src = url;
      });
    });
    (pl.cercas||[]).forEach((c,ci)=>{
      generateCropTracadoURL(c, pl).then(url=>{
        const el = document.getElementById(`cropPreview-t-${li}-${ci}`);
        if(el && url) el.src = url;
      });
    });
  });
}

// Carrega a imagem da planta e entrega ao desenho(img) o canvas; resolve com o dataURL JPEG (ou null)
function comImagemPlanta(pl, desenho){
  return new Promise((resolve)=>{
    if(!pl || !pl.imagem){ resolve(null); return; }
    const img = new Image();
    img.onload = ()=> resolve(desenho(img));
    img.onerror = ()=>resolve(null);
    img.src = pl.imagem;
  });
}

// Recorte 500×350 da planta centrado em (cx, cy) px da imagem, com a fração cropFrac (0–1) da imagem,
// e os muros desenhados por cima. Devolve {canvas, ctx, segs (muros em px do canvas), pt(xPct, yPct)}.
function recortePlanta(img, pl, cx, cy, cropFrac){
  const cw = img.naturalWidth, ch = img.naturalHeight;
  const cropW = cw*cropFrac, cropH = ch*cropFrac;
  let sx = cx - cropW/2, sy = cy - cropH/2;
  sx = Math.max(0, Math.min(cw-cropW, sx));
  sy = Math.max(0, Math.min(ch-cropH, sy));
  const canvas = document.createElement('canvas');
  canvas.width = 500; canvas.height = 350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#F4F6F9'; ctx.fillRect(0,0,canvas.width,canvas.height);
  const scale = Math.min(canvas.width/cropW, canvas.height/cropH);
  const dw = cropW*scale, dh = cropH*scale;
  const dx = (canvas.width-dw)/2, dy = (canvas.height-dh)/2;
  ctx.drawImage(img, sx, sy, cropW, cropH, dx, dy, dw, dh);
  const pt = (xPct, yPct)=>({ x: dx + ((xPct/100*cw - sx)/cropW)*dw, y: dy + ((yPct/100*ch - sy)/cropH)*dh });
  // muros em px do canvas (imagem inteira escalada e deslocada como o recorte): desenhados e usados no corte do foco
  const segs = segmentosMuros(pl, cw*dw/cropW, ch*dh/cropH, dx - sx*dw/cropW, dy - sy*dh/cropH);
  if(segs.length){
    ctx.save();
    ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.strokeStyle = typeById('muro').color;
    segs.forEach(([a,b])=>{ ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); });
    ctx.restore();
  }
  return { canvas, ctx, segs, pt, escalaX: cw*dw/cropW };
}

export function generateCropDataURL(pin, planta){
  const pl = planta || state.planta;
  return comImagemPlanta(pl, (img)=>{
    const cw = img.naturalWidth, ch = img.naturalHeight;
    const cropFrac = pin.cropFrac || defaultCropFrac(cw);
    const { canvas, ctx, segs, pt, escalaX } = recortePlanta(img, pl, (pin.x/100)*cw, (pin.y/100)*ch, cropFrac);
    const { x: markerX, y: markerY } = pt(pin.x, pin.y);
    // Foco da câmera por baixo do marcador: setor na direção do pin, ou círculo cheio (foco360)
    const t = typeById(pin.tipoId);
    if(t.cameraLike){
      // px do canvas — visual consistente entre fichas, independente do cropFrac; alcance e abertura
      // de cada lado (Bullet/Dome) vêm do pin, como no editor
      const alc = t.foco360 ? 1 : alcanceDe(pin);
      const ppmC = temEscala(pl) ? escalaX/pl.escala.metrosLargura : null;
      const R = ppmC ? alcanceMDe(pin)*ppmC : 75*alc;
      ctx.fillStyle = t.color + '40';
      const ab = aberturaDe(pin), dirc = pin.direcao||0;
      const poly = segs.length ? (t.foco360 ? poligonoVisao(markerX, markerY, R, 0, 360, segs, true) : poligonoVisao(markerX, markerY, R, dirc-ab.esq, dirc+ab.dir, segs)) : null;
      if(poly){
        ctx.beginPath();
        poly.forEach((q,i)=> i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y));
        ctx.closePath();
        ctx.fill();
      } else if(t.foco360){
        ctx.beginPath();
        ctx.arc(markerX, markerY, R, 0, Math.PI*2);
        ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = t.color + '88'; ctx.stroke();
      } else {
        const a = ((pin.direcao||0) - 90) * Math.PI/180; // 0° = norte/topo → ângulo do canvas
        ctx.beginPath();
        ctx.moveTo(markerX, markerY);
        ctx.arc(markerX, markerY, R, a - ab.esq*Math.PI/180, a + ab.dir*Math.PI/180);
        ctx.closePath();
        ctx.fill();
      }
      // ponto cego (Bullet/Dome com escala): faixa vermelha junto à câmera, cortada pelos muros
      const cm = (ppmC && t.ajustaAlcance) ? cegoDoPin(pin) : 0;
      if(cm > 0){
        const Rc = Math.min(cm*ppmC, R);
        const pc = segs.length ? poligonoVisao(markerX, markerY, Rc, dirc-ab.esq, dirc+ab.dir, segs) : null;
        ctx.beginPath();
        if(pc) pc.forEach((q,i)=> i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y));
        else { const a2 = (dirc - 90) * Math.PI/180; ctx.moveTo(markerX, markerY); ctx.arc(markerX, markerY, Rc, a2 - ab.esq*Math.PI/180, a2 + ab.dir*Math.PI/180); }
        ctx.closePath();
        ctx.fillStyle = COR_CEGO + '55'; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = COR_CEGO; ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.arc(markerX, markerY, 10, 0, Math.PI*2);
    ctx.fillStyle = typeById(pin.tipoId).color;
    ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke();
    return canvas.toDataURL('image/jpeg', 0.9);
  });
}

// Fração do recorte de um traçado: a maior entre cropFrac (ou o default pela largura) e a que
// contém o bounding box dos pontos com 10% de margem de cada lado; limitada a 1.
export function fracRecorteTracado(tracado, cw, ch){
  const xs = (tracado.pontos||[]).map(p=>p.x), ys = (tracado.pontos||[]).map(p=>p.y);
  const bw = xs.length ? (Math.max(...xs)-Math.min(...xs))/100 : 0;
  const bh = ys.length ? (Math.max(...ys)-Math.min(...ys))/100 : 0;
  return Math.min(1, Math.max(tracado.cropFrac || defaultCropFrac(cw), bw + 0.2, bh + 0.2));
}

// Recorte da ficha de um traçado (cerca/barreira): centrado no bounding box dos pontos, polilinha
// na cor do tipo com bolinhas nos vértices; muros como no recorte do pin.
export function generateCropTracadoURL(tracado, planta){
  const pl = planta || state.planta;
  return comImagemPlanta(pl, (img)=>{
    const cw = img.naturalWidth, ch = img.naturalHeight;
    const pts = tracado.pontos||[];
    const xs = pts.map(p=>p.x), ys = pts.map(p=>p.y);
    const mx = xs.length ? (Math.min(...xs)+Math.max(...xs))/2 : 50, my = ys.length ? (Math.min(...ys)+Math.max(...ys))/2 : 50;
    const { canvas, ctx, pt } = recortePlanta(img, pl, mx/100*cw, my/100*ch, fracRecorteTracado(tracado, cw, ch));
    const cor = typeById(tipoDoTracado(tracado)).color;
    const cp = pts.map(p=>pt(p.x, p.y));
    if(cp.length){
      ctx.save();
      ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = cor;
      ctx.beginPath();
      cp.forEach((q,i)=> i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y));
      ctx.stroke();
      cp.forEach(q=>{
        ctx.beginPath(); ctx.arc(q.x, q.y, 6, 0, Math.PI*2);
        ctx.fillStyle = cor; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
      });
      ctx.restore();
    }
    return canvas.toDataURL('image/jpeg', 0.9);
  });
}
