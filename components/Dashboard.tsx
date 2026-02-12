
import React, { useMemo, useState, memo } from 'react';
import { useQRContext } from '../context/QRContext';
import { qrService } from '../services/qrService';

const KPIBlock = memo(({ label, value, color }: { label: string, value: string | number, color: string }) => (
  <div className="bg-white dark:bg-slate-900 p-10 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{label}</p>
    <p className={`text-4xl font-black ${color} tracking-tighter`}>{value}</p>
  </div>
));

const QRItem = memo(({ qr, onSimulate, onDelete }: { qr: any, onSimulate: (id: string) => void, onDelete: (id: string) => void }) => (
  <div className="p-10 rounded-[3rem] border border-slate-50 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-indigo-500/30 transition-all group">
    <div className="flex items-center justify-between mb-10">
      <div>
        <p className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">{qr.name}</p>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{qr.type} • {new Date(qr.created_at).toLocaleDateString()}</p>
      </div>
      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onSimulate(qr.id)} className="px-6 py-3 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-2xl text-[10px] font-black uppercase">Simuler Scan</button>
        <button onClick={() => onDelete(qr.id)} className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>
    </div>
    <div className="flex items-end justify-between">
      <p className="text-3xl font-black text-indigo-600 tracking-tighter">{qr.scans?.[0]?.count || 0} <span className="text-xs uppercase text-slate-400 ml-1">Scans</span></p>
      {qr.is_dynamic && <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase tracking-widest rounded-full">Actif Cloud</span>}
    </div>
  </div>
));

const Dashboard: React.FC = () => {
  const { history, syncHistory } = useQRContext();
  const [visibleCount, setVisibleCount] = useState(20);

  const stats = useMemo(() => {
    const totalScans = history.reduce((acc, qr) => acc + (qr.scans?.[0]?.count || 0), 0);
    return {
      totalScans,
      activeCodes: history.length,
      conversionRate: history.length ? Math.round((totalScans / history.length) * 10) / 10 : 0,
      storage: "98%"
    };
  }, [history]);

  const onSimulateScan = async (qrId: string) => {
    const countries = ['France', 'Sénégal', 'USA', 'Belgique', 'Canada', 'Maroc', 'Suisse'];
    await qrService.recordScan(qrId, {
      country: countries[Math.floor(Math.random() * countries.length)],
      device: 'iOS',
      browser: 'Mobile Safari',
    });
    syncHistory();
  };

  const onDeleteQR = async (qrId: string) => {
    if (window.confirm("Supprimer définitivement ce QR Code du Cloud ?")) {
      await qrService.deleteQRCode(qrId);
      syncHistory();
    }
  };

  if (history.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-40 text-center animate-in fade-in duration-700">
        <div className="w-32 h-32 bg-slate-100 dark:bg-slate-900 rounded-[3rem] flex items-center justify-center mx-auto mb-10">
           <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
        </div>
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 mb-4 uppercase tracking-tighter">Votre Cloud est vide</h2>
        <p className="text-slate-400 max-w-sm mx-auto font-medium">Générez vos premiers QR codes pour voir vos statistiques s'afficher en temps réel.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-20">
        <h2 className="text-5xl font-black text-slate-800 dark:text-slate-100 font-poppins tracking-tighter uppercase mb-2">Cloud Analytics</h2>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">Synchronisé avec votre compte Aladin</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        <KPIBlock label="Total Scans" value={stats.totalScans.toLocaleString()} color="text-indigo-600" />
        <KPIBlock label="Campagnes" value={stats.activeCodes} color="text-purple-600" />
        <KPIBlock label="Moy. / Code" value={stats.conversionRate} color="text-emerald-500" />
        <KPIBlock label="Fiabilité" value={stats.storage} color="text-amber-500" />
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">Vos QR Codes ({history.length})</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {history.slice(0, visibleCount).map((qr) => (
            <QRItem key={qr.id} qr={qr} onSimulate={onSimulateScan} onDelete={onDeleteQR} />
          ))}
        </div>

        {history.length > visibleCount && (
          <div className="pt-12 text-center">
             <button onClick={() => setVisibleCount(p => p + 20)} className="px-12 py-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] text-indigo-600 shadow-sm">Charger plus</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
