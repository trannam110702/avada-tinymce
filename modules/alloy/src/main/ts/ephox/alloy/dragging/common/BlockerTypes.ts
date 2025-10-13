import type { EventArgs } from "avada-ephox-sugar";

import type { AlloyComponent } from "../../api/component/ComponentApi";

export interface BlockerDragApi<T extends Event> {
  drop: (comp: AlloyComponent) => void;
  delayDrop: (comp: AlloyComponent) => void;
  forceDrop: (comp: AlloyComponent) => void;
  move: (evt: EventArgs<T>) => void;
}
