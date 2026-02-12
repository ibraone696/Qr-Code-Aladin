
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { encryptData, decryptData } from '../utils/security';

interface EmailContextType {
  userEmail: string | null;
  isAuthorized: boolean;
  login: (email: string, newsletter: boolean) => Promise<void>;
  logout: () => void;
  showGate: boolean;
  setShowGate: (val: boolean) => void;
}

const EmailContext = createContext<EmailContextType | undefined>(undefined);

export const EmailProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [showGate, setShowGate] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const saved = localStorage.getItem('aladin_user_session');
      if (saved) {
        const decrypted = await decryptData(saved);
        if (decrypted && decrypted.email && decrypted.expiry > Date.now()) {
          setUserEmail(decrypted.email);
        } else {
          localStorage.removeItem('aladin_user_session');
        }
      }
    }
    checkAuth();
  }, []);

  const login = async (email: string, newsletter: boolean) => {
    // Dans une app réelle, on enverrait ceci à un endpoint d'analytics/marketing
    console.log(`User registered: ${email}, Newsletter: ${newsletter}`);
    
    const sessionData = {
      email,
      newsletter,
      expiry: Date.now() + 1000 * 60 * 60 * 24 * 7 // 7 jours
    };

    const encrypted = await encryptData(sessionData);
    localStorage.setItem('aladin_user_session', encrypted);
    setUserEmail(email);
    setShowGate(false);
  };

  const logout = () => {
    localStorage.removeItem('aladin_user_session');
    setUserEmail(null);
  };

  return (
    <EmailContext.Provider value={{ 
      userEmail, 
      isAuthorized: !!userEmail, 
      login, 
      logout,
      showGate,
      setShowGate
    }}>
      {children}
    </EmailContext.Provider>
  );
};

export const useEmailGate = () => {
  const context = useContext(EmailContext);
  if (!context) throw new Error('useEmailGate must be used within an EmailProvider');
  return context;
};
