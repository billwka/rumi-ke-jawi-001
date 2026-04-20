import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Check, Copy, X } from "lucide-react";

interface TransliterationPanelProps {
  input: string;
  output: string;
  charCount: number;
  maxChars: number;
  copied: boolean;
  onInputChange: (value: string) => void;
  onClear: () => void;
  onCopy: () => void;
}

export function TransliterationPanel({
  input,
  output,
  charCount,
  maxChars,
  copied,
  onInputChange,
  onClear,
  onCopy,
}: TransliterationPanelProps) {
  return (
    <section className="w-full" aria-label="Transliteration Panel">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Rumi Input */}
        <div className="flex flex-col gap-2">
          <div>
            <h2 className="text-title-md font-display text-foreground">
              Rumi Input
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Type or paste your Latin-based Malay text.
            </p>
          </div>
          <div className="relative">
            <Textarea
              data-ocid="transliteration.input"
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="Enter Rumi text here... (e.g., 'Selamat petang')"
              className="min-h-[200px] resize-none text-base font-body leading-relaxed border-input focus-visible:ring-ring transition-smooth"
              aria-label="Rumi input text"
            />
            {input && (
              <button
                type="button"
                data-ocid="transliteration.clear_button"
                onClick={onClear}
                className="absolute top-2 right-2 p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                aria-label="Clear input"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span
              className={
                charCount >= maxChars ? "text-destructive font-medium" : ""
              }
              aria-live="polite"
            >
              {charCount} / {maxChars} characters
            </span>
            {charCount >= maxChars && (
              <span className="text-destructive text-xs">
                Character limit reached
              </span>
            )}
          </div>
        </div>

        {/* Jawi Output */}
        <div className="flex flex-col gap-2">
          <div>
            <h2 className="text-title-md font-display text-foreground">
              Jawi Output
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Transliterated result in Jawi script.
            </p>
          </div>
          <div
            data-ocid="transliteration.output"
            dir="rtl"
            lang="ms-Arab"
            className={`
              min-h-[200px] w-full rounded-md border border-input bg-muted/30 px-3 py-2
              text-base leading-relaxed font-body break-words
              ${output ? "text-foreground" : "text-muted-foreground"}
            `}
            aria-label="Jawi output text"
            aria-live="polite"
          >
            {output || (
              <span dir="rtl" className="text-muted-foreground select-none">
                نگار (e.g., Output will appear here)
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {output ? `${[...output].length} characters` : "Characters: 0"}
            </span>
            <Button
              data-ocid="transliteration.copy_button"
              variant={copied ? "outline" : "default"}
              size="sm"
              onClick={onCopy}
              disabled={!output}
              className={`
                gap-1.5 transition-smooth
                ${
                  copied
                    ? "border-accent text-accent hover:bg-accent/10"
                    : "bg-accent hover:bg-accent/90 text-accent-foreground"
                }
              `}
              aria-label={copied ? "Copied to clipboard" : "Copy Jawi output"}
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
