import type { CustomRule } from "@/lib/transliteration";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "jawi-custom-rules";

function loadRules(): CustomRule[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CustomRule[];
  } catch {
    return [];
  }
}

function saveRules(rules: CustomRule[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
}

export function useCustomRules() {
  const [rules, setRules] = useState<CustomRule[]>(() => loadRules());

  // Persist on change
  useEffect(() => {
    saveRules(rules);
  }, [rules]);

  const addRule = useCallback((rumi: string, jawi: string) => {
    const newRule: CustomRule = {
      id: `rule-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      rumi: rumi.trim(),
      jawi: jawi.trim(),
    };
    setRules((prev) => [newRule, ...prev]);
  }, []);

  const updateRule = useCallback((id: string, rumi: string, jawi: string) => {
    setRules((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, rumi: rumi.trim(), jawi: jawi.trim() } : r,
      ),
    );
  }, []);

  const deleteRule = useCallback((id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  }, []);

  return { rules, addRule, updateRule, deleteRule };
}
