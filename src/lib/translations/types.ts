export interface Dictionary {
  /** Visible text, keyed by the exact English text shown on the page. */
  text: Record<string, string>;
  /** Form placeholders, keyed by the English placeholder. */
  placeholders: Record<string, string>;
  /** Optional rules for text that contains numbers. */
  patterns?: Array<[RegExp, string]>;
}
