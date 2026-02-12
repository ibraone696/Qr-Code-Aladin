
import React, { useState } from 'react';
import QRContentSection from '../components/generator/QRContentSection';
import QRDesignSection from '../components/generator/QRDesignSection';
import QRPreviewSection from '../components/generator/QRPreviewSection';
import { useQRContext } from '../context/QRContext';
import { useAuth } from '../context/AuthContext';

const LocalArchives: React.FC = () => {
  const { history, deleteHistoryItem, loadQRToGenerator, syncCloud } = useQRContext();
  const { user } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleManualSync = async () => {
    setIsSyncing(true);
    await syncCloud();
    setTimeout(() => setIsSyncing(false), 1000);
  };

  if (history.length === 0) return null;

  return (
    <div className="mt-20 animate-in fade-in duration-1000">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4 flex-grow">
          <div className="h-0.5 flex-grow bg-slate-200 dark:bg-slate-800"></div>
          <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 whitespace-nowrap">Gestionnaire de Campagnes</h3>
          <div className="h-0.5 flex-grow bg-slate-200 dark:bg-slate-800"></div>
        </div>
        
        {user && (
          <button 
            onClick={handleManualSync}
            disabled={isSyncing}
            className="ml-6 flex items-center gap-2 px-5 py-2.5 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-xl text-[9px] font-black uppercase tracking-widest border border-indigo-100 dark:border-slate-700 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
          >
            <svg className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            {isSyncing ? 'Synchronisation...' : 'Sync Cloud'}
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {history.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-[2.5rem] flex items-center justify-between group hover:border-indigo-500/50 transition-all shadow-sm relative overflow-hidden">
            {item.cloud_id && (
              <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center bg-indigo-600/10 text-indigo-600 rounded-bl-xl" title="Sauvegardé sur le Cloud">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 13H5.5z" /></svg>
              </div>
            )}
            
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.mode === 'Batch' ? 'bg-purple-100 text-purple-600' : 'bg-indigo-100 text-indigo-600'}`}>
                  {item.mode}
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                {item.mode === 'Batch' ? `${item.count} codes générés` : (item.value?.replace('https://', '') || 'QR Code')}
              </p>
              <span className="text-[8px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest">{item.type}</span>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => loadQRToGenerator(item)}
                title="Modifier ce QR Code"
                className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </button>
              <button 
                onClick={() => deleteHistoryItem(item.id)}
                title="Supprimer définitivement"
                className="p-3 bg-slate-50 dark:bg-slate-800 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VisitorIdentity: React.FC = () => {
  const { visitor, updateVisitor } = useQRContext();
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(!visitor.email && !user);
  const [tempEmail, setTempEmail] = useState(visitor.email);
  const [tempName, setTempName] = useState(visitor.name);

  const handleSave = () => {
    updateVisitor({ email: tempEmail, name: tempName });
    setIsEditing(false);
  };

  if (user) return null; // L'identité Cloud prend le dessus

  return (
    <div className="mb-12 bg-indigo-600 rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-indigo-300 dark:shadow-none animate-in slide-in-from-top-4 duration-700">
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl">
          🧙‍♂️
        </div>
        <div>
          <h3 className="text-lg font-black uppercase tracking-tight">Espace Créateur Aladin</h3>
          <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Identité locale uniquement</p>
        </div>
      </div>
      
      {isEditing ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <input 
            type="email" 
            placeholder="Votre email professionnel" 
            value={tempEmail}
            onChange={(e) => setTempEmail(e.target.value)}
            className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-xs font-bold placeholder:text-white/40 outline-none focus:bg-white/20 transition-all w-full sm:w-48"
          />
          <button 
            onClick={handleSave}
            className="px-8 py-3 bg-white text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 w-full sm:w-auto"
          >
            Valider l'identité
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">Visiteur identifié</p>
            <p className="text-sm font-black">{visitor.email || 'Anonyme'}</p>
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </button>
        </div>
      )}
    </div>
  );
};

const GeneratorView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in slide-in-from-bottom-4 duration-700">
      <VisitorIdentity />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-10">
          <QRContentSection />
          <QRDesignSection />
          <LocalArchives />
        </div>
        <div className="lg:col-span-5">
          <QRPreviewSection />
        </div>
      </div>
    </div>
  );
};

export default GeneratorView;
