import { Fun } from "avada-ephox-katamari";
import type { SugarElement } from "avada-ephox-sugar";

// Used for atomic testing where window is not available.
const element: <T>(elem: SugarElement<T>) => SugarElement<T> = Fun.identity;

export { element };
