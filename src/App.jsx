import React, { useState } from 'react';
import { ChatProvider, useChat } from './context/ChatContext';
import { Sidebar } from './components/Sidebar/Sidebar';
import { ChatArea } from './components/Chat/ChatArea';
import { AuthModal } from './components/Auth/AuthModal';
import { HostingGuideModal } from './components/Guide/HostingGuideModal';

function MainLayout() {
  const { currentUser, showChatOnMobile, activeChat } = useChat();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="app-container">
      {!currentUser && <AuthModal />}

      {/* On mobile screens (< 768px):
          - If showChatOnMobile is false, show Sidebar only.
          - If showChatOnMobile is true, hide Sidebar and show ChatArea with back button.
      */}
      <Sidebar
        className={showChatOnMobile ? 'hidden-mobile' : ''}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      <ChatArea
        className={showChatOnMobile ? 'animate-slide-in' : 'hidden-mobile'}
      />

      {isGuideOpen && (
        <HostingGuideModal onClose={() => setIsGuideOpen(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <MainLayout />
    </ChatProvider>
  );
}
