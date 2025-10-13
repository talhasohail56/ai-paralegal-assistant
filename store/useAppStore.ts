import { create } from 'zustand';
import { ChatMessage, Source, Highlight, DiffChange, DashboardMetrics } from '@/types';

interface AppState {
  // Navigation
  activePanel: string;
  setActivePanel: (panel: string) => void;
  
  // Chat
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
  
  // Sources
  sources: Source[];
  setSources: (sources: Source[]) => void;
  
  // Highlights
  highlights: Highlight[];
  setHighlights: (highlights: Highlight[]) => void;
  
  // Diff
  diffChanges: DiffChange[];
  setDiffChanges: (changes: DiffChange[]) => void;
  
  // Dashboard
  metrics: DashboardMetrics | null;
  setMetrics: (metrics: DashboardMetrics) => void;
  
  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Navigation
  activePanel: 'dashboard',
  setActivePanel: (panel) => set({ activePanel: panel }),
  
  // Chat
  messages: [],
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  clearMessages: () => set({ messages: [] }),
  
  // Sources
  sources: [],
  setSources: (sources) => set({ sources }),
  
  // Highlights
  highlights: [],
  setHighlights: (highlights) => set({ highlights }),
  
  // Diff
  diffChanges: [],
  setDiffChanges: (changes) => set({ diffChanges: changes }),
  
  // Dashboard
  metrics: null,
  setMetrics: (metrics) => set({ metrics }),
  
  // UI State
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
