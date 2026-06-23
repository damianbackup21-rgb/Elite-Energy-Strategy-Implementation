'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LeadData } from './leadScoring';

interface RechnerContextType {
  data: Partial<LeadData>;
  updateData: (updates: Partial<LeadData>) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const RechnerContext = createContext<RechnerContextType | undefined>(undefined);

export function RechnerProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Partial<LeadData>>({
    interesse: [],
  });
  const [currentStep, setCurrentStep] = useState(1);

  const updateData = (updates: Partial<LeadData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => Math.max(1, prev - 1));

  return (
    <RechnerContext.Provider
      value={{ data, updateData, currentStep, setCurrentStep, nextStep, prevStep }}
    >
      {children}
    </RechnerContext.Provider>
  );
}

export function useRechner() {
  const context = useContext(RechnerContext);
  if (context === undefined) {
    throw new Error('useRechner must be used within a RechnerProvider');
  }
  return context;
}
