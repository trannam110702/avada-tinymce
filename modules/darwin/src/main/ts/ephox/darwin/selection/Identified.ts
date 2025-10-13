import type { Optional } from "avada-ephox-katamari";
import type { SugarElement } from "avada-ephox-sugar";

export interface Identified {
  readonly boxes: Optional<SugarElement<HTMLTableCellElement>[]>;
  readonly start: SugarElement<HTMLTableCellElement>;
  readonly finish: SugarElement<HTMLTableCellElement>;
}

export interface IdentifiedExt {
  readonly boxes: SugarElement<HTMLTableCellElement>[];
  readonly start: SugarElement<HTMLTableCellElement>;
  readonly finish: SugarElement<HTMLTableCellElement>;
}
