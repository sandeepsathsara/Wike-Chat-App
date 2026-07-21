import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured, localRealtime } from '../lib/supabase';

const ChatContext = createContext();

const DEFAULT_GROUPS = [
  {
    id: 'group-safe-space',
    name: '🤗 Safe Space Lounge',
    description: 'A non-judgmental space to share how you feel today.',
    category: 'Support',
    members: []
  },
  {
    id: 'group-late-night',
    name: '🌙 Late Night Venting',
    description: 'For those awake when the world is quiet.',
    category: 'Casual',
    members: []
  },
  {
    id: 'group-positivity',
    name: '☀️ Daily Positivity & Hope',
    description: 'Sharing small wins, encouragement, and kind thoughts.',
    category: 'Inspiration',
    members: []
  }
];

export function ChatProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('SUPPORT_CHAT_USER');
    if (saved) return JSON.parse(saved);
    return null;
  });

  const [activeChat, setActiveChatState] = useState(null);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  const [blockedUsers, setBlockedUsers] = useState(() => {
    const saved = localStorage.getItem('SUPPORT_CHAT_BLOCKED');
    return saved ? JSON.parse(saved) : [];
  });

  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem('SUPPORT_CHAT_GROUPS');
    return saved ? JSON.parse(saved) : DEFAULT_GROUPS;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('SUPPORT_CHAT_MESSAGES');
    return saved ? JSON.parse(saved) : {};
  });

  const [activeUsers, setActiveUsers] = useState([]);

  const setActiveChat = (chat) => {
    setActiveChatState(chat);
    if (chat) {
      setShowChatOnMobile(true);
    }
  };

  const closeMobileChat = () => {
    setShowChatOnMobile(false);
  };

  // Sync current user into activeUsers list
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('SUPPORT_CHAT_USER', JSON.stringify(currentUser));
      setActiveUsers((prev) => {
        if (prev.some((u) => u.id === currentUser.id)) return prev;
        return [{ id: currentUser.id, name: currentUser.name, mood: currentUser.mood, isOnline: true }, ...prev];
      });
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('SUPPORT_CHAT_MESSAGES', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('SUPPORT_CHAT_GROUPS', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('SUPPORT_CHAT_BLOCKED', JSON.stringify(blockedUsers));
  }, [blockedUsers]);

  // Real-time listener (Supabase or BroadcastChannel fallback)
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      const channel = supabase
        .channel('public_chat_realtime')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
          const newMsg = payload.new;
          addMessageToState(newMsg.room_id, {
            id: newMsg.id,
            senderId: newMsg.sender_id,
            senderName: newMsg.sender_name,
            senderMood: newMsg.sender_mood,
            text: newMsg.content,
            timestamp: new Date(newMsg.created_at).getTime()
          });
        })
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } else {
      const unsubscribe = localRealtime.subscribe((event) => {
        if (event.type === 'NEW_MESSAGE') {
          const { roomId, message } = event.payload;
          if (message.senderId !== currentUser?.id) {
            if (!blockedUsers.some((b) => b.id === message.senderId)) {
              addMessageToState(roomId, message);
            }
          }
        } else if (event.type === 'NEW_GROUP') {
          setGroups((prev) => {
            if (prev.some((g) => g.id === event.payload.id)) return prev;
            return [...prev, event.payload];
          });
        } else if (event.type === 'USER_JOINED_GROUP') {
          const { groupId, user } = event.payload;
          setGroups((prev) =>
            prev.map((g) => {
              if (g.id === groupId) {
                const members = g.members || [];
                if (members.some((m) => m.id === user.id)) return g;
                return { ...g, members: [...members, user] };
              }
              return g;
            })
          );
        } else if (event.type === 'USER_ONLINE') {
          setActiveUsers((prev) => {
            if (prev.some((u) => u.id === event.payload.id)) return prev;
            return [...prev, { ...event.payload, isOnline: true }];
          });
        }
      });
      return unsubscribe;
    }
  }, [currentUser?.id, blockedUsers]);

  // Broadcast presence
  useEffect(() => {
    if (currentUser) {
      localRealtime.broadcast('USER_ONLINE', {
        id: currentUser.id,
        name: currentUser.name,
        mood: currentUser.mood
      });
    }
  }, [currentUser]);

  const addMessageToState = (chatId, message) => {
    setMessages((prev) => {
      const currentList = prev[chatId] || [];
      if (currentList.some((m) => m.id === message.id)) return prev;
      return {
        ...prev,
        [chatId]: [...currentList, message]
      };
    });
  };

  const sendMessage = async (text) => {
    if (!currentUser || !text.trim() || !activeChat) return;

    const newMsg = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderMood: currentUser.mood,
      text: text.trim(),
      timestamp: Date.now()
    };

    addMessageToState(activeChat.id, newMsg);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('messages').insert({
          id: newMsg.id,
          room_id: activeChat.id,
          sender_id: currentUser.id,
          sender_name: currentUser.name,
          sender_mood: currentUser.mood,
          content: text.trim(),
        });
      } catch (err) {
        console.error('Supabase send error:', err);
      }
    } else {
      localRealtime.broadcast('NEW_MESSAGE', {
        roomId: activeChat.id,
        message: newMsg
      });
    }
  };

  const createGroup = (name, description, category) => {
    const newGroup = {
      id: 'group-' + Date.now(),
      name,
      description,
      category: category || 'Support',
      members: currentUser ? [{ id: currentUser.id, name: currentUser.name, mood: currentUser.mood }] : []
    };
    setGroups((prev) => [...prev, newGroup]);
    if (!isSupabaseConfigured) {
      localRealtime.broadcast('NEW_GROUP', newGroup);
    }
    setActiveChat({
      type: 'group',
      id: newGroup.id,
      name: newGroup.name,
      description: newGroup.description,
      members: newGroup.members
    });
  };

  const joinGroup = (groupId) => {
    if (!currentUser) return;
    const userMember = { id: currentUser.id, name: currentUser.name, mood: currentUser.mood };

    setGroups((prev) =>
      prev.map((g) => {
        if (g.id === groupId) {
          const members = g.members || [];
          if (members.some((m) => m.id === currentUser.id)) return g;
          return { ...g, members: [...members, userMember] };
        }
        return g;
      })
    );

    localRealtime.broadcast('USER_JOINED_GROUP', { groupId, user: userMember });

    if (activeChat?.id === groupId) {
      setActiveChatState((prev) => ({
        ...prev,
        members: [...(prev.members || []), userMember]
      }));
    }
  };

  const startDM = (targetUser) => {
    if (!currentUser || targetUser.id === currentUser?.id) return;
    if (blockedUsers.some((b) => b.id === targetUser.id)) return;

    const ids = [currentUser.id, targetUser.id].sort();
    const dmId = `dm_${ids[0]}_${ids[1]}`;

    setActiveChat({
      type: 'dm',
      id: dmId,
      name: targetUser.name,
      description: `Private 1-on-1 Chat • Mood: ${targetUser.mood || 'Online'}`,
      targetUser: targetUser
    });
  };

  const updateUserName = (newName) => {
    if (!currentUser) return;
    const updated = { ...currentUser, name: newName };
    setCurrentUser(updated);
  };

  const updateUserMood = (newMood) => {
    if (!currentUser) return;
    const updated = { ...currentUser, mood: newMood };
    setCurrentUser(updated);
  };

  const blockUser = (userToBlock) => {
    if (!userToBlock || blockedUsers.some((b) => b.id === userToBlock.id)) return;
    setBlockedUsers((prev) => [...prev, { id: userToBlock.id, name: userToBlock.name }]);

    if (activeChat?.targetUser?.id === userToBlock.id) {
      setActiveChatState(null);
      setShowChatOnMobile(false);
    }
  };

  const unblockUser = (userId) => {
    setBlockedUsers((prev) => prev.filter((b) => b.id !== userId));
  };

  return (
    <ChatContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        activeChat,
        setActiveChat,
        showChatOnMobile,
        closeMobileChat,
        groups,
        messages,
        activeUsers: activeUsers.filter((u) => !blockedUsers.some((b) => b.id === u.id)),
        blockedUsers,
        blockUser,
        unblockUser,
        joinGroup,
        sendMessage,
        createGroup,
        startDM,
        updateUserName,
        updateUserMood
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);
