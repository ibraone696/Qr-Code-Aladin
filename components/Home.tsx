
import React from 'react';

interface HomeProps {
  onStart: () => void;
  onExploreTemplates: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart, onExploreTemplates }) => {
  return (
    <div className="animate-in fade-in duration-1000 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 dark:opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500 rounded-full blur-[140px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 mb-10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">Génération sécurisée & Intelligence Artificielle</span>
          </div>

          <h1 className="text-6xl md:text-9xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-[0.85]">
            Le Génie de vos <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] animate-gradient-x">QR Codes Pro.</span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-16">
            L'outil de référence pour les entreprises exigeantes. Tracking dynamique, redirection temporelle intelligente et qualité d'impression Ultra-HD.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-24">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-16 py-7 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-widest shadow-2xl shadow-indigo-300 dark:shadow-none transition-all active:scale-95 flex items-center justify-center gap-4"
            >
              Créer mon QR Code
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
            <button 
              onClick={onExploreTemplates}
              className="w-full sm:w-auto px-16 py-7 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-100 dark:border-slate-800 rounded-[2.5rem] font-black uppercase text-sm tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95"
            >
              Explorer les Modèles
            </button>
          </div>

          {/* Social Proof Strip */}
          <div className="pt-20 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-12">Ils font confiance à Aladin</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 dark:opacity-20 grayscale hover:grayscale-0 transition-all">
              <span className="text-2xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase">RESTAUR'O</span>
              <span className="text-2xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase">TECH.START</span>
              <span className="text-2xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase">IMMO.GLOBAL</span>
              <span className="text-2xl font-black italic tracking-tighter text-slate-900 dark:text-white uppercase">EVENT.PRO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-40 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="relative order-2 lg:order-1">
               <div className="absolute inset-0 bg-indigo-600/10 rounded-[5rem] blur-3xl transform -rotate-6"></div>
               <div className="relative bg-slate-900 rounded-[4rem] p-12 border border-slate-800 shadow-3xl">
                  <div className="space-y-8">
                    {[
                      { l: 'Tracking', v: '84%', c: 'bg-indigo-500' },
                      { l: 'Conversion', v: '62%', c: 'bg-purple-500' },
                      { l: 'Security', v: '100%', c: 'bg-emerald-500' }
                    ].map((bar, i) => (
                      <div key={i} className="space-y-3">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                          <span>{bar.l}</span>
                          <span className="text-white">{bar.v}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                          <div className={`${bar.c} h-full rounded-full transition-all duration-1000`} style={{ width: bar.v }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-12 pt-12 border-t border-slate-800">
                    <p className="text-slate-400 text-sm leading-relaxed italic">
                      "Depuis que nous utilisons Aladin, notre taux de lecture des menus numériques a augmenté de 40% grâce aux designs personnalisés."
                    </p>
                    <p className="text-[10px] font-black text-indigo-400 uppercase mt-4">Chef Marc L. - Bistro Gourmand</p>
                  </div>
               </div>
            </div>
            <div className="order-1 lg:order-2 space-y-10">
              <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-indigo-600">Performance & Analytics</h2>
              <h3 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter leading-tight">
                Ne vous contentez pas d'un lien statique. <span className="text-indigo-600">Pilotez votre audience.</span>
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                Nos QR Codes dynamiques vous permettent de changer de destination sans jamais changer vos supports imprimés. Idéal pour les menus hebdomadaires, les campagnes saisonnières ou les promotions flash.
              </p>
              <ul className="space-y-6">
                {[
                  "Identifiant opaque et sécurisé pour vos URLs",
                  "Redirection en temps réel (zéro latence)",
                  "Analyse géographique et device des scans",
                  "Export haute définition 2048px inclus"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-900 dark:text-slate-200 font-bold">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Secteurs d'activité (Use-cases) */}
      <section className="py-40 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-indigo-600">Cas d'Utilisation</h2>
            <h3 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Conçu pour chaque métier.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Restauration",
                desc: "Gérez vos menus avec la redirection temporelle. Le menu du midi devient celui du soir à 18h précises.",
                icon: "🍽️",
                tag: "TIME-REDIRECT"
              },
              {
                title: "Immobilier",
                desc: "Affichez des visites 3D sur vos panneaux. Suivez l'intérêt de chaque quartier en temps réel.",
                icon: "🏠",
                tag: "DYNAMIC"
              },
              {
                title: "Commerce & Retail",
                desc: "Lancez des tests A/B sur vos promos. Découvrez quelle offre convertit le mieux avant le grand déploiement.",
                icon: "🛍️",
                tag: "A/B TESTING"
              }
            ].map((uc, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] border border-slate-100 dark:border-slate-800 transition-all hover:scale-105 hover:shadow-2xl">
                <span className="text-5xl mb-8 block">{uc.icon}</span>
                <span className="inline-block px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-[9px] font-black uppercase tracking-widest rounded-full mb-6">{uc.tag}</span>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">{uc.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-6">
           <div className="text-center mb-24">
             <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-indigo-600 mb-6">Foire aux questions</h2>
             <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Tout ce que vous devez savoir.</h3>
           </div>

           <div className="space-y-8">
             {[
               { q: "Quelle est la durée de vie de mes QR Codes ?", a: "Chez Aladin, vos QR Codes n'expirent jamais. Tant que vous gardez votre compte actif, vos liens restent opérationnels." },
               { q: "Puis-je changer le logo après l'impression ?", a: "Si vous utilisez un QR Code dynamique, vous pouvez changer l'URL de destination, mais le design visuel du code lui-même est fixé lors de l'impression." },
               { q: "Comment fonctionne la sécurité Gemini IA ?", a: "Notre moteur d'IA analyse chaque URL entrée pour vérifier qu'elle ne contient pas de phishing ou de scripts malveillants avant de vous autoriser à générer le code." },
               { q: "Quelle résolution pour l'impression grand format ?", a: "Nous recommandons nos formats SVG ou EPS, qui sont vectoriels et peuvent être agrandis sans perte de qualité pour des affiches de 4x3m." }
             ].map((faq, i) => (
               <div key={i} className="p-10 bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
                 <h4 className="text-lg font-black text-slate-900 dark:text-white mb-4 flex items-start gap-4 uppercase tracking-tight">
                    <span className="text-indigo-600">Q.</span>
                    {faq.q}
                 </h4>
                 <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed pl-10 font-medium">{faq.a}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-40">
        <div className="max-w-5xl mx-auto px-6">
           <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[5rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-3xl">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none uppercase">Prenez de l'avance.</h3>
                <p className="text-xl opacity-90 mb-16 max-w-2xl mx-auto font-medium">Rejoignez des milliers d'entreprises qui utilisent Aladin pour transformer leurs supports physiques en points de vente digitaux.</p>
                <button 
                  onClick={onStart}
                  className="px-16 py-8 bg-white text-indigo-600 hover:bg-slate-50 rounded-full font-black uppercase text-sm tracking-[0.3em] shadow-2xl transition-all active:scale-95"
                >
                  Démarrer Gratuitement
                </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
