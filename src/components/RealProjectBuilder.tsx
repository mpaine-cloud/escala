import React, { useState } from 'react';
import { Settings, Users, FileSignature, AlertTriangle, Plus, Trash2, Download } from 'lucide-react';
import { PlanConfig } from '../types';
import { toast } from 'sonner';

interface Investor {
  id: string;
  name: string;
  rut: string;
  amount: number;
}

export default function RealProjectBuilder() {
  // State for project config
  const [empresaBase, setEmpresaBase] = useState('Empresa A');
  const [founderRut, setFounderRut] = useState('76.123.456-7');
  const [empresaSpA, setEmpresaSpA] = useState('Nueva Startup SpA');
  const [objetoSocial, setObjetoSocial] = useState('Desarrollo de software y comercialización');
  const [adminType, setAdminType] = useState<'manager' | 'board'>('manager');
  
  // AmipGO independent config
  const [amipgoFixed, setAmipgoFixed] = useState(600000);
  const [amipgoPercent, setAmipgoPercent] = useState(3.0);
  
  // State for investors and financials
  const [targetInvestment, setTargetInvestment] = useState(20000000);
  const [founderPercent, setFounderPercent] = useState(60);
  
  const [investors, setInvestors] = useState<Investor[]>([
    { id: '1', name: 'Inversor Ángel 1', rut: '12.345.678-9', amount: 10000000 },
    { id: '2', name: 'Alianzas y Cía', rut: '99.888.777-6', amount: 10000000 }
  ]);

  // Computed
  const totalRaised = investors.reduce((sum, inv) => sum + inv.amount, 0);
  const totalValuation = totalRaised > 0 && founderPercent < 100 ? totalRaised / ((100 - founderPercent) / 100) : 0;
  const founderAmount = totalValuation * (founderPercent / 100);
  
  const amipgoTotal = amipgoFixed + (totalRaised * (amipgoPercent / 100));

  const handleTargetInvestmentChange = (val: number) => {
    setTargetInvestment(val);
    if (investors.length > 0) {
      const perInvestor = Math.floor(val / investors.length);
      const remainder = val - (perInvestor * investors.length);
      setInvestors(investors.map((inv, idx) => ({ ...inv, amount: idx === 0 ? perInvestor + remainder : perInvestor })));
    }
  };

  const formatCLP = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(val);
  };

  const addInvestor = () => {
    const newInvestors = [...investors, { id: Date.now().toString(), name: 'Nuevo Inversor', rut: '11.111.111-1', amount: 10000000 }];
    setInvestors(newInvestors);
    setTargetInvestment(newInvestors.reduce((sum, inv) => sum + inv.amount, 0));
  };

  const removeInvestor = (id: string) => {
    const newInvestors = investors.filter(i => i.id !== id);
    setInvestors(newInvestors);
    setTargetInvestment(newInvestors.reduce((sum, inv) => sum + inv.amount, 0));
  };

  const updateInvestor = (id: string, field: keyof Investor, value: string | number) => {
    const newInvestors = investors.map(i => i.id === id ? { ...i, [field]: value } : i);
    setInvestors(newInvestors);
    if (field === 'amount') {
      const newTotal = newInvestors.reduce((sum, inv) => sum + inv.amount, 0);
      setTargetInvestment(newTotal);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Datos de la Sociedad */}
        <div className="flex flex-col h-full">
          <div className="bg-[#111] rounded-2xl shadow-xl border border-white/10 p-6 relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] rounded-full" />
            <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-6 flex items-center gap-3">
              <Settings size={16} className="text-blue-400" /> Datos de la Sociedad
            </h3>
            <div className="space-y-5 relative z-10">
              <div className="group">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-blue-400 transition-colors">Empresa Base / Fundador</label>
                <input 
                  type="text" 
                  value={empresaBase}
                  onChange={(e) => setEmpresaBase(e.target.value)}
                  className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none text-white transition-all"
                />
              </div>
              <div className="group">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-blue-400 transition-colors">RUT Fundador</label>
                <input 
                  type="text" 
                  value={founderRut}
                  onChange={(e) => setFounderRut(e.target.value)}
                  className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none text-white transition-all"
                />
              </div>
              <div className="group pt-2 border-t border-white/10 mt-2">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-blue-400 transition-colors">Razón Social Nueva Sociedad</label>
                <input 
                  type="text" 
                  value={empresaSpA}
                  onChange={(e) => setEmpresaSpA(e.target.value)}
                  className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none text-white transition-all"
                />
              </div>
              <div className="pt-2 border-t border-white/10 mt-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-[10px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-green-400 transition-colors">Inversión Buscada</label>
                    <input 
                      type="text" 
                      value={targetInvestment === 0 ? '' : new Intl.NumberFormat('es-CL').format(targetInvestment)}
                      onChange={(e) => handleTargetInvestmentChange(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)}
                      className="w-full text-sm p-3 bg-green-500/5 border border-green-500/20 rounded-xl focus:ring-1 focus:ring-green-500/50 focus:border-green-500/50 outline-none font-semibold text-green-300 transition-all font-mono"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-green-400 transition-colors">Empr. Base (%)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={founderPercent}
                      onChange={(e) => setFounderPercent(Number(e.target.value))}
                      className="w-full text-sm p-3 bg-green-500/5 border border-green-500/20 rounded-xl focus:ring-1 focus:ring-green-500/50 focus:border-green-500/50 outline-none font-semibold text-green-300 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-3 mt-2 border-t border-white/10">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2">Capital Total (Fundador + Inversores)</label>
                <div className="w-full text-lg p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl font-bold text-blue-300 shadow-inner flex justify-between items-center">
                  <span className="font-mono">{formatCLP(totalValuation)}</span>
                  <span className="text-[10px] text-blue-400 font-medium tracking-wider uppercase px-2.5 py-1 bg-blue-500/20 rounded-md">Calculado</span>
                </div>
              </div>
              <div className="group pt-2 border-t border-white/10 mt-2">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-blue-400 transition-colors">Objeto Social</label>
                <textarea 
                  rows={2}
                  value={objetoSocial}
                  onChange={(e) => setObjetoSocial(e.target.value)}
                  className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none text-white transition-all resize-none"
                />
              </div>
              <div className="group">
                <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-blue-400 transition-colors">Administración</label>
                <select 
                  value={adminType}
                  onChange={(e) => setAdminType(e.target.value as any)}
                  className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none text-white transition-all appearance-none"
                >
                  <option value="manager" className="bg-gray-900 text-white">Gerente General</option>
                  <option value="board" className="bg-gray-900 text-white">Directorio</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Inversores y Costos */}
        <div className="flex flex-col h-full">
          <div className="bg-[#111] rounded-2xl shadow-xl border border-white/10 p-6 relative overflow-hidden flex-1 flex flex-col">
            <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-[50px] rounded-full pointer-events-none" />
            <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-6 flex items-center gap-3 relative z-10">
              <Users size={16} className="text-purple-400" /> Inversores ({investors.length})
            </h3>
            
            <div className="space-y-4 relative z-10">
              {investors.map((inv, idx) => (
                <div key={inv.id} className="p-4 bg-white/5 border border-white/10 rounded-xl relative group transition-colors hover:bg-white/10">
                  <button onClick={() => removeInvestor(inv.id)} className="absolute top-3 right-3 text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={16} />
                  </button>
                  <div className="grid grid-cols-2 gap-3 mb-3 pr-8">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5 focus-within:text-white">Nombre</label>
                      <input type="text" value={inv.name} onChange={(e) => updateInvestor(inv.id, 'name', e.target.value)} className="w-full text-xs p-2 bg-black/40 border border-white/10 rounded-lg outline-none focus:border-purple-500/50 text-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5 focus-within:text-white">RUT</label>
                      <input type="text" value={inv.rut} onChange={(e) => updateInvestor(inv.id, 'rut', e.target.value)} className="w-full text-xs p-2 bg-black/40 border border-white/10 rounded-lg outline-none focus:border-purple-500/50 text-white transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5 focus-within:text-green-400">Aporte ($)</label>
                    <div className="flex gap-3">
                      <input type="text" value={inv.amount === 0 ? '' : new Intl.NumberFormat('es-CL').format(inv.amount)} onChange={(e) => updateInvestor(inv.id, 'amount', parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)} className="w-full text-sm font-semibold font-mono p-2 bg-black/40 border border-white/10 rounded-lg text-green-400 outline-none focus:border-green-500/50 transition-colors" />
                      <div className="w-16 shrink-0 bg-white/5 border border-white/10 text-gray-300 font-medium text-xs flex items-center justify-center rounded-lg shadow-inner">
                        {totalValuation > 0 ? ((inv.amount / totalValuation) * 100).toFixed(1) : 0}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={addInvestor} className="w-full py-3 border border-dashed border-white/20 text-gray-400 text-sm font-semibold rounded-xl hover:border-purple-500/50 hover:text-purple-400 hover:bg-purple-500/5 transition-all flex items-center justify-center gap-2">
                <Plus size={16} /> Añadir Inversor
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 relative z-10">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 font-medium tracking-wide">Total Levantado:</span>
                <span className="font-bold text-green-400 font-mono text-base">{formatCLP(totalRaised)}</span>
              </div>
            </div>
            
            <div className="mt-6 pt-5 border-t border-white/10 relative z-10">
              <h4 className="text-sm font-bold tracking-widest text-gray-300 uppercase mb-4">Costo Gestión amipGO</h4>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="group">
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5 group-focus-within:text-white">Tarifa Fija ($)</label>
                  <input type="text" value={amipgoFixed === 0 ? '' : new Intl.NumberFormat('es-CL').format(amipgoFixed)} onChange={(e) => setAmipgoFixed(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)} className="w-full text-xs p-2.5 bg-white/5 border border-white/10 rounded-lg font-semibold font-mono text-gray-300 outline-none focus:border-white/30 transition-colors" />
                </div>
                <div className="group">
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5 group-focus-within:text-white">Tarifa Éxito (%)</label>
                  <input type="number" step="0.1" value={amipgoPercent} onChange={(e) => setAmipgoPercent(Number(e.target.value))} className="w-full text-xs p-2.5 bg-white/5 border border-white/10 rounded-lg font-semibold font-mono text-gray-300 outline-none focus:border-white/30 transition-colors" />
                </div>
              </div>
              <div className="flex justify-between items-center text-sm bg-blue-500/10 p-3 rounded-lg border border-blue-500/20">
                <span className="font-semibold text-blue-200 tracking-wide">Total a Pagar:</span>
                <span className="font-bold text-blue-400 font-mono">{formatCLP(amipgoTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visualizador de Estatutos */}
      <div className="bg-[#111] rounded-2xl shadow-xl border border-white/10 overflow-hidden flex flex-col min-h-[700px] relative">
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-500/5 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="bg-black/40 border-b border-white/10 p-5 flex justify-between items-center shrink-0 relative z-10 backdrop-blur-md">
              <h3 className="text-sm font-bold tracking-widest text-gray-300 uppercase flex items-center gap-3">
                <FileSignature size={16} className="text-green-400" />
                Estatutos Generados (Borrador)
              </h3>
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-2 rounded-xl text-xs hover:bg-white/20 transition-colors font-semibold tracking-wide print:hidden"
              >
                <Download size={14} /> Descargar PDF
              </button>
            </div>

            <div className="p-8 sm:p-12 overflow-y-auto font-serif text-[15px] leading-8 text-gray-300 bg-[#0f0f0f] flex-1 relative z-10 custom-scrollbar document-print-area">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-center font-bold text-xl mb-3 tracking-widest text-white">ESTATUTOS DE CONSTITUCIÓN</h2>
                <h2 className="text-center font-bold text-lg mb-10 tracking-widest text-gray-400">SOCIEDAD POR ACCIONES<br/><span className="text-white">"{empresaSpA.toUpperCase()}"</span></h2>
                
                <p className="mb-8 text-justify">
                  En Santiago de Chile, a {new Date().toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })}, comparecen: por una parte <strong className="text-white">{empresaBase}</strong>, RUT <strong className="text-white">{founderRut}</strong>; y por la otra parte, los señores {investors.map(i => <span key={i.id}><strong className="text-white">{i.name}</strong>, RUT <strong className="text-white">{i.rut}</strong></span>).reduce((prev, curr) => [prev, ', ', curr] as any)}; todos mayores de edad, quienes vienen en constituir una Sociedad por Acciones que se regirá por las disposiciones del Código de Comercio, la Ley N° 20.190 y los presentes estatutos:
                </p>
                
                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO I: CONSTITUCIÓN, NOMBRE, DOMICILIO Y DURACIÓN</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO PRIMERO.- Nombre:</strong> Se constituye una Sociedad por Acciones cuyo nombre o denominación será <strong className="text-white">{empresaSpA}</strong> (en adelante "la Sociedad" o "la Empresa"), pudiendo funcionar y actuar inclusive ante bancos e instituciones financieras, con dicho nombre comercial o de fantasía.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO SEGUNDO.- Domicilio:</strong> El domicilio de la Sociedad será la ciudad de Santiago, Región Metropolitana, sin perjuicio de las agencias, sucursales u oficinas que pueda establecer en el resto del país o en el extranjero.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO TERCERO.- Duración:</strong> La duración de la sociedad será indefinida a contar de la fecha de la presente escritura.
                </p>
                
                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO II: OBJETO SOCIAL</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO CUARTO.- Objeto:</strong> El objeto de la Sociedad será {objetoSocial}; y cualquier otra actividad comercial o industrial conexa, complementaria o derivada que los accionistas acuerden. Para el cumplimiento de su objeto, la sociedad podrá ejecutar todos los actos y celebrar todos los contratos que sean necesarios o conducentes de manera directa o indirecta.
                </p>

                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO III: CAPITAL Y ACCIONES</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO QUINTO.- Capital Social:</strong> El capital de la sociedad es la suma de <strong className="text-white">{formatCLP(totalValuation)}</strong>, dividido en {Math.floor(totalValuation / 1000)} acciones nominativas, de una misma serie y sin valor nominal, el que se encuentra íntegramente suscrito y pagado en la forma señalada en las disposiciones transitorias de estos estatutos.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO SEXTO.- Títulos y Registro de Accionistas:</strong> La sociedad no emitirá títulos físicos de acciones, a menos que un accionista lo solicite expresamente. La propiedad de las acciones se acreditará mediante la inscripción en el Registro de Accionistas Digital, el cual será llevado por la administración mediante sistemas informáticos.
                </p>
                
                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO IV: TRANSFERENCIA Y DERECHOS ESPECIALES</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO SÉPTIMO.- Libre Cesibilidad y Preferencias:</strong> Las acciones serán libremente cesibles. No obstante, toda transferencia de acciones a terceros ajenos a la sociedad requerirá el otorgamiento del derecho de preferente compra a favor de los demás accionistas, a prorrata de sus acciones, dando un aviso documentado a la administración.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO OCTAVO.- Derecho de Acompañamiento (Tag-Along):</strong> En caso de que accionistas titulares de más del cincuenta por ciento (50%) del capital accionarial reciban una oferta vinculante de un tercero para vender su participación, los demás accionistas tendrán el derecho de exigir que el comprador adquiera sus acciones conjuntamente, en la misma proporción y bajo las mismas condiciones de precio, plazo y forma de pago.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO NOVENO.- Derecho de Arrastre (Drag-Along):</strong> En caso de que accionistas que representen más del setenta por ciento (70%) del capital decidan vender la totalidad de sus acciones a un tercero adquirente de buena fe, estos tendrán el derecho de exigir e imponer de forma obligatoria a los demás accionistas minoritarios que vendan conjuntamente la totalidad de sus acciones en las mismas condiciones.
                </p>

                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO V: ADMINISTRACIÓN Y REPRESENTACIÓN</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO.- Administración:</strong> La administración {adminType === 'manager' ? 'corresponderá a un Gerente General, quien será designado y removido libremente por acuerdo de la mayoría absoluta de las acciones. El Gerente General representará a la sociedad con las más amplias facultades de administración y disposición, pudiendo ejecutar todos los actos y celebrar todos los contratos.' : 'estará a cargo de un Directorio compuesto por 3 miembros, quienes administrarán la sociedad de conformidad a la ley y ejercerán todas las facultades inherentes que la ley les otorga.'}<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO PRIMERO.- Facultades:</strong> El administrador representará a la sociedad pudiendo: abrir, cerrar y operar cuentas corrientes bancarias; girar, cobrar y endosar cheques, letras de cambio y pagarés; contratar créditos; celebrar contratos de trabajo; y representar a la sociedad ante toda clase de autoridades administrativas y judiciales, con todas las facultades de ambos incisos del Artículo Séptimo del Código de Procedimiento Civil.
                </p>

                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">TÍTULO VI: JUNTAS, BALANCE Y SOLUCIÓN DE CONTROVERSIAS</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO SEGUNDO.- Juntas y Convocatoria:</strong> Los accionistas se reunirán en Juntas Ordinarias o Extraordinarias. Las Juntas Ordinarias se celebrarán una vez al año dentro de los primeros cuatro meses posteriores al cierre del ejercicio financiero para conocer la situación de la empresa y balance. Las citaciones se realizarán mediante el envío de un correo electrónico con cinco días de anticipación. Las juntas podrán celebrarse íntegramente por medios tecnológicos y telemáticos.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO TERCERO.- Balance y Distribución:</strong> Al treinta y uno de diciembre de cada año, se practicará un balance general. Las utilidades líquidas se distribuirán a prorrata de las acciones, a menos que la junta acuerde destinar las utilidades a fondos de reserva o capitalización.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO CUARTO.- Disolución y Liquidación:</strong> La sociedad se disolverá por las causales legales estipuladas. Disuelta la sociedad, la liquidación será practicada por el Gerente General o por la persona que designe la Junta, y el remanente se repartirá a prorrata.<br/><br/>
                  <strong className="text-gray-200">ARTÍCULO DÉCIMO QUINTO.- Solución de Controversias:</strong> Toda duda u controversia que se suscite entre los accionistas, o entre estos y la sociedad, será resuelta por un árbitro arbitrador nombrado de común acuerdo por las partes, o en subsidio por la justicia ordinaria debiendo recaer tal cargo siempre sobre un abogado.
                </p>

                <h3 className="font-bold mb-4 mt-12 text-white border-b border-white/10 pb-2 tracking-wide uppercase text-sm">ARTÍCULOS TRANSITORIOS</h3>
                <p className="mb-6 text-justify text-gray-400">
                  <strong className="text-gray-200">ARTÍCULO PRIMERO TRANSITORIO.- Capitalización:</strong> El capital social de <strong className="text-white">{formatCLP(totalValuation)}</strong>, dividido en {Math.floor(totalValuation / 1000)} acciones, se suscribe y paga íntegramente en este acto de la siguiente manera:<br/><br/>
                  
                  <span className="block ml-6 mb-4">a) <strong className="text-white">{empresaBase}</strong> suscribe y paga {Math.floor(founderAmount / 1000)} acciones equivalentes a <strong className="text-orange-300">{formatCLP(founderAmount)} ({founderPercent.toFixed(1)}%)</strong> mediante el aporte de activos intangibles, capital intelectual y desarrollo previo del negocio, el cual las partes avalúan de común acuerdo en este acto.</span>
                  
                  {investors.map((i, idx) => (
                    <span key={i.id} className="block ml-6 mb-4">
                      {String.fromCharCode(98 + idx)}) <strong className="text-white">{i.name}</strong> suscribe y paga {Math.floor(i.amount / 1000)} acciones equivalentes a <strong className="text-green-400">{formatCLP(i.amount)} ({((i.amount / totalValuation) * 100).toFixed(1)}%)</strong> en dinero efectivo que ingresará de inmediato a la caja social.
                    </span>
                  ))}
                </p>

                <div className="mt-20 flex justify-around items-end pt-12 pb-4 text-center text-sm font-bold text-gray-500 flex-wrap gap-12">
                  <div className="border-t border-gray-600 w-48 pt-4">
                    <span className="text-gray-200 block mb-1">{empresaBase}</span>
                    <span className="text-[10px] font-normal tracking-wide uppercase text-gray-500">{Math.floor(founderAmount / 1000)} acciones</span>
                  </div>
                  {investors.map(i => (
                    <div key={i.id} className="border-t border-gray-600 w-48 pt-4">
                      <span className="text-gray-200 block mb-1">{i.name}</span>
                      <span className="text-[10px] font-normal tracking-wide uppercase text-gray-500">{Math.floor(i.amount / 1000)} acciones</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
    </div>
  );
}
