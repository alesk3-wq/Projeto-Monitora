import { state } from './state.js';
import { ehEquipamento, fichaCompleta } from './utils.js';
import { resumoEstrutura } from './tabs/estrutura.js';
import { tracadosGlobais } from './tabs/equipamentos.js';

export const CHECKS = [
  {campo:'projeto', label:'Unidade preenchida'},
  {campo:'objetivo', label:'Problema & Solução preenchidos'},
  {campo:'planta', label:'Planta baixa anexada'},
  {campo:'estrutura', label:'Estrutura com itens'},
  {campo:'fichas', label:'Fichas com fotos completas'},
  {campo:'premissas', label:'Premissas cadastradas'},
];

export function validarProposta(){
  const pend = [];
  if(!(state.projeto.unidade||'').trim()) pend.push({campo:'projeto', msg:'Unidade/local não preenchida (aba Dados do Projeto)'});
  if(!(state.objetivo.problema||'').trim()) pend.push({campo:'objetivo', msg:'"Área a ser Monitorada" vazia (aba 01)'});
  if(!(state.objetivo.solucao||'').trim()) pend.push({campo:'objetivo', msg:'"Diretriz da Proposta" vazia (aba 01)'});
  if(!state.plantas.some(pl=>pl.imagem)) pend.push({campo:'planta', msg:'Nenhuma planta baixa anexada (aba 02)'});
  const { temItens } = resumoEstrutura();
  if(!temItens) pend.push({campo:'estrutura', msg:'Nenhum equipamento na Estrutura (aba 03)'});
  // pins de equipamento e traçados (cerca/barreira) — todos geram ficha; traçados pela mesma fonte das fichas
  const semFotoIt = it=>!fichaCompleta(it);
  const semFoto = state.plantas.reduce((s,pl)=>s+pl.pins.filter(p=>ehEquipamento(p) && semFotoIt(p)).length, 0)
    + tracadosGlobais().map(t=>t.cerca).filter(semFotoIt).length;
  if(semFoto>0) pend.push({campo:'fichas', msg:`${semFoto} equipamento(s)/trecho(s) sem foto do local e/ou da visualização (aba 04)`});
  const temPremissa = state.premissas.some(p=>(p.titulo||'').trim() || (p.desc||'').trim());
  if(!temPremissa) pend.push({campo:'premissas', msg:'Nenhuma premissa cadastrada (aba 05)'});
  return pend;
}
