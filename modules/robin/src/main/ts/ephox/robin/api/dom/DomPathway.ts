import { DomUniverse } from "avada-ephox-boss";
import type { SugarElement } from "avada-ephox-sugar";

import * as Pathway from "../general/Pathway";

const universe = DomUniverse();

const simplify = (elements: SugarElement[]): SugarElement[] => {
  return Pathway.simplify(universe, elements);
};

export { simplify };
