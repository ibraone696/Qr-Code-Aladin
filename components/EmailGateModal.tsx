
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { checkSupabaseConfig } from '../lib/supabase';

const EmailGateModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { signInWithMagicLink } = useAuth();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<{title: string, message: string} | null>(null);

  const currentOrigin = window.location.origin;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkSupabaseConfig()) {
      setError({
        title: "Configuration manquante",
        message: "Les clés API Supabase ne sont pas configurées correctement dans le fichier lib/supabase.ts."
      });
      return;
    }

    setIsLoading(true);
    
    try {
      await signInWithMagicLink(email);
      setIsSent(true);
    } catch (err: any) {
      console.error("Auth error detail:", err);
      
      const errorMessage = err.message || "";
      
      if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
        setError({
          title: "Échec de connexion au serveur",
          message: `Impossible de contacter Supabase. \n\n1. Vérifiez que votre Adblocker ne bloque pas 'supabase.co'.\n2. Assurez-vous que le projet n'est pas en pause.\n3. Vérifiez votre connexion internet.`
        });
      } else if (err.status === 429) {
        setError({
          title: "Trop de tentatives",
          message: "Veuillez patienter quelques minutes avant de demander un nouveau lien."
        });
      } else if (errorMessage.includes("redirect_uri")) {
        setError({
          title: "URL de redirection non autorisée",
          message: `L'URL actuelle (${currentOrigin}) n'est pas autorisée dans votre tableau de bord Supabase (Authentication > URL Configuration).`
        });
      } else {
        setError({
          title: "Erreur d'authentification",
          message: err.message || "Une erreur inattendue est survenue. Veuillez réessayer."
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={onClose}></div>
        <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[4rem] shadow-2xl p-16 text-center animate-in zoom-in-95 duration-500 border border-slate-100 dark:border-slate-800">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-emerald-500/20 mx-auto mb-10">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
          </div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter uppercase">Lien Envoyé !</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-12 text-lg">Consultez votre boîte mail <strong>{email}</strong> pour valider votre accès.</p>
          <button onClick={onClose} className="w-full py-6 bg-slate-100 dark:bg-slate-800 rounded-2xl text-[11px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Retour à l'accueil</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[4rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 md:p-16 overflow-hidden animate-in zoom-in-95 duration-500">
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <div className="flex justify-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-indigo-500/40 rotate-6 transform transition-transform hover:rotate-0 duration-500">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" /></svg>
            </div>
          </div>
          
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter uppercase text-center">Connexion Magique</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-12 text-center text-lg">Entrez votre email pour une connexion instantanée sans mot de passe.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@entreprise.com"
                className={`w-full px-8 py-7 rounded-[2.5rem] bg-slate-50 dark:bg-slate-800 border-2 transition-all outline-none font-bold text-xl text-slate-900 dark:text-white text-center ${error ? 'border-red-500 shadow-xl shadow-red-500/10' : 'border-slate-100 dark:border-slate-700 focus:border-indigo-500'}`}
                required
              />
            </div>
            
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 p-8 rounded-[2.5rem] border border-red-100 dark:border-red-900/30 animate-in fade-in slide-in-from-top-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold">!</span>
                  </div>
                  <div>
                    <p className="text-red-700 dark:text-red-400 text-xs font-black uppercase tracking-widest mb-2">{error.title}</p>
                    <p className="text-red-600/80 dark:text-red-400/80 text-sm font-medium whitespace-pre-line leading-relaxed">
                      {error.message}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-[0.3em] shadow-2xl shadow-indigo-500/30 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-4"
            >
              {isLoading ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                "Recevoir mon lien"
              )}
            </button>
          </form>
          
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800/50 flex flex-col items-center gap-6">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
              L'URL de redirection doit être configurée : <br/>
              <code className="text-indigo-500 mt-2 block lowercase font-mono">{currentOrigin}</code>
            </p>
            <button 
              onClick={onClose}
              className="text-[11px] font-black text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-colors px-6 py-2"
            >
              Retourner au site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailGateModal;
