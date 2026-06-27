"use client";
import { createContext, useContext, useState } from "react";
import DonateModal from "./DonateModal";

const DonateCtx = createContext<{ open: () => void } | null>(null);
export const useDonate = () => {
  const c = useContext(DonateCtx);
  if (!c) throw new Error("useDonate must be used inside DonateProvider");
  return c;
};

export default function DonateProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DonateCtx.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      {isOpen && <DonateModal onClose={() => setIsOpen(false)} />}
    </DonateCtx.Provider>
  );
}