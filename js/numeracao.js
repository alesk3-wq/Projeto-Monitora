import { state } from './state.js';
import { EQUIP_TYPES } from './constants.js';
import { pinOriginal } from './aerea.js';
import { tipoDoTracado } from './utils.js';

// Numeração por tipo de equipamento (tipoId), contínua entre plantas:
// percorre state.plantas na ordem e, dentro de cada planta, a ordem dos pins.
// Fonte única do número exibido (editor, Mapeamento, fichas, Estrutura).

export function numeroDoPin(plantaIdx, pinIdx){
  const alvo = state.plantas[plantaIdx]?.pins[pinIdx];
  if(!alvo) return 0;
  let n = 0;
  for(let i=0; i<=plantaIdx; i++){
    const pins = state.plantas[i].pins;
    const fim = i===plantaIdx ? pinIdx : pins.length;
    for(let j=0; j<fim; j++) if(pins[j].tipoId===alvo.tipoId) n++;
  }
  return n+1;
}

// Número do pin pi de uma planta OU vista aérea: referência (pin.ref) usa o número do
// original na planta (0 se órfã); pin comum usa o índice da planta em state.plantas.
export function numeroDoPinEm(pl, pi){
  const pin = pl?.pins?.[pi];
  if(!pin) return 0;
  if(pin.ref){
    const o = pinOriginal(pin.ref);
    return o ? numeroDoPin(o.plantaIdx, o.pinIdx) : 0;
  }
  return numeroDoPin(state.plantas.indexOf(pl), pi);
}

// Só tipos com ao menos um pin, na ordem de EQUIP_TYPES; pontos em ordem de número.
// Itens de cenário (portão, poste…) ficam de fora, salvo incluirCenario (legendas).
export function pontosPorTipo(incluirCenario=false){
  const out = [];
  EQUIP_TYPES.forEach(tipo=>{
    if(tipo.cenario && !incluirCenario) return;
    const pontos = [];
    state.plantas.forEach((pl,plantaIdx)=>pl.pins.forEach((pin,pinIdx)=>{
      if(pin.tipoId===tipo.id) pontos.push({pin, plantaIdx, pinIdx, numero: pontos.length+1});
    }));
    if(pontos.length) out.push({tipo, pontos});
  });
  return out;
}

// Traçados de um tipo (cerca, barreira…), numeração própria do tipo, contínua entre plantas.
export function trechosCerca(tipoId='cerca'){
  const out = [];
  state.plantas.forEach((pl,plantaIdx)=>(pl.cercas||[]).forEach((cerca,cercaIdx)=>{
    if(tipoDoTracado(cerca)===tipoId) out.push({cerca, plantaIdx, cercaIdx, numero: out.length+1});
  }));
  return out;
}
