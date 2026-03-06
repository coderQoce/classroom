import React, { createContext, useContext, useMemo, useState } from 'react';

import type { ClassLevel } from '../navigation/types';

type Session = {
  isAuthenticated: boolean;
  classLevel: ClassLevel | null;
  lastTestScore: number | null;
  likedCourseIds: string[];
  friends: Friend[];
  chats: Chat[];
  login: () => void;
  logout: () => void;
  setClassLevel: (level: ClassLevel) => void;
  setLastTestScore: (score: number) => void;
  toggleLikedCourse: (courseId: string) => void;
  isCourseLiked: (courseId: string) => boolean;
  toggleFriend: (friendId: string) => void;
  startPrivateChat: (friendId: string) => string;
  archiveChat: (chatId: string) => void;
  unarchiveChat: (chatId: string) => void;
  deleteChat: (chatId: string) => void;
};

export type Friend = {
  id: string;
  name: string;
  classLabel: string;
  avatarColor: string;
  isFriend: boolean;
};

export type Chat = {
  id: string;
  type: 'private' | 'group';
  title: string;
  avatarColor: string;
  archived: boolean;
  friendId?: string;
  lastMessage: string;
  time: string;
  unread: number;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [classLevel, setClassLevelState] = useState<ClassLevel | null>(null);
  const [lastTestScore, setLastTestScoreState] = useState<number | null>(null);
  const [likedCourseIds, setLikedCourseIds] = useState<string[]>([]);
  const [friends, setFriends] = useState<Friend[]>([
    { id: 'p1', name: 'Aisha', classLabel: 'JSS2', avatarColor: '#60A5FA', isFriend: true },
    { id: 'p2', name: 'Emeka', classLabel: 'SSS1', avatarColor: '#A78BFA', isFriend: true },
    { id: 'p3', name: 'Tunde', classLabel: 'JSS1', avatarColor: '#34D399', isFriend: false },
    { id: 'p4', name: 'Zainab', classLabel: 'SSS2', avatarColor: '#FBBF24', isFriend: false },
  ]);
  const [chats, setChats] = useState<Chat[]>([
    {
      id: 'g1',
      type: 'group',
      title: 'JSS Study Group',
      avatarColor: '#22D3EE',
      archived: false,
      lastMessage: 'Who understands Algebra topic 2?',
      time: '23:10',
      unread: 2,
    },
    {
      id: 'c_p1',
      type: 'private',
      title: 'Aisha',
      avatarColor: '#60A5FA',
      archived: false,
      friendId: 'p1',
      lastMessage: 'Did you finish the assignment?',
      time: '18:05',
      unread: 0,
    },
  ]);

  const value = useMemo<Session>(
    () => ({
      isAuthenticated,
      classLevel,
      lastTestScore,
      likedCourseIds,
      friends,
      chats,
      login: () => setAuthenticated(true),
      logout: () => setAuthenticated(false),
      setClassLevel: (level) => setClassLevelState(level),
      setLastTestScore: (score) => setLastTestScoreState(score),
      toggleLikedCourse: (courseId) =>
        setLikedCourseIds((prev) => (prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId])),
      isCourseLiked: (courseId) => likedCourseIds.includes(courseId),
      toggleFriend: (friendId) =>
        setFriends((prev) => prev.map((p) => (p.id === friendId ? { ...p, isFriend: !p.isFriend } : p))),
      startPrivateChat: (friendId) => {
        const existing = chats.find((c) => c.type === 'private' && c.friendId === friendId);
        if (existing) return existing.id;

        const friend = friends.find((f) => f.id === friendId);
        const id = `c_${friendId}`;
        const title = friend?.name ?? 'Chat';
        const avatarColor = friend?.avatarColor ?? '#60A5FA';
        setChats((prev) => [
          {
            id,
            type: 'private',
            title,
            avatarColor,
            archived: false,
            friendId,
            lastMessage: 'Say hi 👋',
            time: 'now',
            unread: 0,
          },
          ...prev,
        ]);
        return id;
      },
      archiveChat: (chatId) => setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, archived: true } : c))),
      unarchiveChat: (chatId) => setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, archived: false } : c))),
      deleteChat: (chatId) => setChats((prev) => prev.filter((c) => c.id !== chatId)),
    }),
    [isAuthenticated, classLevel, lastTestScore, likedCourseIds, friends, chats]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
