import { state } from '../state.js';
import { paginarObjetivo, carregarFontesPdf } from '../pdf.js';

const fmtN = (n)=> n.toLocaleString('pt-BR');

export function tplObjetivo(){
  const o = state.objetivo;
  return `
    <h1 class="pagetitle">01 · Problema & Solução</h1>
    <p class="pagesub">Equivalente às seções "Área a ser Monitorada" e "Diretriz da Proposta" do padrão atual.</p>
    <div class="card">
      <div class="hint" style="margin-bottom:12px;">Dica: comece a linha com <b>•</b> ou <b>-</b> para virar item de lista no PDF; linha curta terminando em <b>:</b> vira subtítulo em negrito; as outras linhas viram parágrafos. Deixe uma linha em branco para separar blocos.</div>
      <label>Problema / Contexto de risco (área a ser monitorada, vulnerabilidades, riscos atuais)</label>
      <textarea style="min-height:130px" oninput="setObjetivo('problema', this.value)">${o.problema}</textarea>
      <div id="cnt-problema" class="cnt-objetivo" style="font-size:12px;color:var(--text-mid);text-align:right;margin:-4px 0 10px;">${fmtN((o.problema||'').length)} caracteres</div>
      <label>Solução / Diretriz da proposta (visão geral da solução proposta)</label>
      <textarea style="min-height:130px" oninput="setObjetivo('solucao', this.value)">${o.solucao}</textarea>
      <div id="cnt-solucao" class="cnt-objetivo" style="font-size:12px;color:var(--text-mid);text-align:right;margin:-4px 0 10px;">${fmtN((o.solucao||'').length)} caracteres</div>
      <div id="paginasObjetivo" style="font-size:13px;font-weight:600;color:var(--text-dark);padding:8px 12px;border-radius:8px;background:#F4F6F9;">${resumoTexto(null)}</div>
    </div>
  `;
}

function resumoTexto(nPaginas){
  const o = state.objetivo;
  const total = (o.problema||'').length + (o.solucao||'').length;
  const pags = nPaginas==null ? 'calculando páginas…'
    : nPaginas===1 ? 'cabe em 1 página no PDF'
    : `vai ocupar ${nPaginas} páginas no PDF (o texto continua na página seguinte)`;
  return `Total: ${fmtN(total)} caracteres · ${pags}`;
}

// Mede quantas páginas o Objetivo vai ocupar no PDF, com a mesma paginação do gerarPDF
let raizMedida = null, timer = null, seq = 0;
export async function medirPaginasObjetivo(){
  const s = ++seq;
  await carregarFontesPdf();
  if(s !== seq) return null;
  if(!raizMedida || !raizMedida.isConnected){
    raizMedida = document.createElement('div');
    raizMedida.style.cssText = 'position:absolute;left:-99999px;top:0;';
    document.body.appendChild(raizMedida);
  }
  const n = paginarObjetivo(raizMedida).length;
  const el = document.getElementById('paginasObjetivo');
  if(el) el.textContent = resumoTexto(n);
  return n;
}

export function setObjetivo(campo, valor){
  state.objetivo[campo] = valor;
  const c = document.getElementById('cnt-'+campo);
  if(c) c.textContent = fmtN(valor.length) + ' caracteres';
  const el = document.getElementById('paginasObjetivo');
  if(el) el.textContent = resumoTexto(null);
  clearTimeout(timer);
  timer = setTimeout(medirPaginasObjetivo, 400);
}

export function afterObjetivoRender(){ medirPaginasObjetivo(); }
