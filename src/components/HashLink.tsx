"use client";
import { useRouter, usePathname } from "next/navigation";

export default function HashLink({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  function go(e: React.MouseEvent) {
    e.preventDefault();
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${id}`); // navigate home; the browser resolves the hash on arrival
    }
  }
  return <a href={`/#${id}`} onClick={go} className={className}>{children}</a>;
}