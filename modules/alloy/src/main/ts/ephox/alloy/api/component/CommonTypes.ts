import type { Result } from "avada-ephox-katamari";

import type { AlloyComponent } from "./ComponentApi";

export type LazySink = (comp: AlloyComponent) => Result<AlloyComponent, any>;
