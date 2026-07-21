import React, { useState } from 'react';
import { Heart, Sparkles, Shield, User, Smile } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const RANDOM_NICKNAMES = [
  'Hopeful Wanderer', 'Kind Listener', 'Silent Companion',
  'Peaceful Heart', 'Gentle Breeze', 'Warm Sunshine',
  'Quiet Thinker', 'Serene Soul', 'Bright Horizon'
];

const MOOD_OPTIONS = [
  { label: 'Need to talk', value: 'Need to talk', badgeClass: 'badge-lonely', emoji: '❤️' },
  { label: 'Here to listen', value: 'Here to listen', badgeClass: 'badge-listener', emoji: '👂' },
  { label: 'Feeling overwhelmed', value: 'Feeling overwhelmed', badgeClass: 'badge-anxious', emoji: '🌧️' },
  { label: 'Just observing', value: 'Just observing', badgeClass: 'badge-neutral', emoji: '☕' },
];

export function AuthModal() {
  const { setCurrentUser } = useChat();
  const [name, setName] = useState('');
  const [mood, setMood] = useState('Need to talk');

  const handleRandomize = () => {
    const random = RANDOM_NICKNAMES[Math.floor(Math.random() * RANDOM_NICKNAMES.length)];
    setName(random);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const user = {
      id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      name: name.trim(),
      mood,
      avatarColor: '#' + Math.floor(Math.random() * 16777215).toString(16),
      createdAt: Date.now()
    };

    setCurrentUser(user);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        maxWidth: '460px',
        width: '100%',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
        background: '#1e293b'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #10b981, #0d9488)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)'
          }}>
            <Heart size={32} color="#ffffff" fill="#ffffff" />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
            Welcome to MindSpace
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#94a3b8', lineHeight: 1.5 }}>
            A safe, free, real-time sanctuary for anyone feeling alone or needing a friendly voice.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
              Choose a Display Name or Alias
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <User size={18} color="#64748b" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="e.g. Peaceful Friend"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={25}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    background: '#0f172a',
                    color: '#f8fafc',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>
              <button
                type="button"
                onClick={handleRandomize}
                title="Generate anonymous name"
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid #334155',
                  background: '#334155',
                  color: '#f8fafc',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem'
                }}
              >
                <Sparkles size={16} color="#10b981" />
                Random
              </button>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
              How are you feeling right now?
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMood(m.value)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: mood === m.value ? '2px solid #10b981' : '1px solid #334155',
                    background: mood === m.value ? 'rgba(16, 185, 129, 0.12)' : '#0f172a',
                    color: '#f8fafc',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{m.emoji}</span>
                  <span style={{ fontWeight: mood === m.value ? 600 : 400 }}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            fontSize: '0.8rem',
            color: '#6ee7b7'
          }}>
            <Shield size={16} style={{ flexShrink: 0 }} />
            <span>100% Anonymous & Text-Only. No passwords or email required to enter.</span>
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            style={{
              padding: '14px',
              borderRadius: '14px',
              border: 'none',
              background: name.trim() ? 'linear-gradient(135deg, #10b981, #059669)' : '#334155',
              color: '#ffffff',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: name.trim() ? 'pointer' : 'not-allowed',
              boxShadow: name.trim() ? '0 4px 16px rgba(16, 185, 129, 0.3)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Enter Sanctuary
          </button>
        </form>
      </div>
    </div>
  );
}
