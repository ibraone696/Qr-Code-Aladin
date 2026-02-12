
import React, { useEffect, useState, memo } from 'react';
import { useQRContext } from '../context/QRContext';
import { db } from '../utils/db';

interface ModellesProps {
  onNavigate: (view: 'generator') => void;
}

const TemplateCard = memo(({ t, onApply }: { t: any, onApply: (pack: any) => void }) => (
  <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] p-10 shadow-sm border border-slate-100 dark:border-slate-800 transition-all hover:scale-105 hover:shadow-2xl group">
    <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center text-4xl mb-8 group-hover:rotate-12 transition-transform">
      {t.icon}
    </div>
    <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2 uppercase tracking-tight">{t.name}</h3>
    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-10">{t.desc}</p>
    <button 
      onClick={() => onApply(t.pack)} 
      className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-indigo-200 dark:shadow-none transition-all active:scale-95"
    >
      Appliquer le Style
    </button>
  </div>
));

const Modelles: React.FC<ModellesProps> = ({ onNavigate }) => {
  const { setSettings } = useQRContext();
  const [templates, setTemplates] = useState<any[]>([]);

  useEffect(() => {
    async function loadTemplates() {
      // Tentative de lecture du cache
      const cached = await db.get('templates', 'main_list');
      if (cached) {
        setTemplates((cached as any).data);
      }

      // Simulation de fetch API (pourrait être remplacé par un vrai appel)
      const data = [
        { id: 'insta', name: 'Instagram Glow', desc: 'Dégradé vibrant & bords arrondis', icon: '📸', pack: 'instagram' },
        { id: 'corp', name: 'Corporate Trust', desc: 'Structure carrée & bleu marine professionnel', icon: '💼', pack: 'corporate' },
        { id: 'rest', name: 'Menu Gourmet', desc: 'Points arrondis & tons chauds chocolat', icon: '🍽️', pack: 'gastro' },
        { id: 'min', name: 'Minimal Zen', icon: '⚪', desc: 'Pur noir sur blanc avec larges marges', pack: 'minimal' },
        { id: 'tech', name: 'Cyber Tech', icon: '🤖', desc: 'Angles vifs & gris anthracite profond', pack: 'tech' },
        { id: 'nat', name: 'Nature Bio', icon: '🍃', desc: 'Vert forêt & points "extra-rounded"', pack: 'nature' },
      ];

      setTemplates(data);
      await db.set('templates', { id: 'main_list', data });
    }
    loadTemplates();
  }, []);

  const applyTemplate = (packName: string) => {
    const packs: Record<string, any> = {
      instagram: { fgColor: '#833ab4', dotType: 'classy-rounded', cornerType: 'extra-rounded', margin: 20 },
      minimal: { fgColor: '#000000', dotType: 'square', cornerType: 'square', margin: 40 },
      corporate: { fgColor: '#1e3a8a', dotType: 'square', cornerType: 'square', margin: 15 },
      nature: { fgColor: '#065f46', dotType: 'extra-rounded', cornerType: 'extra-rounded', margin: 25 },
      tech: { fgColor: '#0f172a', dotType: 'square', cornerType: 'square', margin: 15 },
      gastro: { fgColor: '#451a03', dotType: 'dots', cornerType: 'dot', margin: 25 }
    };
    setSettings(prev => ({ ...prev, ...packs[packName] }));
    onNavigate('generator');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-1000">
      <div className="text-center mb-24">
        <h2 className="text-6xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tighter mb-4">Bibliothèque de Styles</h2>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.5em]">Optimisé pour l'impression haute définition</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {templates.map((t) => (
          <TemplateCard key={t.id} t={t} onApply={() => applyTemplate(t.pack)} />
        ))}
      </div>
    </div>
  );
};

export default Modelles;
