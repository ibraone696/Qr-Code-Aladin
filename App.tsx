
import React, { useState, lazy, Suspense, useCallback } from 'react';
import { QRProvider } from './context/QRContext';
import { AuthProvider } from './context/AuthContext';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Home from './components/Home';

const GeneratorView = lazy(() => import('./views/GeneratorView'));
const Modelles = lazy(() => import('./components/Modelles'));

const LoadingFallback = () => (
  <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh]">
    <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    <p className="mt-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Aladin prépare vos outils...</p>
  </div>
);

type ViewState = 'home' | 'generator' | 'examples';

const AppContent: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [view, setView] = useState<ViewState>('home');

  const navigateTo = useCallback((targetView: ViewState) => {
    setView(targetView);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      <Header 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={toggleTheme} 
        activeView={view === 'generator' ? 'generator' : view === 'examples' ? 'examples' : 'home'} 
        onNavigate={(v) => navigateTo(v as ViewState)} 
      />
      
      <main className="flex-grow">
        <Suspense fallback={<LoadingFallback />}>
          {view === 'home' && (
            <Home 
              onStart={() => navigateTo('generator')} 
              onExploreTemplates={() => navigateTo('examples')} 
            />
          )}
          {view === 'generator' && <GeneratorView />}
          {view === 'examples' && <Modelles onNavigate={navigateTo} />}
        </Suspense>
      </main>

      <footer className="py-24 text-center border-t border-slate-100 dark:border-slate-800">
        <div className="flex justify-center gap-8 mb-8 opacity-40">
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Privé</span>
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sans Cookie</span>
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ultra HD</span>
        </div>
        <p className="text-slate-300 dark:text-slate-600 text-[11px] font-black uppercase tracking-[0.6em]">
          Aladin QR CODE &bull; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <AuthProvider>
    <QRProvider>
      <AppContent />
    </QRProvider>
  </AuthProvider>
);

export default App;
