import React, { useState } from 'react';
import {
  Search,
  MoreVertical,
  Plus,
  MessageSquare,
  Compass,
  User,
  CheckCheck,
  Zap,
  Shield,
  Edit3
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { GroupModal } from './GroupModal';
import { EditProfileModal } from '../Profile/EditProfileModal';

export function Sidebar({ onOpenGuide, className }) {
  const {
    currentUser,
    activeChat,
    setActiveChat,
    groups,
    messages,
    activeUsers,
    startDM,
    updateUserMood
  } = useChat();

  const [activeFilter, setActiveFilter] = useState('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [showMoodMenu, setShowMoodMenu] = useState(false);

  const filters = ['All', 'Favorites', 'Groups', 'Support'];

  const filteredGroups = groups.filter((g) => {
    if (activeFilter === 'Groups') return true;
    return (
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const moods = [
    { label: 'Need to talk', value: 'Need to talk', emoji: '❤️' },
    { label: 'Here to listen', value: 'Here to listen', emoji: '👂' },
    { label: 'Feeling overwhelmed', value: 'Feeling overwhelmed', emoji: '🌧️' },
    { label: 'Just observing', value: 'Just observing', emoji: '☕' },
  ];

  return (
    <aside className={`sidebar-panel ${className}`} style={{ paddingBottom: '90px' }}>
      {/* Top Header Bar */}
      <div style={{
        padding: '16px 20px 10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'var(--bg-secondary)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.5px' }}>
            Chats
          </h1>
          <button
            onClick={() => setIsProfileModalOpen(true)}
            title="Edit Display Name"
            style={{
              padding: '4px 8px',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              background: '#0a0c10',
              color: '#22c55e',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Edit3 size={12} />
            <span>{currentUser?.name || 'User'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Search size={18} />
          </button>

          <button
            onClick={onOpenGuide}
            title="Host Free Guide"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(34, 197, 94, 0.15)',
              color: '#22c55e',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Zap size={18} />
          </button>

          <button
            onClick={() => setShowMoodMenu(!showMoodMenu)}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#f8fafc',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <MoreVertical size={18} />
          </button>
        </div>

        {/* Settings / Mood Dropdown */}
        {showMoodMenu && (
          <div className="glass-panel animate-fade-in" style={{
            position: 'absolute',
            top: '64px',
            right: '20px',
            background: '#1c222d',
            border: '1px solid #272f3d',
            borderRadius: '16px',
            padding: '10px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
            zIndex: 50,
            width: '220px'
          }}>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', padding: '4px 8px 8px 8px', fontWeight: 600 }}>
              Update your mood status:
            </div>
            {moods.map((m) => (
              <button
                key={m.value}
                onClick={() => {
                  updateUserMood(m.value);
                  setShowMoodMenu(false);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: currentUser?.mood === m.value ? 'rgba(34, 197, 94, 0.15)' : 'transparent',
                  color: '#f8fafc',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '2px'
                }}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            ))}
            <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '6px', paddingTop: '6px' }}>
              <button
                onClick={() => {
                  setShowMoodMenu(false);
                  setIsProfileModalOpen(true);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'transparent',
                  color: '#22c55e',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <User size={16} /> Edit Profile & Blocked
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div style={{ padding: '0 20px 12px 20px' }}>
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 16px',
              borderRadius: '999px',
              border: '1px solid var(--border-color)',
              background: '#0a0c10',
              color: '#f8fafc',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
        </div>
      )}

      {/* Horizontal Story / Active Users Carousel (NO DPs - Clean Initials) */}
      <div style={{
        padding: '6px 20px 14px 20px',
        display: 'flex',
        gap: '16px',
        overflowX: 'auto',
        scrollbarWidth: 'none'
      }}>
        {/* Me */}
        <div onClick={() => setIsProfileModalOpen(true)} style={{ textAlign: 'center', flexShrink: 0, cursor: 'pointer' }}>
          <div style={{ position: 'relative', width: '54px', height: '54px', margin: '0 auto 4px auto' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: '#ffffff',
              fontSize: '1.2rem',
              border: '2px solid #13171f'
            }}>
              {currentUser?.name ? currentUser.name[0].toUpperCase() : 'M'}
            </div>
            <div style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: '#ffffff',
              color: '#0a0c10',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 900
            }}>
              +
            </div>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Me</span>
        </div>

        {/* Active People */}
        {activeUsers.map((u) => (
          <div
            key={u.id}
            onClick={() => startDM(u)}
            style={{ textAlign: 'center', flexShrink: 0, cursor: 'pointer' }}
          >
            <div className={`avatar-story-ring ${u.isLive ? 'avatar-story-ring-live' : ''}`} style={{ marginBottom: '4px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: '#272f3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#22c55e',
                fontWeight: 700,
                fontSize: '1.1rem',
                border: '2px solid #13171f'
              }}>
                {u.name[0].toUpperCase()}
              </div>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#f8fafc', fontWeight: 500, display: 'block', maxWidth: '56px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {u.name}
            </span>
          </div>
        ))}
      </div>

      {/* Capsule Filter Tabs */}
      <div style={{
        padding: '0 20px 14px 20px',
        display: 'flex',
        gap: '10px',
        overflowX: 'auto'
      }}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`pill-filter ${activeFilter === f ? 'active' : ''}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Chat List Items (NO DPs - Initials / Category Badges) */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
        {filteredGroups.map((g) => {
          const isActive = activeChat?.type === 'group' && activeChat?.id === g.id;
          const roomMsgs = messages[g.id] || [];
          const lastMsg = roomMsgs[roomMsgs.length - 1];

          return (
            <div
              key={g.id}
              onClick={() => setActiveChat({ type: 'group', id: g.id, name: g.name, description: g.description })}
              style={{
                padding: '12px 14px',
                borderRadius: '18px',
                backgroundColor: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                cursor: 'pointer',
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                transition: 'all 0.15s ease'
              }}
            >
              {/* Left Initials Circle */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1c222d, #272f3d)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#22c55e',
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  border: '1px solid rgba(34, 197, 94, 0.3)'
                }}>
                  {g.name[0].toUpperCase()}
                </div>
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: '#22c55e',
                  border: '2px solid #13171f'
                }} />
              </div>

              {/* Text Meta */}
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {g.name}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>
                    {g.timeAgo || 'Now'}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCheck size={15} color="#22c55e" />
                    <span>{lastMsg ? `${lastMsg.senderName}: ${lastMsg.text}` : g.description}</span>
                  </p>

                  {g.unread && (
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#ef4444',
                      color: '#ffffff',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {g.unread}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Bottom Glass Navigation Dock (NO CALL ICON) */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '16px',
        right: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        zIndex: 40
      }}>
        <div className="glass-dock" style={{
          flex: 1,
          height: '56px',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 12px'
        }}>
          <button style={{ background: '#ffffff', color: '#0a0c10', border: 'none', width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(255,255,255,0.2)' }}>
            <MessageSquare size={20} fill="#0a0c10" />
          </button>
          <button onClick={onOpenGuide} title="Hosting Guide" style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '8px' }}>
            <Compass size={20} />
          </button>
          <button onClick={() => setIsProfileModalOpen(true)} title="Profile & Name Settings" style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '8px' }}>
            <User size={20} />
          </button>
        </div>

        <button
          onClick={() => setIsGroupModalOpen(true)}
          title="Create Support Room"
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: 'none',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(16px)',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
          }}
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Modals */}
      {isGroupModalOpen && (
        <GroupModal onClose={() => setIsGroupModalOpen(false)} />
      )}
      {isProfileModalOpen && (
        <EditProfileModal onClose={() => setIsProfileModalOpen(false)} />
      )}
    </aside>
  );
}
