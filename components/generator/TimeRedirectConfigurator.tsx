
import React from 'react';
import { useQRContext } from '../../context/QRContext';
import { TimeSlot } from '../../types';

const TimeRedirectConfigurator: React.FC = () => {
  const { timeConfig, setTimeConfig } = useQRContext();

  const addTimeSlot = () => {
    const newSlot: TimeSlot = { 
      id: Math.random().toString(36).substr(2, 9), 
      startTime: '09:00', 
      endTime: '18:00', 
      url: '', 
      label: 'Nouveau Slot ' + (timeConfig.slots.length + 1) 
    };
    setTimeConfig(prev => ({ ...prev, slots: [...prev.slots, newSlot] }));
  };

  const removeTimeSlot = (id: string) => {
    setTimeConfig(prev => ({ ...prev, slots: prev.slots.filter(s => s.id !== id) }));
  };

  const updateTimeSlot = (id: string, updates: Partial<TimeSlot>) => {
    setTimeConfig(prev => ({ ...prev, slots: prev.slots.map(s => s.id === id ? { ...s, ...updates } : s) }));
  };

  return (
    <div className="p-10 bg-slate-950 rounded-[3rem] border border-slate-800 space-y-10 animate-in zoom-in duration-500 shadow-inner">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-400 flex items-center gap-3">
           <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
           Planning de Redirection
        </h3>
        <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700">
           <span className="text-[9px] font-black text-slate-500 uppercase">FUSEAU :</span>
           <select 
             value={timeConfig.timezone} 
             onChange={(e) => setTimeConfig(p => ({...p, timezone: e.target.value}))} 
             className="bg-transparent text-white text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer"
           >
              <option value="Europe/Paris">Paris (GMT+1)</option>
              <option value="America/New_York">New York (GMT-5)</option>
              <option value="Africa/Dakar">Dakar (GMT+0)</option>
           </select>
        </div>
      </div>

      <div className="space-y-6">
        {timeConfig.slots.map((slot) => (
          <div key={slot.id} className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] relative group transition-all hover:bg-white/10">
            <button 
              onClick={() => removeTimeSlot(slot.id)} 
              className="absolute -top-3 -right-3 w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-90"
            >
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
               <div className="md:col-span-4 space-y-3">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Heures d'activité</span>
                  <div className="flex items-center gap-3">
                     <input type="time" value={slot.startTime} onChange={(e) => updateTimeSlot(slot.id, { startTime: e.target.value })} className="bg-slate-900 text-white border border-slate-700 rounded-2xl px-4 py-3 text-sm font-black shadow-inner flex-grow" />
                     <span className="text-slate-600 font-black">→</span>
                     <input type="time" value={slot.endTime} onChange={(e) => updateTimeSlot(slot.id, { endTime: e.target.value })} className="bg-slate-900 text-white border border-slate-700 rounded-2xl px-4 py-3 text-sm font-black shadow-inner flex-grow" />
                  </div>
               </div>
               <div className="md:col-span-8 space-y-3">
                  <div className="flex justify-between px-1">
                     <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">URL de destination</span>
                     <input type="text" value={slot.label} onChange={(e) => updateTimeSlot(slot.id, { label: e.target.value })} className="bg-transparent text-indigo-400 text-[9px] font-black uppercase tracking-widest text-right outline-none" />
                  </div>
                  <input type="url" value={slot.url} onChange={(e) => updateTimeSlot(slot.id, { url: e.target.value })} placeholder="https://..." className="w-full bg-slate-900 text-white border border-slate-700 rounded-[1.5rem] px-6 py-3.5 text-sm font-bold focus:border-indigo-500 transition-all shadow-inner" />
               </div>
            </div>
          </div>
        ))}
        <button 
          onClick={addTimeSlot} 
          className="w-full py-6 border-2 border-dashed border-slate-800 rounded-[2.5rem] text-[10px] font-black uppercase text-slate-600 tracking-[0.3em] hover:text-indigo-500 hover:border-indigo-500 hover:bg-indigo-500/5 transition-all"
        >
           + Ajouter une plage horaire
        </button>
        <div className="pt-8 border-t border-slate-800 space-y-4">
           <div className="flex items-center justify-between px-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Destination Hors-Plage (Fallback)</label>
           </div>
           <input 
             type="url" 
             value={timeConfig.fallbackUrl} 
             onChange={(e) => setTimeConfig(p => ({...p, fallbackUrl: e.target.value}))} 
             placeholder="URL par défaut" 
             className="w-full px-8 py-5 bg-slate-900 border-2 border-slate-800 rounded-[2.5rem] text-white font-bold text-sm focus:border-indigo-500 outline-none transition-all shadow-inner" 
           />
        </div>
      </div>
    </div>
  );
};

export default TimeRedirectConfigurator;
