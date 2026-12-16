import React, { createContext, useContext, useEffect, useState } from 'react';

interface SavedContextValue {
  savedSlugs: string[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleSaved: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  clearSaved: () => void;
}

const STORAGE_KEY = 'jiani_curiosity_shop_saved_v1';

const SavedContext = createContext<SavedContextValue | null>(null);

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage quota / private mode issues gracefully
    }
  }, [savedSlugs]);

  const toggleSaved = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isSaved = (slug: string) => savedSlugs.includes(slug);
  const clearSaved = () => setSavedSlugs([]);

  return (
    <SavedContext.Provider
      value={{ savedSlugs, drawerOpen, setDrawerOpen, toggleSaved, isSaved, clearSaved }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved must be used inside SavedProvider');
  return ctx;
}
