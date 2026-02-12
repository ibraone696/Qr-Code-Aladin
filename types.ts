
export enum QRType {
  URL = 'URL',
  TEXT = 'TEXT',
  WIFI = 'WIFI',
  EMAIL = 'EMAIL',
  CONTACT = 'CONTACT',
  VCARD = 'VCARD',
  AB_TEST = 'AB_TEST',
  TIME_REDIRECT = 'TIME_REDIRECT',
  GPS = 'GPS'
}

export type DotType = 'square' | 'dots' | 'rounded' | 'extra-rounded' | 'classy' | 'classy-rounded';
export type CornerType = 'square' | 'dot' | 'extra-rounded';
export type GradientType = 'linear' | 'radial';

export interface ScanData {
  id: string;
  timestamp: number;
  country: string;
  device: 'iOS' | 'Android' | 'Desktop';
  browser: string;
  variant?: 'A' | 'B';
  slotHit?: string;
}

export interface GPSConfig {
  latitude: string;
  longitude: string;
}

export interface TimeSlot {
  id: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  url: string;
  label: string;
}

export interface TimeRedirectConfig {
  slots: TimeSlot[];
  timezone: string;
  fallbackUrl: string;
}

export interface ABTestConfig {
  urlA: string;
  urlB: string;
  weightA: number;
}

export interface QRGradient {
  enabled: boolean;
  type: GradientType;
  color2: string;
  rotation: number;
}

export interface QRImageSettings {
  src: string;
  height: number;
  width: number;
  excavate: boolean;
}

export interface QRSettings {
  value: string;
  size: number;
  fgColor: string;
  fgOpacity: number;
  bgColor: string;
  bgOpacity: number;
  fgGradient: QRGradient;
  bgGradient: QRGradient;
  level: 'L' | 'M' | 'Q' | 'H';
  margin: number;
  type: QRType;
  dotType: DotType;
  cornerType: CornerType;
  imageSettings?: QRImageSettings;
  abTestConfig?: ABTestConfig;
  timeConfig?: TimeRedirectConfig;
}

export interface WiFiConfig {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
}

export interface ContactConfig {
  name: string;
  phone: string;
  email: string;
}

export interface DownloadedQR {
  id: string;
  name: string;
  timestamp: number;
  settings: QRSettings;
  dataUrl: string;
  scans: ScanData[];
  isDynamic: boolean;
}
