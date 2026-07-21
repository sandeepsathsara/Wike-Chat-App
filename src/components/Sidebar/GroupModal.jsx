import React, { useState } from 'react';
import { X, Users, MessageSquare } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

export function GroupModal({ onClose }) {
  const { createGroup } = useChat();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Support');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    createGroup(name.trim(), description.trim() || 'Public support group', category);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 90,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in" style={{
        maxWidth: '440px',
        width: '100%',
        borderRadius: '20px',
        padding: '28px',
        background: '#1e293b',
        boxShadow: '0 16px 36px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10b981'
            }}>
              <Users size={22} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#f8fafc' }}>
              Create Public Support Room
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 500, display: 'block', marginBottom: '6px' }}>
              Group Name
            </label>
            <input
              type="text"
              placeholder="e.g. 🌧️ Overcoming Anxiety"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: '#0f172a',
                color: '#f8fafc',
                outline: 'none',
                fontSize: '0.92rem'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 500, display: 'block', marginBottom: '6px' }}>
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: '#0f172a',
                color: '#f8fafc',
                outline: 'none',
                fontSize: '0.92rem'
              }}
            >
              <option value="Support">Emotional Support</option>
              <option value="Casual">Casual Chat & Hobbies</option>
              <option value="Inspiration">Daily Positivity & Goals</option>
              <option value="Night">Late Night Venting</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 500, display: 'block', marginBottom: '6px' }}>
              Description
            </label>
            <textarea
              placeholder="Describe what this room is about..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: '#0f172a',
                color: '#f8fafc',
                outline: 'none',
                fontSize: '0.92rem',
                resize: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: 'transparent',
                color: '#94a3b8',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                background: '#10b981',
                color: '#ffffff',
                cursor: 'pointer',
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.25)'
              }}
            >
              Create Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
