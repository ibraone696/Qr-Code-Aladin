
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { QRSettings, QRType, WiFiConfig, ContactConfig, ABTestConfig, TimeRedirectConfig, GPSConfig } from '../types';
import { db } from '../utils/db';
import { qrService } from '../services/qrService';
import { useAuth } from './AuthContext';

interface VisitorInfo {
  email: string;
  name: string;
}

interface QRContextType {
  settings: QRSettings;
  setSettings: React.Dispatch<React.SetStateAction<QRSettings>>;
  wifiConfig: WiFiConfig;
  setWifiConfig: React.Dispatch<React.SetStateAction<WiFiConfig>>;
  contactConfig: ContactConfig;
  setContactConfig: React.Dispatch<React.SetStateAction<ContactConfig>>;
  gpsConfig: GPSConfig;
  setGpsConfig: React.Dispatch<React.SetStateAction<GPSConfig>>;
  abConfig: ABTestConfig;
  setAbConfig: React.Dispatch<React.SetStateAction<ABTestConfig>>;
  timeConfig: TimeRedirectConfig;
  setTimeConfig: React.Dispatch<React.SetStateAction<TimeRedirectConfig>>;
  logo: string | null;
  setLogo: (logo: string | null) => void;
  logoSize: number;
  setLogoSize: (size: number) => void;
  isDynamic: boolean;
  setIsDynamic: (val: boolean) => void;
  isBatchMode: boolean;
  setIsBatchMode: (val: boolean) => void;
  batchInput: string;
  setBatchInput: (val: string) => void;
  history: any[];
  saveToHistory: (qrData: any) => Promise<void>;
  visitor: VisitorInfo;
  updateVisitor: (info: VisitorInfo) => Promise<void>;
  loadHistory: () => Promise<void>;
  deleteHistoryItem: (id: string) => Promise<void>;
  loadQRToGenerator: (qrItem: any) => void;
  syncCloud: () => Promise<void>;
  editingId: string | null;
  cancelEdit: () => void;
}

const QRContext = createContext<QRContextType | undefined>(undefined);

export const QRProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  const [settings, setSettings] = useState<QRSettings>({
    value: 'https://aladin-qrcode.com',
    size: 2048,
    fgColor: '#6366f1',
    fgOpacity: 1,
    bgColor: '#ffffff',
    bgOpacity: 1,
    fgGradient: { enabled: false, type: 'linear', color2: '#a855f7', rotation: 0 },
    bgGradient: { enabled: false, type: 'linear', color2: '#f3f4f6', rotation: 0 },
    level: 'H',
    margin: 20,
    type: QRType.URL,
    dotType: 'extra-rounded',
    cornerType: 'extra-rounded'
  });

  const [wifiConfig, setWifiConfig] = useState<WiFiConfig>({ ssid: '', password: '', encryption: 'WPA' });
  const [contactConfig, setContactConfig] = useState<ContactConfig>({ name: '', phone: '', email: '' });
  const [gpsConfig, setGpsConfig] = useState<GPSConfig>({ latitude: '', longitude: '' });
  const [abConfig, setAbConfig] = useState<ABTestConfig>({ urlA: '', urlB: '', weightA: 50 });
  const [timeConfig, setTimeConfig] = useState<TimeRedirectConfig>({ slots: [], timezone: 'Europe/Paris', fallbackUrl: '' });
  const [logo, setLogo] = useState<string | null>(null);
  const [logoSize, setLogoSize] = useState(0.35);
  const [isDynamic, setIsDynamic] = useState(false);
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [batchInput, setBatchInput] = useState('');
  const [history, setHistory] = useState<any[]>([]);
  const [visitor, setVisitor] = useState<VisitorInfo>({ email: '', name: '' });
  const [editingId, setEditingId] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    const savedHistory = await db.getAll('history');
    setHistory(savedHistory.sort((a, b) => b.timestamp - a.timestamp));
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setSettings(prev => ({ ...prev, value: 'https://aladin-qrcode.com' }));
    setIsDynamic(false);
  }, []);

  const saveToHistory = async (qrData: any) => {
    if (editingId) {
      // MODE MISE À JOUR
      const existing = await db.get('history', editingId) as any;
      const updatedEntry = {
        ...existing,
        ...qrData,
        timestamp: Date.now()
      };
      
      await db.set('history', updatedEntry);
      
      if (user && existing.cloud_id) {
        await qrService.updateQRCode(existing.cloud_id, {
          settings: qrData.settings,
          type: qrData.type,
          metadata: { 
            ...existing.metadata,
            mode: qrData.mode,
            input: qrData.input,
            count: qrData.count
          }
        });
      }
      setEditingId(null);
    } else {
      // MODE CRÉATION
      const newEntry = {
        ...qrData,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        visitorEmail: visitor.email
      };
      await db.set('history', newEntry);
      if (user) await qrService.syncLocalToCloud(user.id, newEntry);
    }
    
    await loadHistory();
  };

  const loadQRToGenerator = useCallback((qrItem: any) => {
    setEditingId(qrItem.id);
    setSettings(qrItem.settings);
    setIsDynamic(qrItem.settings.value?.includes('aladin-qr.io') || false);
    
    if (qrItem.mode === 'Batch') {
      setIsBatchMode(true);
      setBatchInput(qrItem.input || '');
    } else {
      setIsBatchMode(false);
      const val = qrItem.value || '';
      if (qrItem.type === QRType.WIFI) {
        const ssid = val.match(/S:([^;]+)/)?.[1] || '';
        const encryption = val.match(/T:([^;]+)/)?.[1] || 'WPA';
        const password = val.match(/P:([^;]+)/)?.[1] || '';
        setWifiConfig({ ssid, encryption: encryption as any, password });
      }
      if (qrItem.type === QRType.GPS) {
        try {
          const url = new URL(val);
          const q = url.searchParams.get('q');
          if (q) {
            const [lat, lng] = q.split(',');
            setGpsConfig({ latitude: lat, longitude: lng });
          }
        } catch (e) {}
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const syncCloud = useCallback(async () => {
    if (!user) return;
    try {
      const cloudData = await qrService.getUserQRCodes();
      const localData = await db.getAll('history');
      for (const item of cloudData) {
        const alreadyLocal = localData.some(l => l.cloud_id === item.id);
        if (!alreadyLocal) {
          await db.set('history', {
            id: Math.random().toString(36).substr(2, 9),
            cloud_id: item.id,
            timestamp: new Date(item.created_at).getTime(),
            mode: item.metadata?.mode || 'Unique',
            type: item.type,
            value: item.settings.value,
            input: item.metadata?.input || '',
            count: item.metadata?.count || 1,
            settings: item.settings
          });
        }
      }
      for (const localItem of localData) {
        if (!localItem.cloud_id) await qrService.syncLocalToCloud(user.id, localItem);
      }
      await loadHistory();
    } catch (err) {}
  }, [user, loadHistory]);

  useEffect(() => {
    const init = async () => {
      const savedVisitor = await db.get('visitor', 'current') as any;
      if (savedVisitor && savedVisitor.data) setVisitor(savedVisitor.data);
      await loadHistory();
    };
    init();
  }, [loadHistory]);

  const updateVisitor = async (info: VisitorInfo) => {
    setVisitor(info);
    await db.set('visitor', { key: 'current', data: info });
  };

  const deleteHistoryItem = async (id: string) => {
    const item = await db.get('history', id) as any;
    if (item?.cloud_id && user) await qrService.deleteQRCode(item.cloud_id);
    await db.delete('history', id);
    await loadHistory();
  };

  return (
    <QRContext.Provider value={{
      settings, setSettings, wifiConfig, setWifiConfig, contactConfig, setContactConfig,
      gpsConfig, setGpsConfig, abConfig, setAbConfig, timeConfig, setTimeConfig, logo, setLogo, logoSize, setLogoSize,
      isDynamic, setIsDynamic, isBatchMode, setIsBatchMode, batchInput, setBatchInput,
      history, saveToHistory, visitor, updateVisitor, loadHistory, deleteHistoryItem,
      loadQRToGenerator, syncCloud, editingId, cancelEdit
    }}>
      {children}
    </QRContext.Provider>
  );
};

export const useQRContext = () => {
  const context = useContext(QRContext);
  if (!context) throw new Error('useQRContext must be used within a QRProvider');
  return context;
};
