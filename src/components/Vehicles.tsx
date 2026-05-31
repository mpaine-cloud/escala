import React, { useState } from 'react';
import { Building2, AlertCircle, Lightbulb, Calculator, ArrowRight } from 'lucide-react';
import { PlanConfig } from '../types';

export default function Vehicles({ config }: { config: PlanConfig }) {
  const [tab, setTab] = useState('types');
  const otherPercent = 100 - config.companyAPercent;

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center gap-4 p-4 bg-orange-500/10 rounded-2xl mb-8 border border-orange-500/20">
        <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
          <Building2 size={24} />
        </div>
        <div>
          <p className="text-base font-semibold text-orange-100">Vehículos Inversionistas — Alternativa a emisión masiva</p>
          <p className="text-sm text-orange-200/70 mt-1">Estructuras para agrupar inversores directos evitando usar crowdfunding CMF.</p>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 shadow-sm">
        <h3 className="text-base font-semibold text-white mb-3">¿Qué es un vehículo inversionista?</h3>
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          Es una sociedad (generalmente una SpA) creada exclusivamente para agrupar a múltiples inversores y canalizar su inversión hacia Empresa B. En vez de que tener muchos accionistas directos, crean una sola sociedad que es la accionista.
        </p>
        
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <Node text="Inversor 1" />
          <span className="text-gray-600">+</span>
          <Node text="Inversor 2" />
          <span className="text-gray-600">+</span>
          <Node text="Inversor 3" />
          <span className="text-gray-600">→</span>
          <Node text="Vehículo SpA" bg="bg-orange-500/20 border-orange-500/30 text-orange-200" desc="holding inversor" />
          <span className="text-gray-600">→</span>
          <Node text="Empresa B SpA" bg="bg-blue-500/20 border-blue-500/30 text-blue-200" desc={`${otherPercent}% del cap.`} />
        </div>

        <div className="bg-blue-500/10 text-blue-200 p-4 rounded-xl text-sm border border-blue-500/20 flex gap-3 items-start">
          <Lightbulb size={20} className="shrink-0 text-blue-400" />
          <p>
            <strong>Ventaja clave:</strong> Empresa B solo tiene DOS accionistas ({config.companyAName} y el Vehículo). No necesita coordinar con todos los individuos en cada Junta. El vehículo administra internamente la relación con sus propios socios.
          </p>
        </div>
      </div>

      <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'types'} onClick={() => setTab('types')} label="Tipos de Vehículos" />
        <TabItem active={tab === 'setup'} onClick={() => setTab('setup')} label="Cómo se constituye" />
        <TabItem active={tab === 'costs'} onClick={() => setTab('costs')} label="Implicancias y Costos" />
        <TabItem active={tab === 'statutes'} onClick={() => setTab('statutes')} label="Estatutos del vehículo" />
      </div>

      {tab === 'types' && (
        <div className="grid gap-4 md:grid-cols-3">
           <TypeCard title="Tipo 1 — SpA vehículo simple (el más común)">
             <p className="text-sm text-gray-400 mb-4 h-24">Una SpA constituida únicamente para ser accionista del {otherPercent}% en Empresa B. Sus socios son los inversores privados. La SpA no realiza ninguna otra actividad.</p>
             <div className="flex gap-2 flex-wrap text-[11px]">
               <Badge text="Costo: $200k–$600k" color="gray" />
               <Badge text="Máxima flexibilidad" color="blue" />
               <Badge text="Sin regulación CMF" color="blue" />
             </div>
           </TypeCard>
           
           <TypeCard title="Tipo 2 — SpA vehículo con pacto detallado">
             <p className="text-sm text-gray-400 mb-4 h-24">Igual al anterior pero con un pacto de accionistas interno exhaustivo, que replica las protecciones del vehículo hacia sus inversores (anti-dilución, drag-along, dividendos mínimos).</p>
             <div className="flex gap-2 flex-wrap text-[11px]">
               <Badge text="Family Offices / Ángeles" color="gray" />
               <Badge text="Mayor costo legal" color="orange" />
             </div>
           </TypeCard>

           <TypeCard title="Tipo 3 — Fondo de Inversión Privado (FIP)">
             <p className="text-sm text-gray-400 mb-4 h-24">Fondo regulado por CMF (Ley 20.712). Permite hasta 49 partícipes. Tiene ventajas tributarias de diferimiento. Requiere administrador inscrito.</p>
             <div className="flex gap-2 flex-wrap text-[11px]">
               <Badge text="Ventaja tributaria real" color="green" />
               <Badge text="Costo: $1.5M - $5M" color="orange" />
               <Badge text="Requiere administrador" color="red" />
             </div>
           </TypeCard>
        </div>
      )}

      {tab === 'setup' && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="space-y-6">
            <Step num="1" title="Definir inversores">Identificar quiénes participan y con qué montos en el vehículo holding.</Step>
            <Step num="2" title="Estatutos del vehículo">Redactar estatutos definiendo capital, giro exclusivo y quién lo administra.</Step>
            <Step num="3" title="Constitución legal">Firma ante notario o mediante Empresa en un Día (FEA).</Step>
            <Step num="4" title="RUT y SII">El vehículo inicia actividades como "sociedad de inversiones".</Step>
            <Step num="5" title="Pacto interno">Los inversores firman un pacto privado sobre cómo el gerente votará en Empresa B.</Step>
            <Step num="6" title="Capitalización">Inversores transfieren el dinero a la cuenta corriente del vehículo.</Step>
            <Step num="7" title="Ingreso a Empresa B">El vehículo suscribe el {otherPercent}% en Empresa B y transfiere los fondos de inversión.</Step>
          </div>
        </div>
      )}

      {tab === 'costs' && (
        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-6">Costos Estimados (SpA Simple Año 1)</h3>
            <div className="space-y-4 text-sm">
              <CostItem label="Constitución y honorarios legales" val="$500.000 – $1.300.000" />
              <CostItem label="Pacto accionistas vehículo" val="$200.000 – $500.000" />
              <CostItem label="Contabilidad anual vehículo" val="$300.000 – $600.000/año" />
            </div>
            
            <div className="mt-8 p-4 bg-orange-500/10 rounded-xl border border-orange-500/20 flex gap-3">
              <AlertCircle size={20} className="text-orange-400 shrink-0" />
              <p className="text-sm text-orange-200/90 leading-relaxed">
                <strong className="text-orange-400">Consideración Tributaria:</strong> El vehículo genera una capa extra. Los dividendos de Empresa B llegan al vehículo y luego se distribuyen a los socios finales. Dependiendo de la estructura, consultar con contador para evitar doble pago de impuestos no deseado (uso de crédito de primera categoría).
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'statutes' && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-sm">
          <h2 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-8">
            ESTATUTOS DEL VEHÍCULO SPA — EJEMPLO CON 5 INVERSORES
          </h2>

          <div className="space-y-6">
            {/* Card 1 */}
            <div className="bg-white/5 rounded-xl p-6 border-l-4 border-orange-500">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">ART. 1 y 4 — NOMBRE Y OBJETO SOCIAL</h3>
              <p className="text-sm leading-relaxed text-gray-300">
               <strong>Objeto social:</strong> La Sociedad tiene por objeto exclusivo: (a) suscribir, adquirir, mantener y enajenar acciones de la sociedad SABORES DEL NORTE SpA (o la denominación que ésta adopte), RUT [XX.XXX.XXX-X] ("Empresa B"); (b) percibir los dividendos, distribuciones y cualquier otro beneficio económico derivado de dicha participación accionaria; y (c) distribuir dichos beneficios entre sus accionistas en la forma prevista en el presente Estatuto. La Sociedad no podrá realizar ninguna otra actividad comercial, productiva, de inversión o de cualquier otra naturaleza distinta a las señaladas precedentemente. Cualquier acto ajeno al objeto exclusivo será nulo de pleno derecho entre los accionistas y respecto de la Sociedad, sin perjuicio de los derechos de terceros de buena fe.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-black/50 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb size={18} className="text-orange-400" />
                <h3 className="text-sm font-semibold text-white">Por qué el objeto exclusivo es importante</h3>
              </div>
              <p className="font-mono text-sm leading-relaxed text-gray-400 whitespace-pre-line bg-black/40 p-4 rounded-lg border border-white/5">
                La restricción de objeto exclusivo tiene por finalidad proteger a todos los inversores: el único activo de la Sociedad será la participación del 40% en Empresa B.
                Los inversores no quedan expuestos a riesgos de otras actividades. ✓
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 rounded-xl p-6 border-l-4 border-blue-500">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">ART. 5 — CAPITAL Y DISTRIBUCIÓN ENTRE INVERSORES</h3>
              <div className="text-sm leading-relaxed text-gray-300 space-y-2">
                <p><span className="text-white font-medium">Capital:</span> $120.000.000 dividido en 1.000 acciones.</p>
                <div className="mt-3 bg-black/30 rounded-lg p-4 font-mono text-xs text-gray-400 space-y-2">
                  <p className="text-white mb-2">Distribución inicial:</p>
                  <p>Inversor 1 (Pedro Soto): 400 acc. <span className="text-gray-500">(40% del vehículo = 16% de Empresa B)</span></p>
                  <p>Inversor 2 (María León): 250 acc. <span className="text-gray-500">(25% del vehículo = 10% de Empresa B)</span></p>
                  <p>Inversor 3 (Familia Torres SpA): 200 acc. <span className="text-gray-500">(20% del vehículo = 8% de Empresa B)</span></p>
                  <p>Inversor 4 (Jorge Ríos): 100 acc. <span className="text-gray-500">(10% del vehículo = 4% de Empresa B)</span></p>
                  <p>Inversor 5 (Pamela Cruz): 50 acc. <span className="text-gray-500">(5% del vehículo = 2% de Empresa B)</span></p>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-black/50 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <Calculator size={18} className="text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Cómo fluye la propiedad y los dividendos</h3>
              </div>
              <div className="font-mono text-[13px] leading-relaxed text-gray-400">
                <div className="bg-white/5 p-3 rounded-lg mb-4 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
                  <span>Pedro Soto</span>
                  <ArrowRight size={14} className="text-gray-600" /> 
                  <span className="px-2 py-1 bg-white/5 rounded">40% del vehículo</span>
                  <ArrowRight size={14} className="text-gray-600" /> 
                  <span className="px-2 py-1 bg-white/5 rounded">vehículo tiene 40% de Empresa B</span>
                </div>
                
                <p className="mb-6 flex items-center gap-2">
                  <ArrowRight size={14} className="text-orange-500" /> 
                  Pedro tiene exposición económica al 40% x 40% = <span className="font-semibold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">16% de Empresa B</span>
                </p>

                <p className="text-white mb-3 text-sm">Ejemplo: Si Empresa B reparte $50M en dividendos:</p>
                <div className="space-y-2 pl-4 border-l-2 border-white/10">
                  <p className="flex items-center text-white"><ArrowRight size={14} className="mr-3 text-gray-500" />Vehículo recibe: <span className="font-bold ml-2 bg-white/10 px-2 py-0.5 rounded">$50M × 40% = $20M</span></p>
                  <p className="flex items-center"><ArrowRight size={14} className="mr-3 text-gray-600" />Pedro recibe: $20M × 40% = <span className="text-white ml-1">$8M</span></p>
                  <p className="flex items-center"><ArrowRight size={14} className="mr-3 text-gray-600" />María recibe: $20M × 25% = <span className="text-white ml-1">$5M</span></p>
                  <p className="flex items-center"><ArrowRight size={14} className="mr-3 text-gray-600" />Familia Torres: $20M × 20% = <span className="text-white ml-1">$4M</span></p>
                  <p className="flex items-center"><ArrowRight size={14} className="mr-3 text-gray-600" />Jorge: $20M × 10% = <span className="text-white ml-1">$2M</span></p>
                  <p className="flex items-center"><ArrowRight size={14} className="mr-3 text-gray-600" />Pamela: $20M × 5% = <span className="text-white ml-1">$1M</span></p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Card 5 */}
              <div className="bg-white/5 rounded-xl p-6 border-l-4 border-gray-500">
                <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">ART. 7 — GERENTE DEL VEHÍCULO Y MANDATO EN EMPRESA B</h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  El Gerente General de Inversiones Norte SpA es la única persona autorizada para: (a) asistir a las Juntas de Empresa B y ejercer los derechos de voto del 40%; (b) firmar el pacto de accionistas de Empresa B en nombre del vehículo; (c) recibir dividendos de Empresa B y distribuirlos a los accionistas del vehículo. El Gerente debe seguir las instrucciones de voto que le entregue la Junta del vehículo en cada materia relevante de Empresa B.
                </p>
              </div>

              {/* Card 6 */}
              <div className="bg-white/5 rounded-xl p-6 border-l-4 border-gray-500">
                <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">ART. 10 — INSTRUCCIONES DE VOTO EN EMPRESA B</h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Antes de cada Junta de Empresa B en que deban votarse materias relevantes, el Gerente del vehículo convocará a una sesión interna con al menos 5 días de anticipación. Los accionistas del vehículo decidirán la posición a votar por mayoría simple del capital del vehículo. En materias de quórum reforzado de Empresa B (Art. 10), se requerirá mayoría de 67% del capital del vehículo para determinar la instrucción de voto.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// Helpers
function Node({ text, desc, bg = "bg-white/10 border-white/20 text-white" }: { text: string, desc?: string, bg?: string }) {
  return (
    <div className={`px-4 py-2 rounded-lg border text-center whitespace-nowrap ${bg}`}>
      <span className="block text-sm font-medium">{text}</span>
      {desc && <span className="block text-[11px] opacity-70 mt-1">{desc}</span>}
    </div>
  );
}

function TabItem({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm font-medium py-3 border-b-2 transition-colors whitespace-nowrap px-1 ${
        active ? 'border-orange-500 text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-300'
      }`}
    >
      {label}
    </button>
  );
}

function TypeCard({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-sm hover:border-white/20 transition-colors">
      <h4 className="text-sm font-semibold text-white mb-3">{title}</h4>
      {children}
    </div>
  );
}

function Badge({ text, color }: { text: string, color: 'gray'|'green'|'amber'|'red'|'blue'|'orange' }) {
  const colors = {
    gray: 'bg-white/5 text-gray-400 border border-white/10',
    green: 'bg-green-500/10 text-green-400 border border-green-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    red: 'bg-red-500/10 text-red-400 border border-red-500/20',
    blue: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    orange: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
  };
  return <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wide uppercase ${colors[color]}`}>{text}</span>;
}

function Step({ num, title, children }: { num: string, title: string, children: React.ReactNode }) {
  return (
    <div className="flex gap-4 items-start pb-4 border-b border-white/5 last:border-0 last:pb-0">
      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-gray-300 flex items-center justify-center shrink-0 text-sm font-mono">
        {num}
      </div>
      <div className="pt-1 w-full">
        <span className="font-semibold text-sm text-white block mb-1">{title}</span>
        <span className="text-sm text-gray-400">{children}</span>
      </div>
    </div>
  );
}

function CostItem({ label, val }: { label: string, val: string }) {
  return (
    <div className="flex justify-between border-b border-white/5 pb-3">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-white">{val}</span>
    </div>
  );
}
