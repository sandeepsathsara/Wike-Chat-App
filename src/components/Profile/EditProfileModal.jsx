import React, { useState } from 'react';
import { X, User, ShieldOff, Check, Edit3 } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

export function EditProfileModal({ onClose }) {
  const { currentUser, updateUserName, blockedUsers, unblockUser } = useChat();
  const [name, setName] = useState(currentUser?.name || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateUserName(name.trim());
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(10, 12, 16, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        maxWidth: '440px',
        width: '100%',
        borderRadius: '24px',
        padding: '28px',
        background: '#1c222d',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={20} color="#22c55e" />
            Profile & Privacy Settings
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Change Display Name Form */}
        <form onSubmit={handleSubmit} style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
            Display Name
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={30}
              style={{
                flex: 1,
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: '#0a0c10',
                color: '#f8fafc',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={!name.trim() || name.trim() === currentUser?.name}
              style={{
                padding: '12px 16px',
                borderRadius: '12px',
                border: 'none',
                background: name.trim() && name.trim() !== currentUser?.name ? '#22c55e' : '#272f3d',
                color: '#ffffff',
                fontWeight: 600,
                cursor: name.trim() && name.trim() !== currentUser?.name ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {isSaved ? <Check size={18} /> : <Edit3 size={18} />}
              <span>Save</span>
            </button>
          </div>
          {isSaved && (
            <span style={{ fontSize: '0.78rem', color: '#22c55e', marginTop: '6px', display: 'block' }}>
              ✓ Display name updated!
            </span>
          )}
        </form>

        {/* Blocked Users List Section */}
        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldOff size={16} color="#ef4444" />
            Blocked Users ({blockedUsers.length})
          </h4>

          {blockedUsers.length === 0 ? (
            <p style={{ fontSize: '0.82rem', color: '#64748b', background: '#0a0c10', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
              You haven't blocked any users yet.
            </p>
          ) : (
            <div style={{ maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {blockedUsers.map((bUser) => (
                <div key={bUser.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: '#0a0c10',
                  border: '1px solid var(--border-color)'
                }}>
                  <span style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 600 }}>
                    {bUser.name}
                  </span>
                  <button
                    onClick={() => unblockUser(bUser.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(239, 68, 68, 0.4)',
                      background: 'rgba(239, 68, 68, 0.12)',
                      color: '#ef4444',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Unblock
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
