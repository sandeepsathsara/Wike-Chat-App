import React, { useState, useRef, useEffect } from 'react';
import { Send, MoreVertical, ArrowLeft, Plus, MessageSquare, ShieldOff, Lock, Users, UserPlus } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { MessageItem } from './MessageItem';
import { GroupMembersModal } from '../Groups/GroupMembersModal';

const QUICK_COMFORTS = [
  "I'm here for you ❤️",
  "Take your time 🌿",
  "Sending warm hugs 🫂",
  "You're not alone ✨",
];

export function ChatArea({ className }) {
  const { activeChat, messages, currentUser, sendMessage, closeMobileChat, blockUser, joinGroup } = useChat();
  const [inputText, setInputText] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const currentMessages = activeChat ? (messages[activeChat.id] || []) : [];
  const members = activeChat?.members || [];
  const isJoined = activeChat?.type === 'group' ? members.some((m) => m.id === currentUser?.id) : true;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages, activeChat?.id]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleBlockUser = () => {
    if (activeChat?.targetUser) {
      blockUser(activeChat.targetUser);
      setShowOptions(false);
    } else {
      alert("This is a public support room. To block a user, tap 'Members' and select the specific user.");
      setShowOptions(false);
    }
  };

  if (!activeChat) {
    return (
      <main className={`chat-panel ${className}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '24px', backgroundColor: 'var(--bg-chat)' }}>
        <div style={{ maxWidth: '360px', color: '#94a3b8' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'rgba(34, 197, 94, 0.15)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#22c55e',
            marginBottom: '16px'
          }}>
            <MessageSquare size={32} />
          </div>
          <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', fontWeight: 700, marginBottom: '8px' }}>
            Select a Chat
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Pick a public group or start a private 1-on-1 text conversation.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className={`chat-panel ${className}`} style={{ backgroundColor: 'var(--bg-chat)', position: 'relative' }}>
      {/* Top Header Bar */}
      <div style={{
        padding: '14px 20px',
        backgroundColor: 'rgba(19, 23, 31, 0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 20,
        position: 'relative'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={closeMobileChat}
            title="Back to chats"
            style={{
              background: 'none',
              border: 'none',
              color: '#f8fafc',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <ArrowLeft size={22} />
          </button>

          <div style={{ position: 'relative' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: activeChat.type === 'dm' ? '#8b5cf6' : '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '1.1rem'
            }}>
              {activeChat.name ? activeChat.name[0].toUpperCase() : '#'}
            </div>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#22c55e',
              border: '2px solid #13171f'
            }} />
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {activeChat.name}
              {activeChat.type === 'dm' && (
                <span style={{ fontSize: '0.7rem', color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.15)', padding: '1px 6px', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  <Lock size={10} /> Private
                </span>
              )}
            </h3>

            {activeChat.type === 'group' ? (
              <button
                onClick={() => setIsMembersModalOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#86efac',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '1px',
                  padding: 0
                }}
              >
                <Users size={12} />
                <span>{members.length} Members (Tap to view)</span>
              </button>
            ) : (
              <span style={{ fontSize: '0.78rem', color: '#22c55e', fontWeight: 500, display: 'block', marginTop: '1px' }}>
                Online
              </span>
            )}
          </div>
        </div>

        {/* Top Right Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {activeChat.type === 'group' && !isJoined && (
            <button
              onClick={() => joinGroup(activeChat.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '12px',
                border: 'none',
                background: '#22c55e',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <UserPlus size={14} /> Join
            </button>
          )}

          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowOptions(!showOptions)}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#f8fafc',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <MoreVertical size={18} />
            </button>

            {showOptions && (
              <div className="glass-panel animate-fade-in" style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                background: '#1c222d',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '6px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
                zIndex: 50,
                width: '190px'
              }}>
                {activeChat.type === 'group' && (
                  <button
                    onClick={() => {
                      setShowOptions(false);
                      setIsMembersModalOpen(true);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: '#f8fafc',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <Users size={16} /> Group Members
                  </button>
                )}

                {activeChat.type === 'dm' && (
                  <button
                    onClick={handleBlockUser}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: '#ef4444',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <ShieldOff size={16} /> Block User
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Feed */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: '100px'
      }}>
        <div style={{ textAlign: 'center', margin: '8px 0 16px 0' }}>
          <span style={{ fontSize: '0.78rem', color: '#22c55e', fontWeight: 600 }}>
            Realtime Chat Session
          </span>
        </div>

        {currentMessages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', maxWidth: '300px', color: '#64748b' }}>
            <p style={{ fontSize: '0.88rem' }}>No messages here yet. Send a message to start!</p>
          </div>
        ) : (
          currentMessages.map((msg) => (
            <MessageItem
              key={msg.id}
              message={msg}
              isMine={msg.senderId === currentUser?.id}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Comfort Pills */}
      <div style={{
        position: 'absolute',
        bottom: '80px',
        left: '16px',
        right: '16px',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        zIndex: 30
      }}>
        {QUICK_COMFORTS.map((phrase, i) => (
          <button
            key={i}
            onClick={() => sendMessage(phrase)}
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(28, 34, 45, 0.9)',
              backdropFilter: 'blur(10px)',
              color: '#cbd5e1',
              fontSize: '0.78rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            {phrase}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} style={{
        position: 'absolute',
        bottom: '16px',
        left: '16px',
        right: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        zIndex: 40
      }}>
        <div className="glass-dock" style={{
          flex: 1,
          height: '56px',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px 0 20px'
        }}>
          <input
            type="text"
            placeholder={isJoined ? "Type here..." : "Join group to type..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              color: '#f8fafc',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!inputText.trim()}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: 'none',
            background: inputText.trim() ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 'rgba(255, 255, 255, 0.12)',
            color: '#ffffff',
            cursor: inputText.trim() ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: inputText.trim() ? '0 8px 24px rgba(34, 197, 94, 0.4)' : 'none'
          }}
        >
          {inputText.trim() ? <Send size={22} /> : <Plus size={24} />}
        </button>
      </form>

      {/* Group Members Modal */}
      {isMembersModalOpen && activeChat.type === 'group' && (
        <GroupMembersModal group={activeChat} onClose={() => setIsMembersModalOpen(false)} />
      )}
    </main>
  );
}
