import React from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const initialAdminState = {
  isAuthenticated: false,
  contactEmail: 'info@zimrobotics.com',
  subscriptionEmail: 'subscriptions@example.com',
  mapCoordinates: '-17.8252, 31.0335', // Default to Harare
  socialLinks: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  paypalClientId: '',
};

const useAdminStore = create(
  persist(
    (set) => ({
      ...initialAdminState,
      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),
      updateSettings: (newSettings) => set((state) => ({ ...state, ...newSettings })),
    }),
    {
      name: 'admin-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAdminStore;