
import React from 'react';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeView: 'home' | 'generator' | 'examples';
  onNavigate: (view: 'home' | 'generator' | 'examples') => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, onToggleDarkMode, activeView, onNavigate }) => {
  return (
    <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 py-4 px-6 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => onNavigate('home')}
        >
          <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
          </div>
          <h1 className="text-xl md:text-2xl font-poppins font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
            Aladin QR
          </h1>
        </div>
        
        <div className="flex items-center gap-4 md:gap-10">
          <nav className="hidden lg:flex items-center gap-8">
            {(['home', 'generator', 'examples'] as const).map((view) => (
              <button 
                key={view}
                onClick={() => onNavigate(view)}
                className={`font-black uppercase text-[10px] tracking-[0.2em] transition-all relative py-2 ${
                  activeView === view 
                  ? 'text-indigo-600 dark:text-indigo-400' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-indigo-600'
                }`}
              >
                {view === 'home' ? 'Accueil' : view === 'generator' ? 'Générateur' : 'Styles'}
                {activeView === view && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-in fade-in zoom-in duration-300"></span>
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={onToggleDarkMode} className="flex items-center justify-center w-11 h-11 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all group shadow-sm">
              {isDarkMode ? <svg className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg> : <svg className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>}
            </button>
            <button 
              onClick={() => onNavigate('generator')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg transition-all active:scale-95"
            >
              Nouveau QR
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
