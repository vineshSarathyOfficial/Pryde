'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

type NavbarContextType = {
  handleBack: (() => void) | null;
  setHandleBack: (fn: (() => void) | null) => void;
};

const NavbarContext = createContext<NavbarContextType | undefined>(undefined);

export const NavbarProvider = ({ children }: { children: ReactNode }) => {
  const [handleBack, setHandleBack] = useState<(() => void) | null>(null);

  return (
    <NavbarContext.Provider value={{ handleBack, setHandleBack }}>
      {children}
    </NavbarContext.Provider>
  );
};

export const useNavbar = () => {
  const context = useContext(NavbarContext);
  if (context === undefined) {
    throw new Error('useNavbar must be used within a NavbarProvider');
  }
  return context;
};
