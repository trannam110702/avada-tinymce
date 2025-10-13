import type { SimpleSpec } from "avada-ephox-alloy";
import type { Dialog } from "avada-ephox-bridge";
import { Arr } from "avada-ephox-katamari";

import type { UiFactoryBackstage } from "../../backstage/Backstage";

export type PanelSpec = Omit<Dialog.Panel, "type">;

const renderPanel = (
  spec: PanelSpec,
  backstage: UiFactoryBackstage
): SimpleSpec => ({
  dom: {
    tag: "div",
    classes: spec.classes,
  },
  // All of the items passed through the form need to be put through the interpreter
  // with their form part preserved.
  components: Arr.map(spec.items, backstage.shared.interpreter),
});

export { renderPanel };
