import React, { createContext, useState, useEffect, useCallback, useContext, ReactNode } from 'react';

// In a real app, user data would come from an auth solution like Privy or Neynar.
const MOCK_USER = { fid: 194, username: 'woj.eth' };

const getTodayDateString = () => new Date().toISOString().split('T')[0];

interface AppContextType {
  user: { fid: number; username: string } | null;
  streak: number;
  showStreakAnimation: boolean;
  handleDailyWin: () => void;
  signIn: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ fid: number; username: string } | null>(null);
  const [streak, setStreak] = useState(0);
  const [showStreakAnimation, setShowStreakAnimation] = useState(false);

  useEffect(() => {
    setUser(MOCK_USER);

    try {
      const lastWinDate = localStorage.getItem('farnect_lastWinDate');
      const storedStreak = parseInt(localStorage.getItem('farnect_streak') || '0', 10);
      
      if (lastWinDate) {
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);
        
        const lastWin = new Date(lastWinDate + 'T00:00:00');

        if (lastWin.toDateString() !== yesterday.toDateString() && lastWin.toDateString() !== today.toDateString()) {
          setStreak(0);
          localStorage.setItem('farnect_streak', '0');
        } else {
          setStreak(storedStreak);
        }
      }
    } catch (e) {
      console.error("Could not process streak from localStorage", e);
      setStreak(0);
    }
  }, []);

  const handleDailyWin = useCallback(() => {
    const today = getTodayDateString();
    const lastWinDate = localStorage.getItem('farnect_lastWinDate');

    if (lastWinDate !== today) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        setShowStreakAnimation(true);
        localStorage.setItem('farnect_streak', newStreak.toString());
        localStorage.setItem('farnect_lastWinDate', today);
        setTimeout(() => setShowStreakAnimation(false), 2000);
    }
  }, [streak]);

  const signIn = () => setUser(MOCK_USER);

  const value = {
    user,
    streak,
    showStreakAnimation,
    handleDailyWin,
    signIn,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
