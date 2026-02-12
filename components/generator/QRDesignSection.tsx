
import React, { useRef } from 'react';
import { useQRContext } from '../../context/QRContext';

const QRDesignSection: React.FC = () => {
  const { settings, setSettings, logo, setLogo, setLogoSize } = useQRContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const applyThematicPack = (pack: 'instagram' | 'minimal' | 'corporate' | 'nature' | 'tech' | 'gastro') => {
    const packs = {
      instagram: { fgColor: '#833ab4', dotType: 'classy-rounded' as const, cornerType: 'extra-rounded' as const, margin: 20 },
      minimal: { fgColor: '#000000', dotType: 'square' as const, cornerType: 'square' as const, margin: 40 },
      corporate: { fgColor: '#1e3a8a', dotType: 'square' as const, cornerType: 'square' as const, margin: 15 },
      nature: { fgColor: '#065f46', dotType: 'classy-rounded' as const, cornerType: 'extra-rounded' as const, margin: 25 },
      tech: { fgColor: '#0f172a', dotType: 'square' as const, cornerType: 'square' as const, margin: 15 },
      gastro: { fgColor: '#451a03', dotType: 'dots' as const, cornerType: 'dot' as const, margin: 25 }
    };
    setSettings(prev => ({ ...prev, ...packs[pack] }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setLogo(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-10">
      <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-10 flex items-center gap-4 uppercase tracking-[0.2em]">
        <span className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl shadow-xl shadow-indigo-300 dark:shadow-none">2</span> Design & Styles
      </h2>

      <div className="mb-14">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 ml-2">Templates 1-Clic</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {(['instagram', 'minimal', 'corporate', 'nature', 'tech'] as const).map(p => (
            <button key={p} onClick={() => applyThematicPack(p)} className="group p-5 rounded-[2rem] border-2 border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20 hover:border-indigo-500 transition-all text-center">
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-900 dark:text-white">{p}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-10">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-6">Logo de Marque</label>
            {!logo ? (
              <button onClick={() => fileInputRef.current?.click()} className="w-full py-6 border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-[2rem] text-[10px] font-black uppercase text-slate-400 hover:border-indigo-400 hover:text-indigo-600 transition-all bg-white dark:bg-slate-900">Import Image</button>
            ) : (
              <div className="flex items-center gap-6">
                <img src={logo} className="w-16 h-16 rounded-2xl object-contain bg-white p-2 border shadow-xl" alt="Logo" />
                <button onClick={() => setLogo(null)} className="text-[10px] font-black text-red-500 uppercase tracking-widest">Retirer</button>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
          </div>
          <div className="space-y-5">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex justify-between">Couleur <span>{settings.fgColor}</span></label>
            <input type="color" value={settings.fgColor} onChange={(e) => setSettings(p => ({...p, fgColor: e.target.value}))} className="w-full h-16 rounded-[1.5rem] cursor-pointer border-none p-1 bg-white dark:bg-slate-800 shadow-xl" />
          </div>
        </div>
        <div className="space-y-10">
          <div className="space-y-5">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Type de Point</label>
            <div className="grid grid-cols-2 gap-3">
              {['square', 'dots', 'rounded', 'extra-rounded', 'classy'].map(s => (
                <button key={s} onClick={() => setSettings(p => ({ ...p, dotType: s as any }))} className={`py-4 rounded-2xl text-[10px] font-black uppercase border-2 transition-all ${settings.dotType === s ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 text-slate-400 dark:bg-slate-800 dark:border-slate-700'}`}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRDesignSection;
