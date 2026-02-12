
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  isLoading: boolean;
  signInWithMagicLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  showGate: boolean;
  setShowGate: (val: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showGate, setShowGate] = useState(false);

  useEffect(() => {
    // Vérification de la session active au chargement
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id);
      }
      setIsLoading(false);
    });

    // Écoute des changements d'état (login/logout/token refreshed)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.debug("Auth state change:", event);
      
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      
      if (currentUser) {
        fetchProfile(currentUser.id);
        setShowGate(false); // Ferme la modal si on vient de se connecter
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.warn("Profil non trouvé ou erreur:", error.message);
      }
      
      if (data) setProfile(data);
    } catch (err) {
      console.error("Erreur lors de la récupération du profil:", err);
    }
  };

  const signInWithMagicLink = async (email: string) => {
    const origin = window.location.origin;
    
    // On essaie d'envoyer le lien magique
    const { error } = await supabase.auth.signInWithOtp({ 
      email,
      options: {
        emailRedirectTo: origin,
        // On peut ajouter d'autres options ici si nécessaire
      }
    });
    
    if (error) throw error;
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      // Optionnel: rediriger vers l'accueil
      window.location.href = window.location.origin;
    } catch (err) {
      console.error("Erreur déconnexion:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, profile, isLoading, signInWithMagicLink, signOut, showGate, setShowGate 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
