import type { AlloyComponent } from "avada-ephox-alloy";
import { Css } from "avada-ephox-sugar";

const forceInitialSize = (comp: AlloyComponent): void =>
  Css.set(comp.element, "width", Css.get(comp.element, "width"));

export { forceInitialSize };
