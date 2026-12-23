import type { CompileToFormulaIssueCode, FormulaEvalIssueCode } from '../models';

/** Every text the calculator shows, or gives to a screen reader. One object per language implements it. */
export interface CalculatorTexts {
  /** Shown below the input when it cannot be worked out */
  readonly issues: Readonly<Record<CompileToFormulaIssueCode | FormulaEvalIssueCode, string>>;

  /** Text on the keys; all other keys carry symbols, which are the same in every language */
  readonly keyLabels: {
    /** Abbreviation of "fraction", shown behind an arrow */
    readonly evaluateFraction: string;
  };

  /** Tooltips of the buttons, which also name them for screen readers */
  readonly tooltips: {
    readonly history: string;
    readonly undo: string;
    readonly redo: string;
    readonly close: string;
    readonly showNavigation: string;
    readonly hideNavigation: string;
    readonly moveUp: string;
    readonly moveDown: string;
    readonly moveLeft: string;
    readonly moveRight: string;
    readonly openingParenthesis: string;
    readonly closingParenthesis: string;
    readonly pi: string;
    readonly exponent: string;
    readonly root: string;
    readonly square: string;
    readonly squareRoot: string;
    readonly fraction: string;
    readonly compositeFraction: string;
    readonly clearAll: string;
    readonly backspace: string;
    /** Followed by the digit */
    readonly digit: string;
    readonly toggleSign: string;
    readonly decimalSeparator: string;
    readonly add: string;
    readonly subtract: string;
    readonly divide: string;
    readonly multiply: string;
    readonly evaluateDecimal: string;
    readonly evaluateFraction: string;
  };
}
