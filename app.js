const { useState } = React;

// ============================================
// ÍCONES SVG
// ============================================

const IconSearch = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const IconMapPin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const IconPackage = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
);

const IconNavigation = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const IconInfo = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const IconArrowRight = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const IconGrid = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const IconDatabase = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
  </svg>
);

const IconEye = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

// ============================================
// BASE DE DADOS DO ESTOQUE (gerada dinamicamente)
// ============================================

const generateFullInventory = () => {
  const inventory = [];
  const sectors = [
    { id: 'IMP', name: 'Impressora' },
    { id: 'PC',  name: 'Computador' }
  ];
  const brandsByFloor = {
    1: { name: 'Epson',   color: 'Preta'    },
    2: { name: 'HP',      color: 'Vermelha' },
    3: { name: 'LG',      color: 'Verde'    },
    4: { name: 'Samsung', color: 'Branca'   }
  };

  for (const sector of sectors) {
    for (let r = 1; r <= 3; r++) {
      for (let b = 1; b <= 3; b++) {
        for (const p of ['A', 'B']) {
          for (let f = 1; f <= 4; f++) {
            for (let a = 1; a <= 6; a++) {
              const apto = a.toString().padStart(2, '0');
              const code = `${sector.id}-R${r}-B${b}-${p}-${f}-${apto}`;
              inventory.push({
                code: code,
                name: `${sector.name} ${brandsByFloor[f].name}`,
                color: brandsByFloor[f].color
              });
            }
          }
        }
      }
    }
  }
  return inventory;
};

const defaultInventory = generateFullInventory();

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

function App() {
  const [activeTab, setActiveTab]           = useState('search');
  const [searchTerm, setSearchTerm]         = useState('');
  const [selectedItem, setSelectedItem]     = useState(null);
  const [searchError, setSearchError]       = useState('');

  const [customSector,     setCustomSector]     = useState('IMP');
  const [customRua,        setCustomRua]        = useState('1');
  const [customBloco,      setCustomBloco]      = useState('1');
  const [customPrateleira, setCustomPrateleira] = useState('A');
  const [customAndar,      setCustomAndar]      = useState('1');
  const [customApto,       setCustomApto]       = useState('01');

  // Estado para o Filtro de Pesquisa Rápida
  const [quickCategory, setQuickCategory] = useState('IMP');

  const floorColors = {
    1: { name: 'Preta (1º Andar - Epson)',     hex: 'bg-neutral-900 border-neutral-950 text-white'  },
    2: { name: 'Vermelha (2º Andar - HP)',      hex: 'bg-red-600 border-red-700 text-white'          },
    3: { name: 'Verde (3º Andar - LG)',         hex: 'bg-emerald-600 border-emerald-700 text-white'  },
    4: { name: 'Branca (4º Andar - Samsung)',   hex: 'bg-white border-neutral-300 text-neutral-800'  }
  };

  // ------------------------------------------
  // Handlers
  // ------------------------------------------

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    const term = searchTerm.toUpperCase().trim();
    const found = defaultInventory.find(
      (item) => item.code.toUpperCase().includes(term) || item.name.toUpperCase().includes(term)
    );

    if (found) {
      setSelectedItem(found);
      setSearchError('');
      const parsed = parseAddress(found.code);
      if (parsed) {
        setCustomSector(parsed.sectorType);
        setCustomRua(parsed.rua.toString());
        setCustomBloco(parsed.bloco.toString());
        setCustomPrateleira(parsed.prateleira);
        setCustomAndar(parsed.andar.toString());
        setCustomApto(parsed.apto);
      }
    } else {
      const parts = term.split('-');
      if (parts.length === 6 && (parts[0] === 'IMP' || parts[0] === 'PC')) {
        const tempItem = {
          code: term,
          name: parts[0] === 'IMP' ? 'Item Customizado (Impressora)' : 'Item Customizado (Computador)',
          color: floorColors[parseInt(parts[4])]?.name || 'Não definida'
        };
        setSelectedItem(tempItem);
        setSearchError('');
        setCustomSector(parts[0]);
        setCustomRua(parseInt(parts[1].replace('R', '')).toString());
        setCustomBloco(parseInt(parts[2].replace('B', '')).toString());
        setCustomPrateleira(parts[3]);
        setCustomAndar(parts[4]);
        setCustomApto(parts[5]);
      } else {
        setSelectedItem(null);
        setSearchError('Produto ou endereço não encontrado. Digite uma marca ou código (Ex: IMP-R2-B1-B-3-03).');
      }
    }
  };

  const handleQuickTest = (brand) => {
    const found = defaultInventory.find(
      (item) => item.code.startsWith(quickCategory) && item.name.toUpperCase().includes(brand.toUpperCase())
    );

    if (found) {
      setSearchTerm(found.code);
      setSelectedItem(found);
      setSearchError('');
      const parsed = parseAddress(found.code);
      if (parsed) {
        setCustomSector(parsed.sectorType);
        setCustomRua(parsed.rua.toString());
        setCustomBloco(parsed.bloco.toString());
        setCustomPrateleira(parsed.prateleira);
        setCustomAndar(parsed.andar.toString());
        setCustomApto(parsed.apto);
      }
    } else {
      const categoryName = quickCategory === 'IMP' ? 'Impressora' : 'Computador';
      setSearchError(`Não há estoque de ${categoryName} da marca ${brand} neste momento.`);
      setSelectedItem(null);
      setSearchTerm('');
    }
  };

  // ------------------------------------------
  // Utilitários
  // ------------------------------------------

  const parseAddress = (code) => {
    const parts = code.split('-');
    if (parts.length !== 6) return null;
    return {
      sectorType: parts[0],
      sectorName: parts[0] === 'IMP' ? 'Setor Esquerdo (Impressoras)' : 'Setor Direito (Computadores)',
      rua:        parseInt(parts[1].replace('R', '')),
      bloco:      parseInt(parts[2].replace('B', '')),
      prateleira: parts[3],
      andar:      parseInt(parts[4]),
      apto:       parts[5]
    };
  };

  const getBuiltAddress = () =>
    `${customSector}-R${customRua}-B${customBloco}-${customPrateleira}-${customAndar}-${customApto}`;

  const currentBuiltAddress    = getBuiltAddress();
  const productAtCurrentAddress = defaultInventory.find(item => item.code === currentBuiltAddress);

  // ------------------------------------------
  // Renderização dos blocos do mapa (GPS visual)
  // ------------------------------------------

  const renderMapBlock = (type, ruaNum) => {
    const blocks          = [1, 2, 3];
    const isTargetRua     = parseInt(customRua) === ruaNum;
    const isTargetSector  = customSector === type;
    const targetBlocoNum  = parseInt(customBloco);

    const showFullPassThrough = isTargetRua && customSector === 'PC' && type === 'IMP';
    const showTargetPath      = isTargetRua && isTargetSector;

    let corridorClass   = "h-6 w-full flex items-center justify-center bg-slate-50 text-[8px] text-slate-400 tracking-wider border-y border-slate-100 font-medium transition-all duration-300";
    let corridorContent = "CORREDOR";

    if (showFullPassThrough) {
      corridorClass = "h-6 w-full flex items-center bg-yellow-100 border-y border-yellow-300 relative overflow-hidden shadow-inner";
      corridorContent = (
        <div className="w-full flex items-center justify-between px-2 absolute inset-0 opacity-60">
          <div className="flex flex-1 h-full items-center text-yellow-600 font-black tracking-widest text-[10px] animate-pulse">
            <span className="flex-1 text-center">»»»»</span>
            <span className="flex-1 text-center">»»»»</span>
            <span className="flex-1 text-center">»»»»</span>
          </div>
        </div>
      );
    } else if (showTargetPath) {
      corridorClass = "h-6 w-full flex items-center bg-yellow-100 border-y border-yellow-300 relative overflow-hidden shadow-inner";
      const pathBlocks = [];
      for (let i = 1; i <= 3; i++) {
        if (i < targetBlocoNum) {
          pathBlocks.push(
            <span key={i} className="flex-1 text-center text-yellow-600 font-black tracking-widest text-[10px] animate-pulse">»»»</span>
          );
        } else if (i === targetBlocoNum) {
          pathBlocks.push(
            <span key={i} className="flex-1 flex justify-center text-red-500 text-[14px] animate-bounce drop-shadow-md z-10">📍</span>
          );
        } else {
          pathBlocks.push(<span key={i} className="flex-1"></span>);
        }
      }
      corridorContent = (
        <div className="w-full flex items-center justify-between px-2 absolute inset-0">
          <span className="text-[14px] z-10 drop-shadow">🚶</span>
          <div className="flex flex-1 ml-1 h-full items-center">
            {pathBlocks}
          </div>
        </div>
      );
    }

    const blockBorderClass = showTargetPath
      ? 'border-yellow-400 shadow-md ring-1 ring-yellow-400 transform scale-[1.01]'
      : 'border-slate-200';
    const headerClass = showTargetPath
      ? 'bg-yellow-300 text-yellow-900 border-yellow-400'
      : 'bg-slate-100 text-slate-600 border-slate-200';

    return (
      <div className={`flex flex-col bg-white border ${blockBorderClass} rounded overflow-hidden shadow-sm mb-3 transition-all duration-300`} key={`${type}-R${ruaNum}`}>
        <div className={`text-center text-[10px] font-bold py-0.5 border-b transition-colors ${headerClass}`}>RUA {ruaNum}</div>
        <div className="flex justify-between p-1 bg-slate-50/50">
          {blocks.map(b => {
            const isTarget = isTargetSector && isTargetRua && customPrateleira === 'A' && targetBlocoNum === b;
            return (
              <div key={`A-${b}`}
                onClick={() => { setCustomSector(type); setCustomRua(ruaNum.toString()); setCustomBloco(b.toString()); setCustomPrateleira('A'); }}
                className={`w-1/3 h-7 border border-dashed rounded cursor-pointer transition-all flex items-center justify-center text-[9px] ${isTarget ? 'bg-yellow-300 border-yellow-500 font-bold text-yellow-900 shadow-sm' : 'border-slate-300 text-slate-400 hover:bg-slate-100'}`}>
                {isTarget ? '🎯 B' + b : 'B' + b}
              </div>
            );
          })}
        </div>
        <div className={corridorClass}>
          {corridorContent}
        </div>
        <div className="flex justify-between p-1 bg-slate-50/50">
          {blocks.map(b => {
            const isTarget = isTargetSector && isTargetRua && customPrateleira === 'B' && targetBlocoNum === b;
            return (
              <div key={`B-${b}`}
                onClick={() => { setCustomSector(type); setCustomRua(ruaNum.toString()); setCustomBloco(b.toString()); setCustomPrateleira('B'); }}
                className={`w-1/3 h-7 border border-dashed rounded cursor-pointer transition-all flex items-center justify-center text-[9px] ${isTarget ? 'bg-yellow-300 border-yellow-500 font-bold text-yellow-900 shadow-sm' : 'border-slate-300 text-slate-400 hover:bg-slate-100'}`}>
                {isTarget ? '🎯 B' + b : 'B' + b}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <div className="min-h-screen font-sans text-slate-800 p-3 md:p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

        {/* Cabeçalho */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
              <IconPackage size={28} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight">LOGTECH WMS</h1>
              <p className="text-xs text-slate-400 mt-0.5">Sistematização de Endereçamento Inteligente</p>
            </div>
          </div>

          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs font-semibold">
            <button onClick={() => setActiveTab('search')} className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${activeTab === 'search' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}>
              <IconSearch size={14} /> Buscar no Estoque
            </button>
            <button onClick={() => setActiveTab('builder')} className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${activeTab === 'builder' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}>
              <IconGrid size={14} /> Simular Posição
            </button>
          </div>
        </div>

        {/* Barra de Pesquisa */}
        {activeTab === 'search' && (
          <div className="p-4 md:p-6 bg-slate-50 border-b border-slate-200">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute left-3 top-3.5 text-slate-400"><IconSearch size={18} /></div>
                <input
                  type="text"
                  placeholder="Pesquise por código exato (Ex: IMP-R2-B2-A-2-04)..."
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2">
                Localizar Item
              </button>
            </form>
            {searchError && (
              <div className="text-red-500 mt-3 text-xs flex items-center gap-1.5">
                <IconInfo size={14}/> {searchError}
              </div>
            )}

            {/* Área de Pesquisa Rápida */}
            <div className="mt-5 pt-4 border-t border-slate-200">
              <span className="text-slate-400 text-[11px] font-bold uppercase mb-3 block">Filtro de Pesquisa Rápida:</span>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex bg-slate-200 p-1 rounded-md">
                  <button type="button" onClick={() => setQuickCategory('IMP')}
                    className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1 transition-all ${quickCategory === 'IMP' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    🖨️ Impressoras
                  </button>
                  <button type="button" onClick={() => setQuickCategory('PC')}
                    className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1 transition-all ${quickCategory === 'PC' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                    💻 Computadores
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 border-l border-slate-300 pl-4">
                  {['Epson', 'HP', 'Samsung', 'LG'].map((brand) => (
                    <button key={brand} onClick={() => handleQuickTest(brand)}
                      className="bg-white hover:bg-slate-100 border border-slate-300 hover:border-slate-400 px-3 py-1.5 rounded-md text-xs text-slate-700 font-bold transition-all shadow-sm">
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Construtor Dinâmico */}
        {activeTab === 'builder' && (
          <div className="p-4 md:p-6 bg-slate-50 border-b border-slate-200">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <IconDatabase size={14}/> Controlo de Endereçamento Dinâmico
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Setor</label>
                <select value={customSector} onChange={(e) => setCustomSector(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500 font-bold">
                  <option value="IMP">Impressora (IMP)</option>
                  <option value="PC">Computador (PC)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Rua</label>
                <select value={customRua} onChange={(e) => setCustomRua(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500">
                  <option value="1">Rua 1</option><option value="2">Rua 2</option><option value="3">Rua 3</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Bloco</label>
                <select value={customBloco} onChange={(e) => setCustomBloco(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500">
                  <option value="1">Bloco 1</option><option value="2">Bloco 2</option><option value="3">Bloco 3</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Prateleira</label>
                <select value={customPrateleira} onChange={(e) => setCustomPrateleira(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500">
                  <option value="A">Prat. A (Cima)</option><option value="B">Prat. B (Baixo)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Andar (Nível)</label>
                <select value={customAndar} onChange={(e) => setCustomAndar(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500">
                  <option value="1">1º (Preta)</option><option value="2">2º (Vermelha)</option>
                  <option value="3">3º (Verde)</option><option value="4">4º (Branca)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Apto (Slot)</label>
                <select value={customApto} onChange={(e) => setCustomApto(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-blue-500">
                  <option value="01">Apto 01</option><option value="02">Apto 02</option>
                  <option value="03">Apto 03</option><option value="04">Apto 04</option>
                  <option value="05">Apto 05</option><option value="06">Apto 06</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Corpo Central */}
        <div className="grid grid-cols-1 lg:grid-cols-12">

          {/* Instruções Laterais */}
          <div className="lg:col-span-4 p-5 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/50 flex flex-col justify-between">
            <div>
              <div className="bg-slate-900 text-white rounded-xl p-4 mb-5 border border-slate-800 shadow-inner">
                <div className="text-[10px] uppercase font-black tracking-widest text-blue-400">Endereço Atual</div>
                <div className="text-xl font-mono font-bold tracking-tight mt-1">{currentBuiltAddress}</div>

                <div className="mt-3 p-3 bg-slate-800 rounded border border-slate-700">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Produto Armazenado:</span>
                  {productAtCurrentAddress ? (
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📦</span>
                      <div>
                        <div className="text-sm font-bold text-white">{productAtCurrentAddress.name}</div>
                        <div className="text-[10px] text-slate-400">Etiqueta: {productAtCurrentAddress.color}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-slate-500">
                      <span className="text-lg opacity-50">⭕</span>
                      <span className="text-xs font-semibold italic">Slot Vazio (Sem produto)</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                  <span>Categoria:</span>
                  <span className={`font-bold px-2 py-0.5 rounded ${customSector === 'IMP' ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    {customSector === 'IMP' ? 'IMPRESSORA' : 'COMPUTADOR'}
                  </span>
                </div>
              </div>

              <h3 className="font-bold flex items-center gap-1.5 text-slate-700 text-sm mb-3">
                <IconNavigation size={16} className="text-blue-500" />
                Guia de Rota
              </h3>

              <div className="space-y-3">
                <div className="flex gap-3 text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">1</span>
                  <div><span className="font-bold text-slate-800">Direção:</span> Da entrada, ande pelo corredor central até a <span className="font-bold">Rua {customRua}</span>.</div>
                </div>
                <div className="flex gap-3 text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">2</span>
                  <div><span className="font-bold text-slate-800">Mapeamento:</span> Vire à direita e procure a <span className="font-bold">Prateleira {customPrateleira}</span> no <span className="font-bold">Bloco {customBloco}</span>.</div>
                </div>
                <div className="flex gap-3 text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">3</span>
                  <div>
                    <span className="font-bold text-slate-800">Altura:</span> Suba ao <span className="font-bold">{customAndar}º andar</span>.<br/>
                    <span className="text-[11px] text-slate-500">Cor indicativa: <strong className="text-slate-700">{floorColors[customAndar]?.name}</strong></span>
                  </div>
                </div>
                <div className="flex gap-3 text-xs text-slate-600 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px]">4</span>
                  <div><span className="font-bold text-slate-800">Ação final:</span> Remova a caixa no <span className="font-bold">Apartamento {customApto}</span>.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mapas Interativos */}
          <div className="lg:col-span-8 p-5 bg-slate-100 flex flex-col gap-6">

            {/* Planta 2D de Navegação */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <IconEye size={14} className="text-blue-500"/>
                  Rota de Coleta GPS (Vista Superior)
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold italic hidden sm:block">Siga o trajeto demarcado em amarelo</span>
              </div>

              {/* Etiqueta de Entrada */}
              <div className="w-full flex mb-1 relative">
                <div className="absolute -top-3 left-0 bg-slate-900 text-white px-3 py-1 rounded-full font-bold text-[9px] uppercase shadow-md border border-slate-700 flex items-center gap-1 z-10 whitespace-nowrap animate-pulse transform -translate-y-1/2">
                  <span className="text-red-400 text-xs">📍</span> Você está aqui (Entrada)
                </div>
              </div>

              {/* Armazém com Corredor Central e Blocos */}
              <div className="flex bg-slate-50 border border-slate-200 p-2 rounded-xl shadow-inner relative">

                {/* Corredor Vertical de Navegação */}
                <div className="w-8 bg-slate-200 border-r-2 border-dashed border-slate-300 rounded-l mr-2 flex justify-center relative overflow-hidden">
                  <div className="text-[9px] text-slate-400 font-black uppercase rotate-90 whitespace-nowrap absolute top-16 tracking-widest origin-left translate-x-1.5 opacity-50">
                    Corredor Acesso
                  </div>
                  <div className="absolute top-0 w-1.5 bg-yellow-400 left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out shadow-sm rounded-b"
                    style={{ height: `${customRua === '1' ? 18 : customRua === '2' ? 52 : 85}%` }}>
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[14px]">🚶</span>
                  </div>
                </div>

                {/* Setores de Carga */}
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2 relative">
                    <div className="text-center font-black text-[10px] text-blue-800 uppercase bg-blue-50 py-1 rounded border border-blue-100">Impressoras (IMP)</div>
                    {renderMapBlock('IMP', 1)}{renderMapBlock('IMP', 2)}{renderMapBlock('IMP', 3)}
                  </div>
                  <div className="flex flex-col gap-2 relative">
                    <div className="text-center font-black text-[10px] text-green-800 uppercase bg-green-50 py-1 rounded border border-green-100">Computadores (PC)</div>
                    {renderMapBlock('PC', 1)}{renderMapBlock('PC', 2)}{renderMapBlock('PC', 3)}
                  </div>
                </div>

              </div>
            </div>

            {/* Vista Frontal da Prateleira */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
              <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-4 flex items-center gap-1.5">
                <IconGrid size={14} className="text-blue-500"/> Vista Frontal da Prateleira Alvo
              </h4>
              <div className="flex flex-col bg-slate-900 p-4 rounded-xl shadow-inner border border-slate-800">
                <div className="mb-4 text-center text-xs font-mono text-emerald-400 bg-black/50 py-1.5 rounded-lg border border-emerald-900/50">
                  RUA {customRua} &raquo; BLOCO {customBloco} &raquo; PRATELEIRA {customPrateleira}
                </div>
                <div className="flex flex-col gap-3">
                  {[4, 3, 2, 1].map((andarNum) => {
                    const isTargetAndar = parseInt(customAndar) === andarNum;
                    const cInfo = floorColors[andarNum];
                    return (
                      <div key={andarNum} className={`flex items-center gap-3 p-1.5 rounded-lg transition-all ${isTargetAndar ? 'bg-slate-800 border border-slate-700 shadow-md' : 'bg-transparent border border-transparent'}`}>
                        <div className="w-16 flex-shrink-0 text-[10px] font-bold text-slate-400">{andarNum}º Andar</div>
                        <div className="flex-1 grid grid-cols-6 gap-2">
                          {['01', '02', '03', '04', '05', '06'].map((apNum) => {
                            const isTargetApto = isTargetAndar && customApto === apNum;
                            const aptoAddress  = `${customSector}-R${customRua}-B${customBloco}-${customPrateleira}-${andarNum}-${apNum}`;
                            const hasProduct   = defaultInventory.some(item => item.code === aptoAddress);

                            return (
                              <div key={apNum}
                                onClick={() => { setCustomAndar(andarNum.toString()); setCustomApto(apNum); }}
                                className={`h-11 rounded border cursor-pointer flex flex-col justify-between p-1 transition-all ${isTargetApto ? `${cInfo.hex} ring-2 ring-yellow-400 ring-offset-2 ring-offset-slate-950 scale-105 font-bold shadow-lg` : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                                <div className="text-[8px] uppercase tracking-tighter opacity-70">AP {apNum}</div>
                                <div className="text-center">
                                  {hasProduct ? (
                                    <span className={`text-[10px] block ${isTargetApto ? 'animate-bounce' : ''}`}>📦</span>
                                  ) : (
                                    <span className="text-[8px] opacity-20">Vazio</span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="h-2.5 w-full bg-yellow-500 rounded-b mt-4 border border-yellow-600"></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// INICIALIZAÇÃO DO REACT
// ============================================

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);