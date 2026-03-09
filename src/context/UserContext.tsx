'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export interface UserPreferences {
  skillLevel: SkillLevel;
  favoriteSpots: string[];
  homeLocation: string;
}

interface UserContextType {
  preferences: UserPreferences;
  updateSkillLevel: (level: SkillLevel) => void;
  toggleFavorite: (spotId: string) => void;
  isFavorite: (spotId: string) => boolean;
  setHomeLocation: (location: string) => void;
}

const defaultPreferences: UserPreferences = {
  skillLevel: 'intermediate',
  favoriteSpots: [],
  homeLocation: 'Rio de Janeiro',
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);

  useEffect(() => {
    const saved = localStorage.getItem('surfPreferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('surfPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const updateSkillLevel = (level: SkillLevel) => {
    setPreferences(prev => ({ ...prev, skillLevel: level }));
  };

  const toggleFavorite = (spotId: string) => {
    setPreferences(prev => ({
      ...prev,
      favoriteSpots: prev.favoriteSpots.includes(spotId)
        ? prev.favoriteSpots.filter(id => id !== spotId)
        : [...prev.favoriteSpots, spotId],
    }));
  };

  const isFavorite = (spotId: string) => {
    return preferences.favoriteSpots.includes(spotId);
  };

  const setHomeLocation = (location: string) => {
    setPreferences(prev => ({ ...prev, homeLocation: location }));
  };

  return (
    <UserContext.Provider value={{ preferences, updateSkillLevel, toggleFavorite, isFavorite, setHomeLocation }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
