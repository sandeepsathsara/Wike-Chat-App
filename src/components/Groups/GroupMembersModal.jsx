import React from 'react';
import { X, Users, MessageCircle, UserPlus, Shield } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

export function GroupMembersModal({ group, onClose }) {
  const { currentUser, activeUsers, startDM, joinGroup } = useChat();

  const members = group?.members || [];
  const isJoined = members.some((m) => m.id === currentUser?.id);

  const isUserOnline = (memberId) => {
    return activeUsers.some((u) => u.id === memberId && u.isOnline);
  };

  const handleMemberClick = (member) => {
    if (member.id === currentUser?.id) return;
    onClose();
    startDM(member);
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
        maxWidth: '460px',
        width: '100%',
        borderRadius: '24px',
        padding: '24px',
        background: '#1c222d',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '85vh'
      }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} color="#22c55e" />
              {group.name}
            </h3>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              {members.length} Joined Members
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Join Group Banner if not joined */}
        {!isJoined && (
          <div style={{
            padding: '12px 16px',
            borderRadius: '16px',
            background: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{ fontSize: '0.85rem', color: '#86efac', fontWeight: 500 }}>
              You haven't joined this group yet.
            </span>
            <button
              onClick={() => joinGroup(group.id)}
              style={{
                padding: '8px 14px',
                borderRadius: '10px',
                border: 'none',
                background: '#22c55e',
                color: '#ffffff',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <UserPlus size={14} /> Join Group
            </button>
          </div>
        )}

        {/* Members List */}
        <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, marginBottom: '8px', letterSpacing: '0.5px' }}>
          TAP A MEMBER TO START A PRIVATE INBOX CHAT:
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {members.map((member) => {
            const online = isUserOnline(member.id);
            const isMe = member.id === currentUser?.id;

            return (
              <div
                key={member.id}
                onClick={() => !isMe && handleMemberClick(member)}
                style={{
                  padding: '12px 14px',
                  borderRadius: '16px',
                  background: '#0a0c10',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: isMe ? 'default' : 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: isMe ? '#22c55e' : '#272f3d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isMe ? '#ffffff' : '#22c55e',
                      fontWeight: 800,
                      fontSize: '1rem'
                    }}>
                      {member.name ? member.name[0].toUpperCase() : 'U'}
                    </div>
                    {online && (
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        background: '#22c55e',
                        border: '2px solid #0a0c10'
                      }} />
                    )}
                  </div>

                  <div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {member.name} {isMe && <span style={{ fontSize: '0.72rem', color: '#22c55e', background: 'rgba(34, 197, 94, 0.15)', padding: '1px 6px', borderRadius: '8px' }}>You</span>}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: online ? '#22c55e' : '#64748b' }}>
                      {online ? '• Online now' : 'Offline'}
                    </span>
                  </div>
                </div>

                {!isMe && (
                  <div style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.06)',
                    color: '#86efac',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <MessageCircle size={14} /> Inbox
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
