import { state } from './state.js';
import { renderNav, renderContent, switchTab, goPrevTab, goNextTab, toggleHiddenMenu } from './nav.js';
import { exportarProjeto, importarProjetoFile } from './persistence.js';
import { addGroup, removeGroup, addItem, removeItem, importFromPlanta, setDescGerada, removeSecaoGerada } from './tabs/estrutura.js';
import { escalaConfirmar, escalaCancelar, escalaRemover, escalaRefazer } from './tabs/escalaTool.js';
import { muroDesfazer, muroConcluir, muroCancelar, removeMuro } from './tabs/muros.js';
import { toggleMenuInserir, handlePlantaUpload, zoomPlanta, resetZoom, liveUpdateCone, liveUpdateAlcance, liveUpdateAlcanceM, liveUpdateAltura, syncAlturaCampo, liveUpdateAbertura, removePin, selectTipo, cercaDesfazer, cercaConcluir, cercaCancelar, removeCerca, selectPlanta, addPlanta, removePlanta } from './tabs/planta.js';
import { selectAerea, addAerea, removeAerea, toggleMenuEquip, selectRef, criarRefNoClique, removeRef, trocarImagemAerea, cancelarTrocaImagem, buscarLocal, irParaResultado, capturarMapa } from './tabs/aerea.js';
import { selectAreaCat, setAreaCat, removeArea } from './tabs/areas.js';
import { setEtiquetaTexto, removeEtiqueta } from './tabs/etiquetas.js';
import { setObjetivo } from './tabs/objetivo.js';
import { handleEquipPhoto, handleFotoFicha, removerFotoFicha, setCropFrac, setCropFracTracado, setObsFicha } from './tabs/equipamentos.js';
import { addPremissa, removePremissa, addPremissasPadrao } from './tabs/premissas.js';
import { gerarPDF, solicitarGerarPDF } from './pdf.js';

Object.assign(window, {
  renderContent, switchTab, goPrevTab, goNextTab, toggleHiddenMenu,
  exportarProjeto, importarProjetoFile,
  addGroup, removeGroup, addItem, removeItem, importFromPlanta, setDescGerada, removeSecaoGerada,
  muroDesfazer, muroConcluir, muroCancelar, removeMuro,
  escalaConfirmar, escalaCancelar, escalaRemover, escalaRefazer,
  toggleMenuInserir, handlePlantaUpload, zoomPlanta, resetZoom, liveUpdateCone, liveUpdateAlcance, liveUpdateAlcanceM, liveUpdateAltura, syncAlturaCampo, liveUpdateAbertura, removePin,
  selectTipo, cercaDesfazer, cercaConcluir, cercaCancelar, removeCerca,
  selectPlanta, addPlanta, removePlanta,
  selectAerea, addAerea, removeAerea, toggleMenuEquip, selectRef, criarRefNoClique, removeRef, trocarImagemAerea, cancelarTrocaImagem, buscarLocal, irParaResultado, capturarMapa,
  selectAreaCat, setAreaCat, removeArea,
  setEtiquetaTexto, removeEtiqueta,
  setObjetivo,
  handleEquipPhoto, handleFotoFicha, removerFotoFicha, setCropFrac, setCropFracTracado, setObsFicha,
  addPremissa, removePremissa, addPremissasPadrao,
  gerarPDF, solicitarGerarPDF,
});
Object.defineProperty(window, 'state', { get: () => state, configurable: true });

renderNav();
renderContent();
