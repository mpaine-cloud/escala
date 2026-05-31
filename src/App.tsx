import React, { useState } from 'react';
import Scenarios from './components/Scenarios';
import Vehicles from './components/Vehicles';
import Constitution from './components/Constitution';
import Costs from './components/Costs';
import Compliance from './components/Compliance';
import ConfigPanel from './components/ConfigPanel';
import { PlanConfig } from './types';
import { Users, Building2, FileText, Settings2, DollarSign, BookOpen, Briefcase, ShieldCheck } from 'lucide-react';
import RealProjectBuilder from './components/RealProjectBuilder';
import { Toaster } from 'sonner';

export default function App() {
  const [mainMode, setMainMode] = useState<'guide' | 'project'>('guide');
  const [activeTab, setActiveTab] = useState('scenarios');
  const [config, setConfig] = useState<PlanConfig>({
    companyAName: 'Empresa A',
    companyAPercent: 60,
    investmentAmount: 20000000,
    objectives: 'Desarrollar nueva app y abrir sucursal',
    amipgoPricing: 'A'
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-orange-500/30 selection:text-orange-200">
      <Toaster theme="dark" position="top-center" />
      {/* Immersive background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-24 relative z-10">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-gray-300 tracking-wide uppercase mb-4">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              Amipgo · Laboratorio Digital
            </div>
            <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight mb-2">
              Estructuración para el <br className="hidden sm:block" />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-200">Escalamiento Colectivo</span>
            </h1>
            <p className="text-gray-400 mt-4 text-base max-w-xl">
              Simulación de escenarios, opciones de crowdfunding equity y estructuración legal de proyectos para levantar capital y crecer.
            </p>
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
             <button onClick={() => setMainMode('guide')} className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all ${mainMode === 'guide' ? 'bg-white text-black shadow-lg' : 'bg-transparent text-gray-400 hover:text-white'}`}>
               <BookOpen size={16}/> 
               <span>Guía</span>
             </button>
             <button onClick={() => setMainMode('project')} className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all ${mainMode === 'project' ? 'bg-white text-black shadow-lg' : 'bg-transparent text-gray-400 hover:text-white'}`}>
               <Briefcase size={16}/> 
               <span>Proyecto</span>
             </button>
          </div>
        </header>

        {mainMode === 'guide' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            <ConfigPanel config={config} setConfig={setConfig} />

            <nav className="flex space-x-1 bg-white/5 p-1.5 rounded-2xl mb-8 overflow-x-auto border border-white/10 backdrop-blur-md">
              <TabButton 
                active={activeTab === 'scenarios'} 
                onClick={() => setActiveTab('scenarios')} 
                icon={<Users size={16} />} 
                label="Escenarios" 
              />
              <TabButton 
                active={activeTab === 'vehicles'} 
                onClick={() => setActiveTab('vehicles')} 
                icon={<Building2 size={16} />} 
                label="Vehículos" 
              />
              <TabButton 
                active={activeTab === 'costs'} 
                onClick={() => setActiveTab('costs')} 
                icon={<DollarSign size={16} />} 
                label="Costos" 
              />
              <TabButton 
                active={activeTab === 'constitution'} 
                onClick={() => setActiveTab('constitution')} 
                icon={<FileText size={16} />} 
                label="Constitución" 
              />
              <TabButton 
                active={activeTab === 'compliance'} 
                onClick={() => setActiveTab('compliance')} 
                icon={<ShieldCheck size={16} />} 
                label="Regulación" 
              />
            </nav>

            <main className="bg-[#111] rounded-2xl shadow-2xl border border-white/10 p-2 sm:p-8 min-h-[500px]">
              {activeTab === 'scenarios' && <Scenarios config={config} />}
              {activeTab === 'vehicles' && <Vehicles config={config} />}
              {activeTab === 'costs' && <Costs config={config} setConfig={setConfig} />}
              {activeTab === 'constitution' && <Constitution config={config} />}
              {activeTab === 'compliance' && <Compliance config={config} />}
            </main>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            <RealProjectBuilder />
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center space-x-2 px-5 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-1 ${
        active 
          ? 'bg-white/10 text-white shadow-lg border border-white/10 backdrop-blur-md' 
          : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

