import type { SimpleSpec } from "avada-ephox-alloy";
import type { Dialog } from "avada-ephox-bridge";
import { Arr } from "avada-ephox-katamari";

import type { UiFactoryBackstageShared } from "../../backstage/Backstage";

type BarSpec = Omit<Dialog.Bar, "type">;

export const renderBar = (
  spec: BarSpec,
  backstage: UiFactoryBackstageShared
): SimpleSpec => ({
  dom: {
    tag: "div",
    classes: ["tox-bar", "tox-form__controls-h-stack"],
  },
  components: Arr.map(spec.items, backstage.interpreter),
});
