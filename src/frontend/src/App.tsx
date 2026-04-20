import { CustomRulesEditor } from "@/components/CustomRulesEditor";
import { TransliterationPanel } from "@/components/TransliterationPanel";
import { Separator } from "@/components/ui/separator";
import { useCustomRules } from "@/hooks/useCustomRules";
import { useTransliteration } from "@/hooks/useTransliteration";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000 } },
});

function JawiApp() {
  const { rules, addRule, updateRule, deleteRule } = useCustomRules();
  const {
    input,
    output,
    copied,
    charCount,
    maxChars,
    handleInputChange,
    handleClear,
    handleCopy,
  } = useTransliteration(rules);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center shrink-0">
              <span className="text-primary-foreground text-xs font-bold font-display">
                ج
              </span>
            </div>
            <span className="font-display font-semibold text-foreground text-lg tracking-tight">
              Hikmat
            </span>
          </div>
          <nav>
            <a
              href="https://ms.wikipedia.org/wiki/Tulisan_Jawi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              data-ocid="header.docs_link"
            >
              Documentation
            </a>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col gap-10">
        <TransliterationPanel
          input={input}
          output={output}
          charCount={charCount}
          maxChars={maxChars}
          copied={copied}
          onInputChange={handleInputChange}
          onClear={handleClear}
          onCopy={handleCopy}
        />

        <Separator className="bg-border" />

        <CustomRulesEditor
          rules={rules}
          onAdd={addRule}
          onUpdate={updateRule}
          onDelete={deleteRule}
        />
      </main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between flex-wrap gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            Rumi ↔ Jawi Transliteration Tool
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <JawiApp />
    </QueryClientProvider>
  );
}
