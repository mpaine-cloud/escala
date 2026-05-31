import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { PlanConfig } from '../types';

export default function Costs({ config, setConfig }: { config: PlanConfig, setConfig: (config: PlanConfig) => void }) {
  const formatCLP = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(val);
  };

  const crowdfundingComission = config.investmentAmount * 0.06;
  const crowdfundingTotal = crowdfundingComission + 2000000;

  const amipgoFixed = 600000;
  const amipgoPercentValor = config.investmentAmount * 0.03;
  const amipgoTotal = amipgoFixed + amipgoPercentValor;

  return (
    <div className="animate-in fade-in duration-300">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-sm mb-6">
        <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-3">
          <div className="bg-green-500/20 p-2 rounded-full text-green-400">
            <DollarSign size={20} />
          </div>
          Comparación de Costos por Escenario de Inversión
        </h3>
        
        <p className="text-sm text-gray-400 mb-8 max-w-3xl leading-relaxed">
          Esta comparativa evalúa los costos transaccionales, legales y de levantamiento de capital según la vía elegida para estructurar la inversión de <strong className="text-white bg-white/10 px-2 py-0.5 rounded">{formatCLP(config.investmentAmount)}</strong>.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Escenarios 1, 2, 3 (Notaría) */}
          <div className="bg-black/20 border border-white/10 rounded-xl p-6 hover:bg-black/40 transition-colors">
            <h5 className="font-semibold tracking-wide text-white mb-3 block border-b border-white/10 pb-3">Inversión Directa (Tradicional)</h5>
            <p className="text-xs text-gray-500 mb-4 h-8">Escenarios 1, 2 y 3 usando Notaría clásica para escrituras.</p>
            <div className="space-y-3 mt-2">
              <CostRow label="Honorarios abogado" val="$300k – $800k" />
              <CostRow label="Notaría y Conservador" val="$290k – $700k" />
              <CostRow label="Pacto Accionistas" val="$50k – $100k" />
              <div className="py-2 border-y border-white/5">
                <span className="block text-xs text-orange-400 font-semibold mb-1">Gestión amipGO</span>
                <CostRow label="Tarifa Fija" val={formatCLP(amipgoFixed)} alert />
                <CostRow label="Tarifa de Éxito (3%)" val={formatCLP(amipgoPercentValor)} alert />
                <CostRow label="Total Gestión" val={`${formatCLP(amipgoTotal)}`} alert />
              </div>
              <div className="pt-4 mt-4 border-t border-white/10 font-medium text-white flex justify-between">
                <span>Total transaccional</span>
                <span className="text-base tracking-tight font-semibold">{formatCLP(640000 + amipgoTotal)} – {formatCLP(1600000 + amipgoTotal)}</span>
              </div>
            </div>
          </div>

          {/* Escenarios 1, 2, 3 (RES) */}
          <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-6 relative overflow-hidden group hover:border-green-500/30 transition-colors">
            <div className="absolute top-0 right-0 bg-green-500 text-black text-[10px] uppercase font-bold py-1.5 px-3 rounded-bl-xl shadow-sm">Optimizado</div>
            <h5 className="font-semibold tracking-wide text-green-300 mb-3 block border-b border-green-500/20 pb-3">Inversión Directa (Vía RES)</h5>
            <p className="text-xs text-green-500/60 mb-4 h-8">Escenarios 1, 2, 3 y Vehículos vía Empresa en 1 Día.</p>
            <div className="space-y-3 mt-2">
              <CostRow label="Honorarios abogado" val="$300k – $800k" />
              <CostRow label="Notaría y Conservador" val="$0" highlight />
              <CostRow label="Firmas FEA / Pacto" val="$51k – $115k" />
              <div className="py-2 border-y border-white/5">
                <span className="block text-xs text-orange-400 font-semibold mb-1">Gestión amipGO</span>
                <CostRow label="Tarifa Fija" val={formatCLP(amipgoFixed)} alert />
                <CostRow label="Tarifa de Éxito (3%)" val={formatCLP(amipgoPercentValor)} alert />
                <CostRow label="Total Gestión" val={`${formatCLP(amipgoTotal)}`} alert />
              </div>
              <div className="pt-4 mt-4 border-t border-green-500/20 font-medium text-green-400 flex justify-between">
                <span>Total transaccional</span>
                <span className="text-base tracking-tight font-semibold">{formatCLP(351000 + amipgoTotal)} – {formatCLP(915000 + amipgoTotal)}</span>
              </div>
            </div>
          </div>

          {/* Crowdfunding */}
          <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-6 hover:bg-purple-500/10 transition-colors">
            <h5 className="font-semibold tracking-wide text-purple-300 mb-3 block border-b border-purple-500/20 pb-3">Vía Crowdfunding (Esc. 4)</h5>
            <p className="text-xs text-purple-500/60 mb-4 h-8">Plataforma regulada por CMF, emisión masiva.</p>
            <div className="space-y-3 mt-2">
              <CostRow label="Due Diligence Legal" val="$1.5M – $3.0M" />
              <CostRow label="Comisión Éxito (6%)" val={`~${formatCLP(crowdfundingComission)}`} alert />
              <CostRow label="Vehículo Sindicado" val="$500.000 – $1M" />
              <CostRow label="Fee Admin Anual" val="1% - 2%" alert />
              <div className="pt-4 mt-4 border-t border-purple-500/20 font-medium text-purple-300 flex justify-between">
                <span>Costos Iniciales Mín.</span>
                <span className="text-base tracking-tight font-semibold">{formatCLP(1500000 + crowdfundingTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-orange-500/10 border border-orange-500/20 rounded-xl p-6">
          <h4 className="text-sm font-semibold text-orange-400 mb-3 tracking-wide uppercase">Detalle: Gestión amipGO</h4>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            amipGO funciona como un <strong className="text-orange-200">Software as a Service (SaaS) legal y corporativo</strong>, facilitando y automatizando todo el proceso de estructuración de la inversión. A diferencia del rol tradicional de un abogado o banco de inversión, amipGO cobra en un formato dividido:
          </p>
          <ul className="text-sm text-gray-400 space-y-3 list-disc pl-5">
            <li>
              <strong className="text-gray-200">Tarifa Fija ({formatCLP(amipgoFixed)}):</strong> Cubre el uso de la plataforma para crear borradores de pactos de accionistas, configurar vehículos de inversión tipo SpA, validación de identidades (KYC inicial) y emisión de los documentos en formato digital (Firmas Electrónicas Avanzadas).
            </li>
            <li>
              <strong className="text-gray-200">Tarifa de Éxito (3% sobre {formatCLP(config.investmentAmount)}):</strong> Esta comisión se devenga únicamente cuando la inversión y el levantamiento de capital se cierran exitosamente, alineando los intereses de la plataforma con el objetivo del emprendedor de conseguir el financiamiento.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CostRow({ label, val, highlight, alert }: any) {
  return (
    <div className={`flex justify-between items-center py-1.5 text-sm ${highlight ? 'text-green-400 font-medium' : alert ? 'text-orange-400 font-medium' : 'text-gray-400'}`}>
      <span>{label}</span>
      <span className={highlight || alert ? 'font-semibold' : 'text-gray-300'}>{val}</span>
    </div>
  );
}
