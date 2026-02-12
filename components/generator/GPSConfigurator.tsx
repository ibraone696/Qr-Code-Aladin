
import React, { useState } from 'react';
import { useQRContext } from '../../context/QRContext';

const GPSConfigurator: React.FC = () => {
  const { gpsConfig, setGpsConfig } = useQRContext();
  const [isLocating, setIsLocating] = useState(false);

  const getCurrentLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsConfig({
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString()
          });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Impossible de récupérer votre position. Veuillez vérifier vos permissions.");
          setIsLocating(false);
        }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
      setIsLocating(false);
    }
  };

  return (
    <div className="p-10 bg-slate-900 rounded-[2.5rem] border border-slate-800 space-y-8 animate-in zoom-in duration-500 shadow-xl">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-emerald-400 flex items-center gap-3">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          Localisation Google Maps
        </h3>
        <button 
          onClick={getCurrentLocation}
          disabled={isLocating}
          className="px-6 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border border-emerald-500/20"
        >
          {isLocating ? (
            <div className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
          )}
          {isLocating ? "Localisation..." : "Ma position"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Latitude</label>
          <input 
            type="text" 
            placeholder="Ex: 48.8584"
            value={gpsConfig.latitude} 
            onChange={(e) => setGpsConfig(p => ({...p, latitude: e.target.value}))} 
            className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl text-white font-bold text-sm focus:border-emerald-500 outline-none transition-all shadow-inner" 
          />
        </div>
        <div className="space-y-4">
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Longitude</label>
          <input 
            type="text" 
            placeholder="Ex: 2.2945"
            value={gpsConfig.longitude} 
            onChange={(e) => setGpsConfig(p => ({...p, longitude: e.target.value}))} 
            className="w-full px-6 py-4 bg-slate-800 border-2 border-slate-700 rounded-2xl text-white font-bold text-sm focus:border-emerald-500 outline-none transition-all shadow-inner" 
          />
        </div>
      </div>
      
      <p className="text-[10px] text-slate-500 font-medium italic text-center px-4">
        Le scan de ce QR code redirigera l'utilisateur vers Google Maps pour localiser ces coordonnées précises.
      </p>
    </div>
  );
};

export default GPSConfigurator;
