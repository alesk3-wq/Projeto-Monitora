export const BRAND = {
  nome: 'Bracell',
  departamento: 'Segurança Patrimonial',
  logo: 'assets/logo-bracell.png',
  cor: '#0A2E5C',
  corSecundaria: '#0066B3',
  corAcento: '#7CC242',
  slogan: 'Servir e Proteger',
};

export const EQUIP_TYPES = [
  {id:'bullet', label:'Câmera Bullet', color:'#F2994A', cameraLike:true, ajustaAlcance:true},
  {id:'dome', label:'Câmera Dome', color:'#2D9CDB', cameraLike:true, ajustaAlcance:true},
  {id:'ptz', label:'Câmera PTZ / Speed Dome', color:'#9B51E0', cameraLike:true, foco360:true},
  {id:'lpr', label:'Câmera LPR (Leitura de Placas)', color:'#27AE60', cameraLike:true},
  {id:'acesso_veic', label:'Controle de Acesso Veicular', color:'#EB5757', cameraLike:false},
  {id:'acesso_ped', label:'Controle de Acesso / Catraca', color:'#56CCF2', cameraLike:false},
  {id:'fechadura', label:'Fechadura Eletrônica', color:'#BB6BD9', cameraLike:false},
  {id:'biometria', label:'Leitor Biométrico / Facial', color:'#219653', cameraLike:false},
  // Traçados de perímetro (tracado:true): desenhados ponto a ponto, gravados em planta.cercas[] com tipoId
  {id:'cerca', label:'Cerca / Concertina', color:'#EB5757', cameraLike:false, tracado:true, prefixo:'C'},
  {id:'barreira', label:'Sensor / Barreira Perimetral', color:'#D6336C', cameraLike:false, tracado:true, prefixo:'B'},
  // Itens de cenário (cenario:true): aparecem na planta, no Mapeamento e na legenda, mas não são
  // equipamentos — sem número, ficha, Estrutura gerada nem validação de fotos
  {id:'portao', label:'Portão', color:'#8D6E63', cameraLike:false, cenario:true},
  {id:'porta', label:'Porta', color:'#A1887F', cameraLike:false, cenario:true},
  {id:'janela', label:'Janela', color:'#4FA3C7', cameraLike:false, cenario:true},
  {id:'poste', label:'Poste', color:'#546E7A', cameraLike:false, cenario:true},
  // Muro / parede: traçado (como a cerca), aberto ou fechado; bloqueia a visão das câmeras (js/visao.js)
  {id:'muro', label:'Muro / Parede', color:'#5E4B8B', cameraLike:false, cenario:true},
  {id:'central_alarme', label:'Central de Alarme', color:'#F2994A', cameraLike:false, soFotoLocal:true},
  {id:'sensor_porta', label:'Sensor de Abertura de Porta', color:'#E60000', cameraLike:false},
  {id:'outro', label:'Outro', color:'#828282', cameraLike:false},
];

// Ids dos tipos traçados (cerca, barreira…), na ordem de EQUIP_TYPES
export const TIPOS_TRACADO = EQUIP_TYPES.filter(t=>t.tracado).map(t=>t.id);

export const AREA_CATS = [
  {id:'area1', label:'Área 1', desc:'Área da Oficina', color:'#2D9CDB'},
  {id:'area2', label:'Área 2', desc:'Área de livre circulação', color:'#27AE60'},
  {id:'area3', label:'Área 3', desc:'Materiais de altíssimo valor, mas de difícil transporte e comercialização', color:'#9B51E0'},
  {id:'area4', label:'Área 4', desc:'Materiais de fácil transporte, alto giro, mas baixo valor', color:'#F2C94C'},
  {id:'area5', label:'Área 5', desc:'Materiais de alto valor, alto giro, mas de difícil transporte', color:'#F2994A'},
  {id:'area6', label:'Área 6', desc:'Área crítica (prateleiras/porta-pallets com peças de alto giro, alto valor, fácil transporte e fácil comércio)', color:'#C0392B'},
  {id:'outro', label:'Outro', desc:'', color:'#828282'},
];

export const ICONS = {
  bullet: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="11" height="7" rx="1"/><path d="M14 11l6-3v8l-6-3z"/><line x1="6" y1="9" x2="6" y2="6"/></svg>',
  dome: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14a9 9 0 0 1 18 0"/><line x1="3" y1="14" x2="21" y2="14"/><circle cx="12" cy="11" r="2.4"/></svg>',
  ptz: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  lpr: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="11" height="7" rx="1"/><path d="M14 11l6-3v8l-6-3z"/><rect x="4.5" y="11.5" width="7" height="2.6" rx="0.5" fill="white" stroke="none"/></svg>',
  acesso_veic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="20" x2="21" y2="20"/><rect x="4" y="10" width="3" height="10"/><line x1="7" y1="12" x2="20" y2="6"/><circle cx="20" cy="6" r="1.3" fill="white" stroke="none"/></svg>',
  acesso_ped: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/></svg>',
  fechadura: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  biometria: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a7 7 0 0 0-7 7c0 4 2 6 2 9"/><path d="M12 3a7 7 0 0 1 7 7c0 3-1 4-1 6"/><path d="M9 19c-1-2-2-4-2-7a5 5 0 0 1 10 0c0 1 0 2-.3 3"/><path d="M12 9a3 3 0 0 0-3 3c0 3 1 4 1 6"/></svg>',
  cerca: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="4" x2="4" y2="20"/><line x1="10" y1="4" x2="10" y2="20"/><line x1="16" y1="4" x2="16" y2="20"/><line x1="2" y1="8" x2="20" y2="8"/><line x1="2" y1="14" x2="20" y2="14"/></svg>',
  barreira: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="4" height="16" rx="0.8"/><rect x="17.5" y="4" width="4" height="16" rx="0.8"/><line x1="6.5" y1="8" x2="17.5" y2="8" stroke-dasharray="2 2"/><line x1="6.5" y1="12" x2="17.5" y2="12" stroke-dasharray="2 2"/><line x1="6.5" y1="16" x2="17.5" y2="16" stroke-dasharray="2 2"/></svg>',
  central_alarme: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2"/><rect x="7" y="5.5" width="10" height="4" rx="0.5"/><circle cx="8.5" cy="13" r="0.7" fill="white" stroke="none"/><circle cx="12" cy="13" r="0.7" fill="white" stroke="none"/><circle cx="15.5" cy="13" r="0.7" fill="white" stroke="none"/><circle cx="8.5" cy="16.5" r="0.7" fill="white" stroke="none"/><circle cx="12" cy="16.5" r="0.7" fill="white" stroke="none"/><circle cx="15.5" cy="16.5" r="0.7" fill="white" stroke="none"/></svg>',
  sensor_porta: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="10" height="18" rx="1"/><circle cx="11.5" cy="12" r="0.8" fill="white" stroke="none"/><rect x="16" y="5" width="2.5" height="5" rx="0.5"/><rect x="20" y="5" width="2" height="5" rx="0.5"/></svg>',
  portao: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="4" x2="3" y2="20"/><line x1="21" y1="4" x2="21" y2="20"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="17" x2="21" y2="17"/><path d="M8 8v9M12.5 8v9M17 8v9"/></svg>',
  porta: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><line x1="3" y1="21" x2="21" y2="21"/><circle cx="14.5" cy="12" r="0.9" fill="white" stroke="none"/></svg>',
  janela: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="1"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/></svg>',
  poste: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" y1="3" x2="10" y2="21"/><line x1="6" y1="21" x2="14" y2="21"/><path d="M10 5h7v3"/><line x1="15" y1="8" x2="19" y2="8"/></svg>',
  muro: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="1"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="9" y1="6" x2="9" y2="12"/><line x1="15" y1="12" x2="15" y2="18"/></svg>',
  outro: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7"/><circle cx="12" cy="17" r="0.6" fill="white" stroke="none"/></svg>',
};

export const TABS = [
  {id:'projeto', label:'Dados do Projeto', num:'•'},
  {id:'objetivo', label:'Problema & Solução', num:'01'},
  {id:'planta', label:'Planta / Mapeamento', num:'02'},
  {id:'estrutura', label:'Estrutura', num:'03'},
  {id:'equipamentos', label:'Fichas de Equipamentos', num:'04'},
  {id:'premissas', label:'Premissas', num:'05'},
  {id:'gerar', label:'Gerar Proposta', num:'✓'},
];

export const PW = 1414, PH = 1000;

// Texto inicial da caixa "Considerações finais" (aba Premissas) — sai no PDF em itálico e entre aspas
export const CONSIDERACOES_PADRAO = 'Todo o ecossistema será integrado à Central de Monitoramento CCOS | Bracell, assegurando que os analíticos de vídeo gerem alertas proativos e dados estratégicos para a gestão da segurança patrimonial e operacional da unidade.';

// Menu "Inserir" da aba Planta: categorias e os tipos de cada uma (ordem do painel).
// "Estruturas" começa só com o poste e vai sendo alimentada aos poucos.
export const CATEGORIAS_INSERIR = [
  {label:'Câmeras', tipos:['bullet','dome','ptz','lpr']},
  {label:'Controle de acesso', tipos:['acesso_veic','acesso_ped','fechadura','biometria']},
  {label:'Sistema de alarme', tipos:['central_alarme','sensor_porta']},
  {label:'Perímetro', tipos:['cerca','barreira']},
  {label:'Aberturas', tipos:['portao','porta','janela']},
  {label:'Estruturas', tipos:['muro','poste']},
  {label:'Outros', tipos:['outro']},
];
