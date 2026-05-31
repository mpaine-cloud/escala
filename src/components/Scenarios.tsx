import React, { useState } from 'react';
import { User, Users, Building, Globe, CheckCircle2, AlertTriangle, FileText, Landmark, ShieldAlert, LineChart } from 'lucide-react';
import { PlanConfig } from '../types';

export default function Scenarios({ config }: { config: PlanConfig }) {
  const [activeScen, setActiveScen] = useState('e1');
  const otherPercent = 100 - config.companyAPercent;
  const valuation = otherPercent > 0 ? config.investmentAmount / (otherPercent / 100) : 0;

  const formatCLP = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div>
      <div className="flex gap-2 bg-white/5 border border-white/10 p-1.5 rounded-2xl mb-8 overflow-x-auto">
        <NavButton active={activeScen === 'e1'} onClick={() => setActiveScen('e1')} icon={<User size={18} />} title="Esc. 1" sub="Ángel único" />
        <NavButton active={activeScen === 'e2'} onClick={() => setActiveScen('e2')} icon={<Users size={18} />} title="Esc. 2" sub="Familia inversora" />
        <NavButton active={activeScen === 'e3'} onClick={() => setActiveScen('e3')} icon={<Building size={18} />} title="Esc. 3" sub="Socios estratégicos" />
        <NavButton active={activeScen === 'e4'} onClick={() => setActiveScen('e4')} icon={<Globe size={18} />} title="Esc. 4" sub="Crowdfunding" />
      </div>

      <div className="mt-4">
        {activeScen === 'e1' && <AngelScenario config={config} formatCLP={formatCLP} valuation={valuation} otherPercent={otherPercent} />}
        {activeScen === 'e2' && <FamilyScenario config={config} formatCLP={formatCLP} valuation={valuation} otherPercent={otherPercent} />}
        {activeScen === 'e3' && <StrategicScenario config={config} formatCLP={formatCLP} valuation={valuation} otherPercent={otherPercent} />}
        {activeScen === 'e4' && <CrowdfundingScenario config={config} formatCLP={formatCLP} valuation={valuation} otherPercent={otherPercent} />}
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, title, sub }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex flex-col items-center justify-center py-3 px-2 rounded-xl text-sm transition-all min-w-[110px] ${
        active ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
      }`}
    >
      <div className="mb-2">{icon}</div>
      <span className="font-semibold">{title}</span>
      <span className="text-[11px] opacity-70 mt-1">{sub}</span>
    </button>
  );
}

function AngelScenario({ config, formatCLP, valuation, otherPercent }: any) {
  const [tab, setTab] = useState('est');
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center gap-4 p-4 bg-green-500/10 rounded-2xl mb-8 border border-green-500/20">
        <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
          <User size={24} />
        </div>
        <div>
          <p className="text-base font-semibold text-green-100">Escenario 1 — Inversor ángel persona natural</p>
          <p className="text-sm text-green-200/70 mt-1">{config.companyAName} {config.companyAPercent}% · Rodrigo Silva {otherPercent}% · SpA · Sin crowdfunding</p>
          {config.objectives && <p className="text-sm text-green-200/90 mt-1"><strong>Objetivos:</strong> {config.objectives}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatBox label={config.companyAName} val={`${config.companyAPercent}%`} sub={`${config.companyAPercent * 10} acc. Serie A`} />
        <StatBox label="Rodrigo Silva (ángel)" val={`${otherPercent}%`} sub={`${otherPercent * 10} acc. Serie B`} />
        <StatBox label="Valorización (Post-money)" val={formatCLP(valuation)} />
        <StatBox label="Aporte ángel" val={formatCLP(config.investmentAmount)} sub="en efectivo" />
      </div>

      <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'est'} onClick={() => setTab('est')} label="Estatutos" />
        <TabItem active={tab === 'pac'} onClick={() => setTab('pac')} label="Pacto" />
        <TabItem active={tab === 'cas'} onClick={() => setTab('cas')} label="Casos reales" />
      </div>

      {tab === 'est' && (
        <div className="space-y-6">
           <Card title="Art. 5 — Capital y series de acciones">
             <Article label="Texto estatutario">
               Capital social: {formatCLP(valuation)}, dividido en 1.000 acciones nominativas.<br/><br/>
               <span className="font-semibold text-white">Serie A — {config.companyAPercent * 10} acciones:</span> derecho a voto en todas las materias, incluyendo las de quórum reforzado. Reservada exclusivamente a {config.companyAName}.<br/><br/>
               <span className="font-semibold text-white">Serie B — {otherPercent * 10} acciones:</span> derecho a voto en materias ordinarias solamente. Asignada a don Rodrigo Silva. El capital podrá pagarse dentro de 24 meses.
             </Article>
             <ExampleBox title="Por qué dos series">
               Rodrigo aporta {formatCLP(config.investmentAmount)} y tiene {otherPercent}% del capital. PERO sus acciones Serie B no votan en modificaciones de estatutos, fusiones o cambio de objeto social. {config.companyAName} mantiene el control estratégico total aunque solo tenga el {config.companyAPercent}%.
             </ExampleBox>
           </Card>
           <Card title="Art. 10 — Materias de quórum reforzado (75%)">
             <Article label="Texto estatutario">
               Requieren acuerdo de accionistas que representen al menos el 75% del capital con derecho a voto: (a) modificación del estatuto; (b) fusión o transformación; (c) emisión de nuevas series de acciones; (d) cambio del objeto social; (e) deuda superior a UF 3.000.
             </Article>
             <ExampleBox title="Quórum del 75% en números concretos">
               Total acciones con voto: 1.000. 75% requerido = 750 votos.<br/>
               {config.companyAName} tiene: {config.companyAPercent * 10} votos. Rodrigo tiene: {otherPercent * 10} votos.<br/><br/>
               Para alcanzar 750, si {config.companyAPercent} es menor a 75, {config.companyAName} necesita votos de Rodrigo. Rodrigo puede BLOQUEAR estas decisiones si se opone, protegiéndose de diluciones injustas.
             </ExampleBox>
           </Card>
        </div>
      )}

      {tab === 'pac' && (
        <div className="space-y-6">
          <Card title="Cláusula 1 — Anti-dilución weighted average">
            <Article label="Texto del pacto">
              Si la Sociedad emite nuevas acciones a un precio inferior al pagado por Rodrigo Silva ({formatCLP(valuation / 1000)}/acción), Rodrigo tendrá derecho a recibir acciones adicionales para que su precio efectivo quede ajustado según la fórmula de promedio ponderado amplio.
            </Article>
          </Card>
          <Card title="Cláusula 2 — Tag-along y drag-along">
            <Article label={`Tag-along (protege a Rodrigo)`}>
              Si {config.companyAName} vende su participación a un tercero, Rodrigo tendrá derecho a vender sus acciones al mismo comprador, en las mismas condiciones.
            </Article>
            <Article label={`Drag-along (protege a ${config.companyAName})`}>
              Si {config.companyAName} recibe oferta para adquirir el 100% de la Sociedad a un precio mínimo de 3× el capital post-money, podrá ejercer el drag-along, obligando a Rodrigo a vender.
            </Article>
          </Card>
        </div>
      )}

      {tab === 'cas' && (
        <div className="space-y-4">
          <CaseRow icon={<AlertTriangle className="text-orange-400"/>} bg="bg-orange-500/10 border border-orange-500/20" title="Rodrigo exige ser Gerente General">
            El Gerente es designado por la Junta. Con {config.companyAPercent}%, {config.companyAName} elige (si {'>'}50%). Rodrigo puede proponer candidatos pero no imponer. Solución: darle un asiento en comité asesor.
          </CaseRow>
          <CaseRow icon={<CheckCircle2 className="text-green-400"/>} bg="bg-green-500/10 border border-green-500/20" title="Empresa B necesita contratar un gerente de sucursal ($2,5M anuales)">
            Materia operativa dentro del límite estatutario → Gerente General decide solo, sin Junta ni aprobación de Rodrigo.
          </CaseRow>
          <CaseRow icon={<CheckCircle2 className="text-green-400"/>} bg="bg-green-500/10 border border-green-500/20" title={`Rodrigo fallece. Sus hijos heredan el ${otherPercent}%`}>
            Herederos notifican en 90 días. {config.companyAName} tiene derecho preferente sobre las acciones al precio de mercado. Si no compra, los hijos entran como co-titulares con las mismas restricciones.
          </CaseRow>
        </div>
      )}
    </div>
  );
}

function FamilyScenario({ config, formatCLP, valuation, otherPercent }: any) {
  const [tab, setTab] = useState('est');
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center gap-4 p-4 bg-blue-500/10 rounded-2xl mb-8 border border-blue-500/20">
        <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
          <Users size={24} />
        </div>
        <div>
          <p className="text-base font-semibold text-blue-100">Escenario 2 — Grupo familiar inversor (3 personas)</p>
          <p className="text-sm text-blue-200/70 mt-1">{config.companyAName} {config.companyAPercent}% · Familia {otherPercent}% · SpA sin crowdfunding</p>
          {config.objectives && <p className="text-sm text-blue-200/90 mt-1"><strong>Objetivos:</strong> {config.objectives}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatBox label={config.companyAName} val={`${config.companyAPercent}%`} sub={`${config.companyAPercent * 10} acc. Serie A`} />
        <StatBox label="Familia Martínez" val={`${otherPercent}%`} sub={`${otherPercent * 10} acc. Serie B`} />
        <StatBox label="Valorización (Post-money)" val={formatCLP(valuation)} />
        <StatBox label="Aporte a levantar" val={formatCLP(config.investmentAmount)} sub="en efectivo" />
      </div>

       <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'est'} onClick={() => setTab('est')} label="Estatutos" />
        <TabItem active={tab === 'pac'} onClick={() => setTab('pac')} label="Pacto Trilateral" />
      </div>

      {tab === 'est' && (
        <div className="space-y-6">
           <Card title="Art. 5 — Capital con accionistas múltiples en Serie B">
             <Article label="Texto estatutario">
               Serie A ({config.companyAPercent * 10} acc.): {config.companyAName} — voto en todas las materias.<br/><br/>
               Serie B ({otherPercent * 10} acc.): Accionistas individuales con voto ordinario. <br/><br/>
               <span className="font-semibold text-white tracking-tight">Límite de concentración:</span> Ninguna persona natural puede superar el 25% del capital total. En la Junta, los accionistas Serie B votan individualmente.
             </Article>
           </Card>
           <Card title="Art. 6 — Transferencia en contexto familiar">
             <Article label="Texto estatutario">
               Transferencias intrafamiliares entre los fundadores de Serie B no requieren autorización de {config.companyAName} ni activan derecho preferente. Transferencias a terceros sí requieren autorización.
             </Article>
           </Card>
        </div>
      )}

      {tab === 'pac' && (
        <div className="space-y-6">
           <Card title="Cláusula especial — Unidad de voto familiar (voting agreement)">
             <Article label="Texto del pacto">
               Carlos, Ana y Luis acuerdan votar de manera unificada en materias de quórum reforzado según la posición de la mayoría de sus acciones. En empate, se abstienen.
             </Article>
             <ExampleBox title="Importancia del Voting Agreement">
               Obliga a {config.companyAName} a negociar con la familia como un solo bloque. Si no existiera, {config.companyAName} podría "dividir para reinar".
             </ExampleBox>
           </Card>
        </div>
      )}
    </div>
  );
}

function StrategicScenario({ config, formatCLP, valuation, otherPercent }: any) {
  const [tab, setTab] = useState('est');
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center gap-4 p-4 bg-orange-500/10 rounded-2xl mb-8 border border-orange-500/20">
        <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
          <Building size={24} />
        </div>
        <div>
          <p className="text-base font-semibold text-orange-100">Escenario 3 — Socios empresariales estratégicos</p>
          <p className="text-sm text-orange-200/70 mt-1">{config.companyAName} {config.companyAPercent}% · Proveedor & Retail {otherPercent}% · Joint venture</p>
          {config.objectives && <p className="text-sm text-orange-200/90 mt-1"><strong>Objetivos:</strong> {config.objectives}</p>}
        </div>
      </div>

       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatBox label={`${config.companyAName} (Control)`} val={`${config.companyAPercent}%`} sub={`${config.companyAPercent * 10} acc. Serie A`} />
        <StatBox label="Socios Estratégicos" val={`${otherPercent}%`} sub="Serie B y C" />
        <StatBox label="Valorización (Post-money)" val={formatCLP(valuation)} />
        <StatBox label="Aporte/Suministro" val={formatCLP(config.investmentAmount)} sub="efectivo/especie" />
      </div>

      <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'est'} onClick={() => setTab('est')} label="Estatutos específicos" />
      </div>

       {tab === 'est' && (
        <div className="space-y-6">
           <Card title="Art. 5 — Tres series con derechos diferenciados">
             <Article label="Texto estatutario">
               Serie B (Proveedor): Voto ordinario y <strong className="text-white">veto en materias relacionadas a suministro</strong>.<br/><br/>
               Serie C (Retail): Voto ordinario y <strong className="text-white">veto en canales de distribución</strong>.
             </Article>
             <ExampleBox title="Lógica de los vetos cruzados">
               El proveedor invierte porque es el suplidor exclusivo. El retail invierte por los márgenes de venta. Los vetos aseguran que Empresa B no cambie de proveedor ni venda online a espaldas del retail.
             </ExampleBox>
           </Card>
           <Card title="Aportes en especie y valorización (Pacto)">
             <Article label="Acuerdo de socios">
               {config.companyAName} aporta marca y clientes. Proveedor aporta suministro bajo mercado. Retail aporta puntos de venta. Todo valorizado por tasador independiente y pactado.
             </Article>
           </Card>
        </div>
      )}
    </div>
  );
}

function CrowdfundingScenario({ config, formatCLP, valuation, otherPercent }: any) {
  const [tab, setTab] = useState('legal');
  return (
    <div className="animate-in fade-in duration-300">
       <div className="flex items-center gap-4 p-4 bg-purple-500/10 rounded-2xl mb-8 border border-purple-500/20">
         <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
           <Globe size={24} />
         </div>
         <div>
           <p className="text-base font-semibold text-purple-100">Escenario 4 — Crowdfunding Equity (Ley 21.521)</p>
           <p className="text-sm text-purple-200/70 mt-1">{config.companyAName} {config.companyAPercent}% · Crowd {otherPercent}% a través de plataforma autorizada</p>
           {config.objectives && <p className="text-sm text-purple-200/90 mt-1"><strong>Finalidad:</strong> {config.objectives}</p>}
         </div>
       </div>

       <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
         <StatBox label={`${config.companyAName} (Fundadores)`} val={`${config.companyAPercent}%`} sub="Control operativo" />
         <StatBox label="Inversores (Crowd)" val={`${otherPercent}%`} sub="Acciones preferentes" />
         <StatBox label="Valorización (Post-money)" val={formatCLP(valuation)} />
         <StatBox label="Aporte a levantar" val={formatCLP(config.investmentAmount)} sub="Meta de campaña" />
         <StatBox label="Plataforma Autorizada" val="Ley Fintec" sub="NCG 502 (CMF)" />
       </div>

       <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'legal'} onClick={() => setTab('legal')} label="Marco Legal y CMF" />
        <TabItem active={tab === 'costos'} onClick={() => setTab('costos')} label="Costos Reales" />
        <TabItem active={tab === 'pros_cons'} onClick={() => setTab('pros_cons')} label="Beneficios y Riesgos" />
      </div>

      {tab === 'legal' && (
        <div className="space-y-6">
           <Card title="Regulación — Ley Fintec (Ley N° 21.521) y NCG N°502">
             <Article label="Requisitos de Plataformas">
               Las plataformas de financiamiento colectivo (crowdfunding) deben estar inscritas en el <strong className="text-white">Registro de Prestadores de Servicios Financieros</strong> y autorizadas por la CMF.
             </Article>
             <Article label={`Rol de ${config.companyAName}`}>
               El solicitante que capta los fondos <strong className="text-white">no necesita ser la plataforma</strong>. Solo opera a través de ella publicando su proyecto, la valorización post-money ({formatCLP(valuation)}) e hitos en la plataforma autorizada.
             </Article>
             <div className="mt-5 p-4 bg-blue-500/10 text-blue-200/90 text-sm rounded-xl border border-blue-500/20 flex gap-3">
               <ShieldAlert size={20} className="shrink-0 text-blue-400" />
               <p><strong className="text-blue-400">Dato crítico:</strong> Antes de lanzar la campaña, es obligatorio verificar que la plataforma seleccionada esté habilitada ingresando a <strong className="text-white">cmfchile.cl</strong>.</p>
             </div>
           </Card>
           <Card title="Estructura de Inversión Habitual">
              <Article label="Sindicación vs Directo">
                Para evitar cientos de accionistas en el libro, las plataformas agrupan a los inversores en un <span className="font-semibold text-white">Vehículo Sindicado (SpA o FIP)</span> que actúa como un único accionista, o bien emiten acciones sin voto administradas por un representante.
              </Article>
           </Card>
        </div>
      )}

      {tab === 'costos' && (
        <div className="space-y-6">
           <Card title={`Análisis de Costos sobre los ${formatCLP(config.investmentAmount)} buscados`}>
             <div className="space-y-4">
               <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                 <span className="text-gray-400 text-sm">Costo legal/financiero (Due Diligence)</span>
                 <span className="font-semibold text-white text-sm">$1.500.000 — $3.000.000</span>
               </div>
               <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                 <div>
                   <p className="text-gray-300 text-sm font-medium">Comisión de éxito de plataforma</p>
                   <p className="text-xs text-gray-500">Descontado del recaudo</p>
                 </div>
                 <div className="text-right">
                   <p className="font-semibold text-white text-sm">4% — 8% + IVA</p>
                   <p className="text-xs text-orange-400 font-medium">Opc.: {formatCLP(config.investmentAmount * 0.06)} promedio</p>
                 </div>
               </div>
               <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                 <span className="text-gray-400 text-sm">Marketing de campaña</span>
                 <span className="font-semibold text-white text-sm">Variable según esfuerzo</span>
               </div>
               <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                 <div>
                   <p className="text-gray-300 text-sm font-medium">Administración de vehículo</p>
                   <p className="text-xs text-gray-500">Si la plataforma agrupa inversores</p>
                 </div>
                 <span className="font-semibold text-white text-sm">0.5% — 2.0% anual</span>
               </div>
             </div>
             <ExampleBox title="Liquidez Real Tras la Campaña">
               Si la meta es levantar {formatCLP(config.investmentAmount)} y la plataforma cobra un 6% más tarifa fija, la cuenta bancaria de Empresa B ingresará unos <strong className="text-white bg-white/10 px-2 py-0.5 rounded">{formatCLP(config.investmentAmount * 0.94 - 2000000)}</strong> aproximadamente libres de polvo y paja. ¡A considerarlo!
             </ExampleBox>
           </Card>
        </div>
      )}

      {tab === 'pros_cons' && (
        <div className="space-y-6">
           <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6 shadow-sm">
               <h4 className="font-medium text-green-400 text-sm mb-4 flex items-center gap-2">
                 <LineChart size={18} /> Beneficios
               </h4>
               <div className="space-y-4">
                 <div>
                   <p className="text-sm font-semibold text-white">Para el Emprendedor ({config.companyAName}):</p>
                   <ul className="text-sm text-gray-400 mt-2 space-y-2 list-disc pl-4 marker:text-green-500/50">
                     <li>Acceso a capital sin depender de "grandes" ángeles.</li>
                     <li>Valida el producto. Múltiples inversores como embajadores.</li>
                     <li>La plataforma estandariza los contratos ahorrando tiempo.</li>
                   </ul>
                 </div>
                 <div>
                   <p className="text-sm font-semibold text-white">Para el Inversor Crowd:</p>
                   <ul className="text-sm text-gray-400 mt-2 space-y-2 list-disc pl-4 marker:text-green-500/50">
                     <li>Tickets mínimos accesibles (ej: desde $100.000).</li>
                     <li>Permite alta diversificación de portafolio para mitigar.</li>
                     <li>Seguridad regulatoria vía CMF (NCG N°502).</li>
                   </ul>
                 </div>
               </div>
             </div>

             <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 shadow-sm">
               <h4 className="font-medium text-red-400 text-sm mb-4 flex items-center gap-2">
                 <AlertTriangle size={18} /> Riesgos
               </h4>
               <div className="space-y-4">
                 <div>
                   <p className="text-sm font-semibold text-white">Para el Emprendedor:</p>
                   <ul className="text-sm text-gray-400 mt-2 space-y-2 list-disc pl-4 marker:text-red-500/50">
                     <li>Campaña pública = riesgo reputacional por no cumplir metas.</li>
                     <li>Si inversores no se agrupan en un vehículo / sindicación, bloquea futuras rondas VC.</li>
                     <li>Fees y comisiones altas vs inversión ángel directa.</li>
                   </ul>
                 </div>
                 <div>
                   <p className="text-sm font-semibold text-white">Para el Inversor:</p>
                   <ul className="text-sm text-gray-400 mt-2 space-y-2 list-disc pl-4 marker:text-red-500/50">
                     <li>Altísimo riesgo de pérdida total del capital.</li>
                     <li>Ilíquido: cero mercado secundario formal en Chile aún.</li>
                     <li>Altamente diluibles en las rondas A+ si no protegen su pro-rata.</li>
                   </ul>
                 </div>
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}

function StatBox({ label, val, sub }: { label: string, val: string, sub?: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{label}</p>
      <p className="text-[15px] font-semibold text-white mt-1.5">{val}</p>
      {sub && <p className="text-[11px] text-gray-400 mt-1 leading-tight">{sub}</p>}
    </div>
  );
}

function TabItem({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm font-medium py-3 border-b-2 transition-colors whitespace-nowrap px-1 flex-shrink-0 ${
        active ? 'border-orange-500 text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-300'
      }`}
    >
      {label}
    </button>
  );
}

function Card({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-sm">
      <h3 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-5">{title}</h3>
      {children}
    </div>
  );
}

function Article({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-white/20 pl-4 py-2 mb-5 bg-black/20 rounded-r-xl">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">{label}</p>
      <p className="text-sm text-gray-300 leading-relaxed">{children}</p>
    </div>
  );
}

function ExampleBox({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-4 mt-5 shadow-sm">
      <p className="text-xs font-bold text-orange-400 mb-2 uppercase tracking-wide">{title}</p>
      <p className="text-[13px] text-orange-200/80 leading-relaxed font-mono whitespace-pre-wrap">{children}</p>
    </div>
  );
}

function CaseRow({ icon, title, bg, children }: { icon: React.ReactNode, title: string, bg: string, children: React.ReactNode }) {
  return (
    <div className="flex gap-4 p-4 border-b border-white/5 last:border-0 items-start hover:bg-white/5 transition-colors rounded-lg">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${bg}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-white mb-1.5">{title}</p>
        <p className="text-sm text-gray-400 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
