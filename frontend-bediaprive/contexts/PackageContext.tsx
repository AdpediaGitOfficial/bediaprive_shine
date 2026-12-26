"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface PackageContextType {
  selectedPackageId: string | null;
  setSelectedPackageId: (id: string | null) => void;
}

const PackageContext = createContext<PackageContextType | undefined>(undefined);

export function PackageProvider({ children }: { children: ReactNode }) {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  return (
    <PackageContext.Provider value={{ selectedPackageId, setSelectedPackageId }}>
      {children}
    </PackageContext.Provider>
  );
}

export function usePackageContext() {
  const context = useContext(PackageContext);
  if (context === undefined) {
    throw new Error("usePackageContext must be used within a PackageProvider");
  }
  return context;
}
