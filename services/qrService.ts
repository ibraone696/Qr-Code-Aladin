
import { supabase } from '../lib/supabase';
import { QRSettings } from '../types';

export const qrService = {
  async createQRCode(userId: string, name: string, type: string, settings: QRSettings, isDynamic: boolean, additionalData: any = {}) {
    const { data, error } = await supabase.from('qr_codes').insert({
      user_id: userId,
      name,
      type,
      settings,
      is_dynamic: isDynamic,
      ...additionalData
    }).select().single();

    if (error) throw error;
    return data;
  },

  async updateQRCode(id: string, updates: any) {
    const { error } = await supabase
      .from('qr_codes')
      .update(updates)
      .eq('id', id);

    if (error) throw error;
  },

  async getUserQRCodes() {
    const { data, error } = await supabase
      .from('qr_codes')
      .select(`
        *,
        scans (count)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async deleteQRCode(id: string) {
    const { error } = await supabase.from('qr_codes').delete().eq('id', id);
    if (error) throw error;
  },

  async recordScan(qrId: string, metadata: { country?: string, device?: string, browser?: string }) {
    const { error } = await supabase.from('scans').insert({
      qr_id: qrId,
      country: metadata.country,
      device: metadata.device,
      browser: metadata.browser
    });
    if (error) throw error;
  },

  async syncLocalToCloud(userId: string, localItem: any) {
    const { data: existing } = await supabase
      .from('qr_codes')
      .select('id')
      .eq('user_id', userId)
      .eq('name', localItem.mode === 'Batch' ? `Batch ${localItem.type}` : localItem.value)
      .maybeSingle();

    if (!existing) {
      return await this.createQRCode(
        userId, 
        localItem.mode === 'Batch' ? `Batch ${localItem.type}` : (localItem.value || 'Sans nom'),
        localItem.type,
        localItem.settings,
        localItem.mode === 'Unique' && localItem.value?.includes('aladin-qr.io'),
        { 
          metadata: { 
            mode: localItem.mode, 
            input: localItem.input, 
            count: localItem.count,
            timestamp: localItem.timestamp
          } 
        }
      );
    }
    return existing;
  }
};
