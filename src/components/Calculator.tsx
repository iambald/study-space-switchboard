import { useState } from "react";
import { initialCalcState, isUnlock, pressKey } from "@/lib/calculator";
import { cn } from "@/lib/utils";

const KEYS = [
  "C", "±", "%", "÷",
  "7", "8", "9", "×",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "=",
] as const;

const LABELS: Record<string, string> = {
  C: "Clear",
  "±": "Plus or minus",
  "%": "Percent",
  "÷": "Divide",
  "×": "Multiply",
  "-": "Minus",
  "+": "Plus",
  ".": "Decimal point",
  "=": "Equals",
};

export function Calculator({ onUnlock }: { onUnlock: () => void }) {
  const [state, setState] = useState(initialCalcState);

  const press = (key: string) => {
    if (isUnlock(state, key)) {
      setState(initialCalcState);
      onUnlock();
      return;
    }
    setState((s) => pressKey(s, key));
  };

  return (
    <section
      aria-label="Calculator"
      className="w-full max-w-xs rounded-3xl border border-border bg-card p-5 shadow-soft"
      onKeyDown={(e) => {
        const map: Record<string, string> = { "*": "×", "/": "÷", Enter: "=", Escape: "C" };
        const key = map[e.key] ?? e.key;
        if (/^[0-9.+\-=×÷C%]$/.test(key)) {
          e.preventDefault();
          press(key);
        }
      }}
    >
      <output
        data-testid="calc-display"
        aria-live="polite"
        className="mb-4 block truncate rounded-2xl bg-muted px-4 py-5 text-right font-mono text-3xl tabular-nums text-foreground"
      >
        {state.display}
      </output>
      <div className="grid grid-cols-4 gap-2">
        {KEYS.map((key) => {
          const isOp = "÷×-+".includes(key);
          return (
            <button
              key={key}
              type="button"
              aria-label={LABELS[key] ?? key}
              onClick={() => press(key)}
              className={cn(
                "h-14 rounded-2xl text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95",
                key === "0" && "col-span-2",
                key === "="
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : isOp
                    ? "bg-accent text-accent-foreground hover:bg-accent/70"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/70",
              )}
            >
              {key}
            </button>
          );
        })}
      </div>
    </section>
  );
}
