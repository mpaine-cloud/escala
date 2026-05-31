import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, ArrowRight, XCircle } from 'lucide-react';
import { PlanConfig } from '../types';

export default function Constitution({ config }: { config: PlanConfig }) {
  const [tab, setTab] = useState('verdict');

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto">
        <TabItem active={tab === 'verdict'} onClick={() => setTab('verdict')} label="Veredicto RES" />
        <TabItem active={tab === 'flow'} onClick={() => setTab('flow')} label="Flujo Recomendado" />
        <TabItem active={tab === 'caps'} onClick={() => setTab('caps')} label="Capacidades y Límites" />
      </div>

      {tab === 'verdict' && (
        <div className="space-y-6">
           <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6">
             <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2 mb-3">
               <AlertTriangle size={18} />
               Factibilidad: Parcialmente viable — con condiciones importantes
             </h3>
             <p className="text-sm text-amber-200/80 leading-relaxed">
               Sí se puede usar <span className="font-semibold text-amber-500">Empresa en un Día (RES)</span> para constituir la SpA compleja de Empresa B (iniciada por {config.companyAName}) y el vehículo inversor. La plataforma permite texto libre y personalización. Pero tiene restricciones técnicas concretas que limitan la complejidad. El ahorro real radica en la eliminación del arancel notarial, pero el trabajo del abogado (costo mayor) sigue siendo necesario.
             </p>
           </div>

           <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-sm">
             <h4 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-6">Resumen Ejecutivo</h4>
             
             <div className="space-y-4">
               <ResultRow 
                 icon={<CheckCircle2 size={18} />} 
                 color="text-green-400 bg-green-500/10 border border-green-500/20"
                 title="Constitución legal válida y gratuita"
                 desc="Misma validez legal que una escritura pública. Produce los mismos efectos e inscribe automáticamente."
               />
               <ResultRow 
                 icon={<CheckCircle2 size={18} />} 
                 color="text-green-400 bg-green-500/10 border border-green-500/20"
                 title="Admite texto libre y clases de acciones"
                 desc="Se pueden agregar cláusulas personalizadas en campos de texto y definir acciones ordinarias/preferentes."
               />
               <ResultRow 
                 icon={<AlertTriangle size={18} />} 
                 color="text-orange-400 bg-orange-500/10 border border-orange-500/20"
                 title="Estructura rígida (Riesgo operativo)"
                 desc="Insertar cláusulas complejas (vetos, drag-along) requiere conocimiento experto. Una mala ubicación las vuelve ineficaces."
               />
               <ResultRow 
                 icon={<XCircle size={18} />} 
                 color="text-red-400 bg-red-500/10 border border-red-500/20"
                 title="El pacto de accionistas NO va en la plataforma"
                 desc="Sigue requiriendo redacción especializada y firma notarial (o FEA) separada."
               />
             </div>
           </div>
        </div>
      )}

      {tab === 'costs' && (
        <></>
      )}

      {tab === 'flow' && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-sm">
           <h4 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-8">Flujo de Trabajo Híbrido Recomendado</h4>
           <div className="space-y-5">
             <FlowStep num="1" title="Abogado redacta en Word">Se estructura la lógica completa y los quórums en un documento tradicional.</FlowStep>
             <FlowStep num="2" title="Mapeo RES" active>El profesional identifica en qué campo específico o sección de "texto libre" insertará cada cláusula en la plataforma gubernamental.</FlowStep>
             <FlowStep num="3" title="Ingreso">Se completa el formulario y se inyectan las cláusulas en el formato admitido.</FlowStep>
             <FlowStep num="4" title="Firma (FEA)">Los socios y el abogado pueden firmar con Firma Electrónica Avanzada desde cualquier lugar, reduciendo burocracia.</FlowStep>
             <FlowStep num="5" title="Pacto Privado (Offline)" active>El contrato de accionistas que amarra la inversión y comportamientos se firma en notaría independientemente de la constitución.</FlowStep>
           </div>
        </div>
      )}

      {tab === 'caps' && (
         <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-sm">
           <h4 className="text-[11px] font-bold tracking-widest text-gray-500 uppercase mb-6">Verificadores y Límites RES</h4>
           
           <div className="space-y-0 relative border border-white/5 rounded-xl overflow-hidden bg-black/20">
            <CapRow title="Acciones ordinarias y preferentes" status="Factible (Texto libre)" color="amber" />
            <CapRow title="Acciones en reserva" status="Soportado (Campo específico)" color="emerald" />
            <CapRow title="Quórums reforzados" status="Factible (Texto libre)" color="amber" />
            <CapRow title="Pacto de accionistas" status="No aplica (Documento externo)" color="red" />
            <CapRow title="Cláusulas Drag/Tag-Along" status="Riesgoso insertar en RES" color="red" />
           </div>

           <p className="text-sm text-gray-400 mt-6 italic border-l-2 border-white/10 pl-4 py-1">
             Para opciones muy complejas, la escritura pública proporciona un manto de seguridad que a veces justifica el sobrecosto. Para vehículos, RES es óptimo.
           </p>
         </div>
      )}

    </div>
  );
}

// Helpers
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

function ResultRow({ icon, color, title, desc }: any) {
  return (
    <div className="flex gap-4 items-start pb-4 border-b border-white/5 last:border-0 last:pb-0">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${color}`}>
        {icon}
      </div>
      <div className="pt-0.5">
        <p className="text-sm font-semibold text-white mb-1">{title}</p>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function CostRow({ label, val, highlight, alert }: any) {
  return (
    <div className={`flex justify-between items-center py-2 text-sm ${highlight ? 'text-green-400 font-medium' : alert ? 'text-orange-400 font-medium' : 'text-gray-300'}`}>
      <span>{label}</span>
      <span>{val}</span>
    </div>
  );
}

function FlowStep({ num, title, children, active }: any) {
  return (
    <div className="flex gap-4 items-start">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${active ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40 relative z-10' : 'bg-white/5 text-gray-400 border border-white/10 relative z-10'}`}>
        {num}
      </div>
      <div className="pb-6 border-l border-white/10 ml-[15px] pl-[25px] -mt-[3px] w-full last:border-transparent last:pb-0">
        <span className="font-semibold text-sm text-white block pt-1.5 mb-1">{title}</span>
        <span className="text-sm text-gray-400 block">{children}</span>
      </div>
    </div>
  );
}

function CapRow({ title, status, color }: any) {
  const colors = {
    emerald: 'bg-green-500/10 text-green-400 border border-green-500/20',
    amber: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
    red: 'bg-red-500/10 text-red-400 border border-red-500/20',
  } as any;

  return (
    <div className="flex justify-between items-center p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
      <span className="text-sm font-medium text-gray-300">{title}</span>
      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wide ${colors[color]}`}>
        {status}
      </span>
    </div>
  );
}
