"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

interface SavedContextType {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

const SavedContext = createContext<SavedContextType>({
  savedIds: [],
  toggleSave: () => {},
  isSaved: () => false,
});

const STORAGE_KEY = "liveinluxury_saved_villas";
const EMPTY_IDS: string[] = [];
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_IDS;

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_IDS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_IDS;
    return cachedParsed;
  } catch {
    return EMPTY_IDS;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_IDS;
}

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const savedIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleSave = (id: string) => {
    const current = getSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    try {
      const serialized = JSON.stringify(next);
      localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = next;
      listeners.forEach((cb) => cb());
    } catch {
      // ignore storage errors
    }
  };

  const isSaved = (id: string) => savedIds.includes(id);

  return (
    <SavedContext.Provider value={{ savedIds, toggleSave, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSavedVillas() {
  return useContext(SavedContext);
}
