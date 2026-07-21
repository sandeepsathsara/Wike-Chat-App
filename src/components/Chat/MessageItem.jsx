import React from 'react';
import { CheckCheck } from 'lucide-react';

export function MessageItem({ message, isMine }) {
  const timeString = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      marginBottom: '12px',
      justifyContent: isMine ? 'flex-end' : 'flex-start'
    }}>
      {/* Clean Text Message Bubble */}
      <div style={{
        maxWidth: '82%',
        padding: '12px 18px',
        borderRadius: isMine ? '24px 24px 6px 24px' : '24px 24px 24px 6px',
        backgroundColor: isMine ? 'var(--bubble-outgoing)' : 'var(--bubble-incoming)',
        color: '#f8fafc',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        wordBreak: 'break-word',
        border: '1px solid rgba(255,255,255,0.06)'
      }}>
        {!isMine && (
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#22c55e', marginBottom: '4px' }}>
            {message.senderName}
          </div>
        )}

        <div style={{ fontSize: '0.92rem', lineHeight: 1.45 }}>
          {message.text}
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '4px',
          marginTop: '4px',
          fontSize: '0.7rem',
          color: '#64748b'
        }}>
          <span>{timeString}</span>
          {isMine && <CheckCheck size={14} color="#22c55e" />}
        </div>
      </div>
    </div>
  );
}
