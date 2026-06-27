"use client";
import { useDonate } from "./DonateProvider";

export default function DonateButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { open } = useDonate();
  return <button onClick={open} className={className}>{children}</button>;
}