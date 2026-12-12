export type Operator = "+" | "-" | "×" | "÷";

export type CalcState = {
  display: string;
  stored: number | null;
  operator: Operator | null;
  /** True when the next digit should start a new number. */
  fresh: boolean;
};

export const initialCalcState: CalcState = {
  display: "0",
  stored: null,
  operator: null,
  fresh: true,
};

function compute(a: number, b: number, op: Operator): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? NaN : a / b;
  }
}

function format(n: number): string {
  if (!Number.isFinite(n)) return "Error";
  return String(parseFloat(n.toPrecision(12)));
}

/** The number to type before pressing "=" to open the hidden tab. */
export const PASSCODE = "836";

/** True when pressing `key` now should unlock: the display shows exactly the passcode, typed on its own, and the key is "=". */
export function isUnlock(state: CalcState, key: string): boolean {
  return key === "=" && state.operator === null && state.display === PASSCODE;
}

/** Keys: digits, ".", an operator, "=", "C", "±", "%". */
export function pressKey(state: CalcState, key: string): CalcState {
  if (key === "C") return initialCalcState;
  if (state.display === "Error") {
    if (!/^[0-9.]$/.test(key)) return state;
    state = initialCalcState;
  }

  if (/^[0-9]$/.test(key)) {
    const display = state.fresh || state.display === "0" ? key : state.display + key;
    return { ...state, display, fresh: false };
  }
  if (key === ".") {
    if (state.fresh) return { ...state, display: "0.", fresh: false };
    if (state.display.includes(".")) return state;
    return { ...state, display: state.display + "." };
  }
  if (key === "±") return { ...state, display: format(-parseFloat(state.display)) };
  if (key === "%") return { ...state, display: format(parseFloat(state.display) / 100) };

  const current = parseFloat(state.display);
  if (key === "+" || key === "-" || key === "×" || key === "÷") {
    if (state.operator && state.stored !== null && !state.fresh) {
      const result = compute(state.stored, current, state.operator);
      const display = format(result);
      if (display === "Error") return { ...initialCalcState, display };
      return { display, stored: result, operator: key, fresh: true };
    }
    return { ...state, stored: current, operator: key, fresh: true };
  }
  if (key === "=") {
    if (!state.operator || state.stored === null) return { ...state, fresh: true };
    const display = format(compute(state.stored, current, state.operator));
    return { display, stored: null, operator: null, fresh: true };
  }
  return state;
}
