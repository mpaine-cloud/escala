import React from 'react';
import { Settings2 } from 'lucide-react';
import { PlanConfig } from '../types';

interface ConfigPanelProps {
  config: PlanConfig;
  setConfig: (config: PlanConfig) => void;
}

export default function ConfigPanel({ config, setConfig }: ConfigPanelProps) {
  return (
    <div className="bg-[#111] rounded-2xl border border-white/10 p-6 sm:p-8 mb-10 shadow-2xl relative overflow-hidden">
      {/* Corner decorative element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-[50px] rounded-full" />
      
      <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8 flex items-center gap-3">
        <Settings2 size={16} className="text-orange-400" />
        Configuración del Plan
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group">
          <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-orange-400 transition-colors">Empresa Base</label>
          <input 
            type="text" 
            className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500/50 outline-none text-white transition-all"
            value={config.companyAName}
            onChange={(e) => setConfig({...config, companyAName: e.target.value})}
          />
        </div>
        <div className="group">
          <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-orange-400 transition-colors">
            Participación <span className="text-white ml-1">{config.companyAPercent}%</span>
          </label>
          <div className="h-[46px] flex items-center">
            <input 
              type="range" 
              min="1" max="99" 
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
              value={config.companyAPercent}
              onChange={(e) => setConfig({...config, companyAPercent: parseInt(e.target.value)})}
            />
          </div>
        </div>
        <div className="group">
          <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-orange-400 transition-colors">Inversión Buscada</label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-gray-500 text-sm">$</span>
            <input 
              type="text" 
              className="w-full text-sm pl-8 p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500/50 outline-none text-white transition-all font-mono"
              value={config.investmentAmount === 0 ? '' : new Intl.NumberFormat('es-CL').format(config.investmentAmount)}
              onChange={(e) => setConfig({...config, investmentAmount: parseInt(e.target.value.replace(/\D/g, ''), 10) || 0})}
            />
          </div>
        </div>
        <div className="group">
          <label className="block text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-2 group-focus-within:text-orange-400 transition-colors">Objetivos</label>
          <input 
            type="text" 
            className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500/50 outline-none text-white transition-all"
            value={config.objectives}
            onChange={(e) => setConfig({...config, objectives: e.target.value})}
          />
        </div>
      </div>
    </div>
  );
}
