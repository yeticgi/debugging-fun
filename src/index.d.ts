export interface DebuggingFunOptions {
  debuggingFun: boolean;
  container?: HTMLElement;
}

/** Mount an opt-in browser diagnostics overlay. Returns a cleanup function. */
export declare function debuggingFun(options?: boolean | DebuggingFunOptions): () => void;
export default debuggingFun;
