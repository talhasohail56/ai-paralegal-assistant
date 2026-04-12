import { create } from 'zustand';
import { ChatMessage, Source, Highlight, DiffChange, DashboardMetrics, UserProfile, DocumentRecord } from '@/types';

interface AppState {
  // Navigation
  activePanel: string;
  setActivePanel: (panel: string) => void;

  // User
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;

  // Chat
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
  chatSessionId: string | null;
  setChatSessionId: (id: string | null) => void;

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

  // Documents
  documents: DocumentRecord[];
  setDocuments: (docs: DocumentRecord[]) => void;
  selectedDocument: DocumentRecord | null;
  setSelectedDocument: (doc: DocumentRecord | null) => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Navigation
  activePanel: 'dashboard',
  setActivePanel: (panel) => set({ activePanel: panel }),

  // User
  user: null,
  setUser: (user) => set({ user }),

  // Chat
  messages: [],
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  clearMessages: () => set({ messages: [] }),
  chatSessionId: null,
  setChatSessionId: (id) => set({ chatSessionId: id }),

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

  // Documents
  documents: [],
  setDocuments: (docs) => set({ documents: docs }),
  selectedDocument: null,
  setSelectedDocument: (doc) => set({ selectedDocument: doc }),

  // UI State
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
