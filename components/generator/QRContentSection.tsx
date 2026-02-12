
import React, { memo, useCallback, lazy, Suspense } from 'react';
import { useQRContext } from '../../context/QRContext';
import { QRType } from '../../types';
import { isValidUrl } from '../../utils/security';
import ABTestConfigurator from './ABTestConfigurator';
import TimeRedirectConfigurator from './TimeRedirectConfigurator';

const GPSConfigurator = lazy(() => import('./GPSConfigurator'));

const QRContentSection: React.FC = () => {
  const { settings, setSettings, isBatchMode, setIsBatchMode, batchInput, setBatchInput, isDynamic, setIsDynamic } = useQRContext();

  const handleUrlChange = useCallback((val: string) => {
    const sanitized = val.trim().substring(0, 2048);
    setSettings(p => ({ ...p, value: sanitized }));
  }, [setSettings]);

  const toggleBatchMode = useCallback((val: boolean) => {
    setIsBatchMode(val);
  }, [setIsBatchMode]);

  const toggleDynamic = useCallback(() => {
    setIsDynamic(!isDynamic);
  }, [isDynamic, setIsDynamic]);

  const getBatchPlaceholder = () => {
    if (settings.type === QRType.GPS) {
      return "Format GPS : Une paire par ligne\n48.8584, 2.2945\n45.7640, 4.8357\n...";
    }
    return "Un lien par ligne (max 100)...\nhttps://site1.com\nhttps://site2.com";
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-4 uppercase tracking-[0.2em]">
          <span className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl shadow-xl shadow-indigo-300 dark:shadow-none">1</span> Contenu
        </h2>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border dark:border-slate-700">
          <button onClick={() => toggleBatchMode(false)} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${!isBatchMode ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-lg' : 'text-slate-400'}`}>Unique</button>
          <button onClick={() => toggleBatchMode(true)} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${isBatchMode ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400'}`}>Masse</button>
        </div>
      </div>

      {!isBatchMode && (
        <div className="mb-10 grid grid-cols-3 sm:grid-cols-6 gap-3">
          {([QRType.URL, QRType.WIFI, QRType.CONTACT, QRType.GPS, QRType.AB_TEST, QRType.TIME_REDIRECT] as const).map(t => (
            <button 
              key={t} 
              onClick={() => setSettings(p => ({ ...p, type: t }))} 
              className={`px-2 py-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${settings.type === t ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400' : 'border-slate-50 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-400'}`}
            >
              <div className="mb-1">
                {t === QRType.GPS && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                )}
                {t === QRType.URL && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826L10.242 12m4.586 4.586l-1.102 1.101m0 0a4 4 0 105.656-5.656l-4-4a4 4 0 00-5.656 0l-1.103 1.103" /></svg>
                )}
                {t === QRType.WIFI && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a9.91 9.91 0 0114.142 0M12 4c-4.418 0-8 3.582-8 8 0 1.343.33 2.61.91 3.72M20 12c0-1.343-.33-2.61-.91-3.72" /></svg>
                )}
                {t === QRType.CONTACT && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-4 0a2 2 0 002 2h2a2 2 0 002-2M9 11h6m-6 4h6" /></svg>
                )}
                {t === QRType.AB_TEST && (
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                )}
                {t === QRType.TIME_REDIRECT && (
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                )}
              </div>
              <span className="text-[7px] font-black uppercase tracking-widest">{t.replace('_', ' ')}</span>
            </button>
          ))}
        </div>
      )}

      <div className="space-y-8">
        {!isBatchMode ? (
          <>
            {settings.type === QRType.URL && (
              <div className="space-y-2">
                <input 
                  type="url" 
                  value={settings.value} 
                  onChange={(e) => handleUrlChange(e.target.value)} 
                  placeholder="https://votre-destination.com" 
                  className={`w-full px-8 py-7 rounded-[2.5rem] border-2 dark:bg-slate-800 dark:text-white font-bold text-lg outline-none transition-all ${settings.value && !isValidUrl(settings.value) ? 'border-red-500' : 'border-slate-100 dark:border-slate-700 focus:border-indigo-500'}`} 
                  maxLength={2048}
                />
                {settings.value && !isValidUrl(settings.value) && (
                  <p className="text-red-500 text-[10px] font-bold uppercase ml-4">Format d'URL invalide (HTTPS requis)</p>
                )}
              </div>
            )}
            {settings.type === QRType.GPS && (
              <Suspense fallback={<div className="h-40 bg-slate-100 animate-pulse rounded-[2.5rem]"></div>}>
                <GPSConfigurator />
              </Suspense>
            )}
            {settings.type === QRType.AB_TEST && <ABTestConfigurator />}
            {settings.type === QRType.TIME_REDIRECT && <TimeRedirectConfigurator />}

            <div className={`flex items-center gap-4 px-8 py-4 rounded-[1.5rem] border-2 transition-all cursor-pointer shadow-lg ${isDynamic ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'}`} onClick={toggleDynamic}>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isDynamic ? 'bg-white border-white' : 'border-slate-300'}`}>
                {isDynamic && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>}
              </div>
              <span className="text-[11px] font-black uppercase tracking-widest">Tracking Dynamique Sécurisé</span>
            </div>
          </>
        ) : (
          <textarea 
            rows={8} 
            value={batchInput} 
            onChange={(e) => setBatchInput(e.target.value.substring(0, 10000))} 
            placeholder={getBatchPlaceholder()} 
            className="w-full px-10 py-8 rounded-[3rem] border-2 dark:bg-slate-800 dark:text-white font-mono text-sm outline-none focus:border-indigo-500 transition-all shadow-inner" 
          />
        )}
      </div>
    </div>
  );
};

export default memo(QRContentSection);
