
import React from 'react';
import { useQRContext } from '../../context/QRContext';

const ABTestConfigurator: React.FC = () => {
  const { abConfig, setAbConfig } = useQRContext();

  return (
    <div className="p-10 bg-slate-900 rounded-[2.5rem] border border-slate-800 space-y-10 animate-in zoom-in duration-500 shadow-xl">
      <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-indigo-400">A/B Testing Marketing</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Variante A ({abConfig.weightA}%)</label>
          <input 
            type="url" 
            value={abConfig.urlA} 
            onChange={(e) => setAbConfig(p => ({...p, urlA: e.target.value}))} 
            className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl text-white font-bold text-sm focus:border-indigo-500 outline-none transition-all shadow-inner" 
          />
        </div>
        <div className="space-y-4">
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Variante B ({100 - abConfig.weightA}%)</label>
          <input 
            type="url" 
            value={abConfig.urlB} 
            onChange={(e) => setAbConfig(p => ({...p, urlB: e.target.value}))} 
            className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl text-white font-bold text-sm focus:border-purple-500 outline-none transition-all shadow-inner" 
          />
        </div>
      </div>
      <div className="px-4">
         <input 
            type="range" 
            min="0" 
            max="100" 
            value={abConfig.weightA} 
            onChange={(e) => setAbConfig(p => ({...p, weightA: parseInt(e.target.value)}))} 
            className="w-full accent-indigo-500 h-2 bg-slate-800 rounded-full appearance-none cursor-pointer" 
         />
         <div className="flex justify-between mt-4 text-[9px] font-black uppercase tracking-widest text-slate-500">
            <span>Force A</span>
            <span>Force B</span>
         </div>
      </div>
    </div>
  );
};

export default ABTestConfigurator;
