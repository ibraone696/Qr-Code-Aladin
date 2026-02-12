
import React, { memo } from 'react';
import { useQRGenerator } from '../../hooks/useQRGenerator';
import { useQRContext } from '../../context/QRContext';

const QRPreviewSection: React.FC = () => {
  const { qrRef, isUpdating, isBatchGenerating, batchProgress, handleDownload, buttonText } = useQRGenerator();
  const { editingId, cancelEdit } = useQRContext();

  return (
    <div className="lg:sticky lg:top-28 h-fit">
      <div className="bg-white dark:bg-slate-900 rounded-[4rem] shadow-2xl border dark:border-slate-800 p-12 flex flex-col items-center border-b-[20px] border-b-indigo-600 transition-all hover:scale-[1.01]">
        
        {editingId && (
          <div className="w-full mb-6 bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between">
            <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest">Mode Édition Actif</span>
            <button onClick={cancelEdit} className="text-[9px] font-black text-slate-400 hover:text-red-500 uppercase tracking-widest">Annuler</button>
          </div>
        )}

        <div className={`p-12 bg-white rounded-[3.5rem] shadow-inner mb-12 relative overflow-hidden flex items-center justify-center border border-slate-50 ${isUpdating ? 'animate-rebuild' : ''}`}>
          <div ref={qrRef} className="z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"></div>
        </div>

        {isBatchGenerating && (
          <div className="w-full mb-8 animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-3">
               <span>Génération en masse</span>
               <span>{batchProgress}%</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-indigo-600 transition-all duration-300 ease-out" 
                 style={{ width: `${batchProgress}%` }}
               ></div>
            </div>
          </div>
        )}
        
        <div className="w-full space-y-5">
          <button 
            onClick={() => handleDownload('png')} 
            disabled={isBatchGenerating} 
            className={`w-full py-9 text-white rounded-[2.5rem] font-black text-xl md:text-2xl lg:text-3xl uppercase shadow-2xl transition-all active:scale-95 ${isBatchGenerating ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {buttonText}
          </button>
          
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => handleDownload('svg')} disabled={isBatchGenerating} className="w-full py-5 bg-slate-900 text-indigo-400 border border-indigo-500/30 rounded-3xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50">SVG Vectoriel</button>
            <button onClick={() => handleDownload('pdf')} disabled={isBatchGenerating} className="w-full py-5 bg-slate-900 text-purple-400 border border-purple-500/30 rounded-3xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50">Format PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(QRPreviewSection);
