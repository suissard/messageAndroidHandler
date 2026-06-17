import { create } from 'zustand';

export type ContactListType = 'AUTO' | 'SEMI_AUTO' | 'MANUAL' | 'IGNORE';

interface Contact {
  name: string;
  phoneNumber: string;
}

interface AppState {
  isOnboarded: boolean;
  webhookUrl: string;
  autoContacts: Contact[];
  semiAutoContacts: Contact[];
  manualContacts: Contact[];
  ignoreContacts: Contact[];
  unknownContactBehavior: ContactListType;
  startTime: string; // HH:mm format
  endTime: string;   // HH:mm format
  targetApps: string[]; // e.g. ['com.whatsapp', 'org.telegram.messenger']

  // Actions
  completeOnboarding: () => void;
  setWebhookUrl: (url: string) => void;
  setUnknownBehavior: (behavior: ContactListType) => void;
  setTimeRange: (start: string, end: string) => void;
  addTargetApp: (appPackage: string) => void;
  removeTargetApp: (appPackage: string) => void;
  addContactToList: (contact: Contact, listType: ContactListType) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnboarded: false,
  webhookUrl: 'https://your-n8n-instance.com/webhook/autoresponder',
  autoContacts: [],
  semiAutoContacts: [],
  manualContacts: [],
  ignoreContacts: [],
  unknownContactBehavior: 'SEMI_AUTO',
  startTime: '22:00',
  endTime: '07:00',
  targetApps: [],

  completeOnboarding: () => set({ isOnboarded: true }),
  setWebhookUrl: (url) => set({ webhookUrl: url }),
  setUnknownBehavior: (behavior) => set({ unknownContactBehavior: behavior }),
  setTimeRange: (start, end) => set({ startTime: start, endTime: end }),
  addTargetApp: (appPackage) =>
    set((state) => ({ targetApps: [...state.targetApps, appPackage] })),
  removeTargetApp: (appPackage) =>
    set((state) => ({ targetApps: state.targetApps.filter(app => app !== appPackage) })),
  addContactToList: (contact, listType) => set((state) => {
    // A more robust implementation would remove contact from other lists first
    switch(listType) {
      case 'AUTO': return { autoContacts: [...state.autoContacts, contact] };
      case 'SEMI_AUTO': return { semiAutoContacts: [...state.semiAutoContacts, contact] };
      case 'MANUAL': return { manualContacts: [...state.manualContacts, contact] };
      case 'IGNORE': return { ignoreContacts: [...state.ignoreContacts, contact] };
      default: return state;
    }
  }),
}));
