
import { useRef, useEffect, useMemo, useCallback, useState } from 'react';
import QRCodeStyling, { DrawType, DotType as LibDotType, CornerSquareType } from 'qr-code-styling';
import { useQRContext } from '../context/QRContext';
import { QRType } from '../types';
import { hashSHA256 } from '../utils/security';
import JSZip from 'jszip';

export const useQRGenerator = () => {
  const context = useQRContext();
  const { 
    settings, logo, logoSize, isDynamic, wifiConfig, contactConfig, 
    gpsConfig, abConfig, timeConfig, isBatchMode, batchInput, saveToHistory, editingId 
  } = context;
  
  const qrRef = useRef<HTMLDivElement>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [batchProgress, setBatchProgress] = useState(0);
  const [isBatchGenerating, setIsBatchGenerating] = useState(false);

  const qrCode = useMemo(() => new QRCodeStyling({
    width: 300,
    height: 300,
    type: 'canvas' as DrawType,
    imageOptions: { hideBackgroundDots: true, imageSize: logoSize, margin: 5, crossOrigin: 'anonymous' },
  }), []);

  const sanitizeCoord = (val: string) => val.trim().replace(',', '.');

  const getFinalValue = useCallback(() => {
    if (settings.type === QRType.WIFI) return `WIFI:S:${wifiConfig.ssid};T:${wifiConfig.encryption};P:${wifiConfig.password};;`;
    if (settings.type === QRType.CONTACT) return `MECARD:N:${contactConfig.name};TEL:${contactConfig.phone};EMAIL:${contactConfig.email};;`;
    if (settings.type === QRType.GPS) {
      if (!gpsConfig.latitude || !gpsConfig.longitude) return " ";
      const lat = sanitizeCoord(gpsConfig.latitude);
      const lng = sanitizeCoord(gpsConfig.longitude);
      return `https://www.google.com/maps?q=${lat},${lng}`;
    }
    if (settings.type === QRType.AB_TEST) return `ALADIN_AB_V2:${abConfig.urlA}|${abConfig.urlB}|${abConfig.weightA}`;
    if (settings.type === QRType.TIME_REDIRECT) return `ALADIN_TIME_V2:${timeConfig.timezone}|${JSON.stringify(timeConfig.slots)}`;
    return settings.value;
  }, [settings.type, settings.value, wifiConfig, contactConfig, gpsConfig, abConfig, timeConfig]);

  useEffect(() => {
    if (qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCode.append(qrRef.current);
    }
  }, [qrCode]);

  useEffect(() => {
    let isMounted = true;
    async function updateQR() {
      setIsUpdating(true);
      const rawValue = getFinalValue();
      const isActuallyDynamic = isDynamic || settings.type === QRType.AB_TEST || settings.type === QRType.TIME_REDIRECT;
      
      let finalData = rawValue || ' ';
      if (isActuallyDynamic && !editingId) {
        const hash = await hashSHA256(rawValue + Date.now());
        finalData = `https://aladin-qr.io/r/${hash.substring(0, 12)}`;
      } else if (editingId) {
        // En mode édition, on garde l'URL existante si elle est dynamique
        finalData = settings.value;
      }

      if (isMounted) {
        qrCode.update({
          data: finalData,
          image: logo || undefined,
          margin: settings.margin,
          dotsOptions: { type: settings.dotType as LibDotType, color: settings.fgColor },
          cornersSquareOptions: { type: settings.cornerType as CornerSquareType, color: settings.fgColor },
          imageOptions: { imageSize: logoSize }
        });
        setTimeout(() => setIsUpdating(false), 300);
      }
    }
    updateQR();
    return () => { isMounted = false; };
  }, [settings, logo, logoSize, isDynamic, getFinalValue, qrCode, editingId]);

  const handleDownload = useCallback(async (extension: any) => {
    const rawValue = getFinalValue();

    if (isBatchMode && batchInput.trim()) {
      setIsBatchGenerating(true);
      setBatchProgress(0);
      const zip = new JSZip();
      const lines = batchInput.split('\n').filter(l => l.trim());
      const total = lines.length;

      for (let i = 0; i < total; i++) {
        const line = lines[i].trim();
        let val = line;
        let fileName = line.substring(0, 15).replace(/[^a-z0-9]/gi, '_');

        if (settings.type === QRType.GPS) {
          const sanitizedLine = line.replace(/(\d),(\d)/g, '$1.$2');
          const coords = sanitizedLine.split(/[ \t;]+/).filter(c => c.length > 0);
          if (coords.length >= 2) {
            const lat = coords[0];
            const lng = coords[1];
            val = `https://www.google.com/maps?q=${lat},${lng}`;
            fileName = `GPS_${lat}_${lng}`;
          }
        }

        const tempQr = new QRCodeStyling({ 
          ...(qrCode as any)._options, 
          data: val, 
          width: 2048, 
          height: 2048 
        });
        
        const blob = await tempQr.getRawData(extension === 'pdf' ? 'svg' : extension);
        if (blob) zip.file(`QR_${i + 1}_${fileName}.${extension}`, blob);
        setBatchProgress(Math.round(((i + 1) / total) * 100));
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `Batch_AladinQR_${settings.type}_${Date.now()}.zip`;
      link.click();
      
      await saveToHistory({
        mode: 'Batch',
        type: settings.type,
        count: total,
        input: batchInput,
        settings: { ...settings }
      });

      setIsBatchGenerating(false);
      setBatchProgress(0);
    } else {
      await qrCode.download({ name: 'AladinQR', extension });
      await saveToHistory({
        mode: 'Unique',
        type: settings.type,
        value: rawValue,
        settings: { ...settings }
      });
    }
  }, [isBatchMode, batchInput, qrCode, isDynamic, settings, getFinalValue, saveToHistory]);

  const buttonText = isBatchGenerating 
    ? 'Traitement...' 
    : editingId 
      ? 'Mettre à jour & Télécharger' 
      : 'Télécharger';

  return { qrRef, isUpdating, isBatchGenerating, batchProgress, handleDownload, buttonText };
};
