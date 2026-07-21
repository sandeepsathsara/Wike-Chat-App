import React, { useState } from 'react';
import { X, Server, Database, CheckCircle2, Copy, ExternalLink, Key, Zap } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';

export function HostingGuideModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('supabase'); // 'supabase' | 'vercel' | 'keys'
  const [supabaseUrl, setSupabaseUrl] = useState(localStorage.getItem('CUSTOM_SUPABASE_URL') || '');
  const [supabaseKey, setSupabaseKey] = useState(localStorage.getItem('CUSTOM_SUPABASE_KEY') || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveKeys = (e) => {
    e.preventDefault();
    localStorage.setItem('CUSTOM_SUPABASE_URL', supabaseUrl.trim());
    localStorage.setItem('CUSTOM_SUPABASE_KEY', supabaseKey.trim());
    setSavedSuccess(true);
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  const copySqlSchema = () => {
    const sql = `-- Run this in your Supabase SQL Editor (100% Free):
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  room_id TEXT NOT NULL,
  sender_id TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  sender_mood TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Realtime WebSockets replication
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
`;
    navigator.clipboard.writeText(sql);
    alert('SQL Schema copied to clipboard! Paste it in Supabase SQL Editor.');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        maxWidth: '680px',
        width: '100%',
        maxHeight: '90vh',
        borderRadius: '24px',
        background: '#1e293b',
        boxShadow: '0 24px 48px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #334155',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#0f172a'
        }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={22} color="#10b981" />
              100% Free Hosting Guide & Setup
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
              Deploy this app to the public internet for free with zero costs.
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={22} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid #334155', background: '#0f172a' }}>
          <button
            onClick={() => setActiveTab('supabase')}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderBottom: activeTab === 'supabase' ? '3px solid #10b981' : '3px solid transparent',
              background: 'transparent',
              color: activeTab === 'supabase' ? '#10b981' : '#94a3b8',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Database size={16} /> 1. Free Database (Supabase)
          </button>

          <button
            onClick={() => setActiveTab('vercel')}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderBottom: activeTab === 'vercel' ? '3px solid #10b981' : '3px solid transparent',
              background: 'transparent',
              color: activeTab === 'vercel' ? '#10b981' : '#94a3b8',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Server size={16} /> 2. Free Website (Vercel)
          </button>

          <button
            onClick={() => setActiveTab('keys')}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderBottom: activeTab === 'keys' ? '3px solid #10b981' : '3px solid transparent',
              background: 'transparent',
              color: activeTab === 'keys' ? '#10b981' : '#94a3b8',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Key size={16} /> Connect API Keys
          </button>
        </div>

        {/* Body Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {activeTab === 'supabase' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <h4 style={{ color: '#10b981', fontWeight: 600, marginBottom: '6px' }}>Step 1: Create Free Supabase Account</h4>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Go to <strong>https://supabase.com</strong>, sign up for free, and click <strong>"New Project"</strong>. Supabase gives you a free PostgreSQL database with WebSockets for real-time chat.
                </p>
              </div>

              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <h4 style={{ color: '#10b981', fontWeight: 600 }}>Step 2: Create Chat Table & Enable Realtime</h4>
                  <button
                    onClick={copySqlSchema}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      border: '1px solid #10b981',
                      background: 'rgba(16, 185, 129, 0.15)',
                      color: '#10b981',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Copy size={12} /> Copy SQL
                  </button>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Inside your Supabase dashboard, click <strong>"SQL Editor"</strong> on the left menu, paste the SQL schema script, and click <strong>"Run"</strong>.
                </p>
              </div>

              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <h4 style={{ color: '#10b981', fontWeight: 600, marginBottom: '6px' }}>Step 3: Get your API Credentials</h4>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Go to <strong>Project Settings → API</strong>. Copy your <strong>Project URL</strong> and <strong>anon public API key</strong>, then enter them in the "Connect API Keys" tab!
                </p>
              </div>
            </div>
          )}

          {activeTab === 'vercel' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <h4 style={{ color: '#10b981', fontWeight: 600, marginBottom: '6px' }}>Step 1: Upload to GitHub</h4>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Push this project folder to a free GitHub repository (e.g. <code>github.com/yourusername/chatapp</code>).
                </p>
              </div>

              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <h4 style={{ color: '#10b981', fontWeight: 600, marginBottom: '6px' }}>Step 2: Connect to Vercel</h4>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Go to <strong>vercel.com</strong> (or netlify.com), log in with GitHub, and click <strong>"Add New Project"</strong>. Import your repository.
                </p>
              </div>

              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
                <h4 style={{ color: '#10b981', fontWeight: 600, marginBottom: '6px' }}>Step 3: Add Environment Variables</h4>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Under Environment Variables in Vercel, add:
                  <br />- <code>VITE_SUPABASE_URL</code>
                  <br />- <code>VITE_SUPABASE_ANON_KEY</code>
                  <br />Click <strong>Deploy</strong> and your app will be live globally for free!
                </p>
              </div>
            </div>
          )}

          {activeTab === 'keys' && (
            <form onSubmit={handleSaveKeys} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                  Supabase Project URL
                </label>
                <input
                  type="url"
                  placeholder="https://your-id.supabase.co"
                  value={supabaseUrl}
                  onChange={(e) => setSupabaseUrl(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #334155',
                    background: '#0f172a',
                    color: '#f8fafc',
                    outline: 'none',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                  Supabase Anon Public Key
                </label>
                <textarea
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                  value={supabaseKey}
                  onChange={(e) => setSupabaseKey(e.target.value)}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #334155',
                    background: '#0f172a',
                    color: '#f8fafc',
                    outline: 'none',
                    fontSize: '0.9rem',
                    resize: 'none'
                  }}
                />
              </div>

              {savedSuccess && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={16} /> Keys saved! Reloading application...
                </div>
              )}

              <button
                type="submit"
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#10b981',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.25)'
                }}
              >
                Save & Connect Supabase DB
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
