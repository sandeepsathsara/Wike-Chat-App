import { createClient } from '@supabase/supabase-js';

// Retrieve credentials from environment variables or custom local storage settings
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || localStorage.getItem('CUSTOM_SUPABASE_URL') || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || localStorage.getItem('CUSTOM_SUPABASE_KEY') || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Multi-tab local Realtime Engine using BroadcastChannel API when Supabase is not yet configured
class LocalRealtimeEngine {
  constructor() {
    this.channel = typeof window !== 'undefined' && window.BroadcastChannel
      ? new BroadcastChannel('support_chat_local_realtime')
      : null;
    this.listeners = new Set();

    if (this.channel) {
      this.channel.onmessage = (event) => {
        this.listeners.forEach((listener) => listener(event.data));
      };
    }
  }

  broadcast(type, payload) {
    const data = { type, payload, timestamp: Date.now() };
    if (this.channel) {
      this.channel.postMessage(data);
    }
    // Also dispatch to local listeners in the current tab
    this.listeners.forEach((listener) => listener(data));
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export const localRealtime = new LocalRealtimeEngine();
