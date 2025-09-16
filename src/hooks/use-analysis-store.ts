"use client";

import { create } from 'zustand';

interface AnalysisState {
  url: string | null;
  results: any | null;
  setUrl: (url: string) => void;
  setResults: (results: any) => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  url: null,
  results: null,
  setUrl: (url) => set({ url }),
  setResults: (results) => set((state) => ({ ...state, results })),
}));
