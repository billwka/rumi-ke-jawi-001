import { transliterate } from "@/lib/transliteration";
import type { CustomRule } from "@/lib/transliteration";
import { useCallback, useMemo, useState } from "react";

const MAX_CHARS = 1000;

export function useTransliteration(customRules: CustomRule[]) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () => transliterate(input, customRules),
    [input, customRules],
  );

  const handleInputChange = useCallback((value: string) => {
    if (value.length <= MAX_CHARS) {
      setInput(value);
    }
  }, []);

  const handleClear = useCallback(() => {
    setInput("");
    setCopied(false);
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: create a temporary textarea
      const el = document.createElement("textarea");
      el.value = output;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }, [output]);

  return {
    input,
    output,
    copied,
    charCount: input.length,
    maxChars: MAX_CHARS,
    handleInputChange,
    handleClear,
    handleCopy,
  };
}
