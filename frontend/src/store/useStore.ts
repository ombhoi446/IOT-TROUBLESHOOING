import { create } from "zustand";

interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
  avatar?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  sources?: string[];
  confidence?: number;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

interface AppStore {
  user: User | null;
  isAuthenticated: boolean;
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  isLoading: boolean;
  theme: "dark" | "light";
  sidebarOpen: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (v: boolean) => void;
  setCurrentSession: (s: ChatSession | null) => void;
  setSessions: (s: ChatSession[]) => void;
  addMessage: (sessionId: string, msg: Message) => void;
  setLoading: (v: boolean) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}

export const useStore = create<AppStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  currentSession: null,
  sessions: [],
  isLoading: false,
  theme: "dark",
  sidebarOpen: true,
  setUser: (user) => set({ user }),
  setAuthenticated: (v) => set({ isAuthenticated: v }),
  setCurrentSession: (s) => set({ currentSession: s }),
  setSessions: (s) => set({ sessions: s }),
  addMessage: (sessionId, msg) => {
    const sessions = get().sessions.map((s) =>
      s.id === sessionId
        ? { ...s, messages: [...s.messages, msg], updatedAt: msg.timestamp }
        : s
    );
    const currentSession = get().currentSession;
    if (currentSession?.id === sessionId) {
      set({
        currentSession: {
          ...currentSession,
          messages: [...currentSession.messages, msg],
        },
        sessions,
      });
    } else {
      set({ sessions });
    }
  },
  setLoading: (v) => set({ isLoading: v }),
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
