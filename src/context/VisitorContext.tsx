import { site } from "@/config/site";

import React, { createContext, useContext, useState, useEffect } from "react";

interface VisitorContextType {
  count: number | null;
  isLoading: boolean;
}

const VisitorContext = createContext<VisitorContextType | undefined>(undefined);

export function VisitorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(site.visitorCounter.key.trim()));

  useEffect(() => {
    const { api, key } = site.visitorCounter;
    if (!key.trim()) return;
    let active = true;
    async function fetchCount() {
      try {
        const sessionKey = `portfolio:visited:${key}`;
        const visited = sessionStorage.getItem(sessionKey);
        const res = await fetch(`${api}/${visited ? "get" : "hit"}/${encodeURIComponent(key)}`);
        if (!res.ok) return;
        const { value } = await res.json();
        if (Number.isSafeInteger(value) && value >= 0) {
          sessionStorage.setItem(sessionKey, "true");
          if (active) setCount(value);
        }
      } catch {
        // The counter is optional when storage or the service is unavailable.
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void fetchCount();
    return () => { active = false; };
  }, []);

  return (
    <VisitorContext.Provider value={{ count, isLoading }}>
      {children}
    </VisitorContext.Provider>
  );
}

export function useVisitor() {
  const context = useContext(VisitorContext);

  if (context === undefined) {
    throw new Error(
      "useVisitor must be used within a VisitorProvider"
    );
  }

  return context;
}

