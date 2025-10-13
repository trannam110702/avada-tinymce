import type { SimpleSpec } from "avada-ephox-alloy";
import type { Dialog } from "avada-ephox-bridge";
import { Arr } from "avada-ephox-katamari";

import type { UiFactoryBackstageShared } from "../../backstage/Backstage";

type GridSpec = Omit<Dialog.Grid, "type">;

export const renderGrid = (
  spec: GridSpec,
  backstage: UiFactoryBackstageShared
): SimpleSpec => ({
  dom: {
    tag: "div",
    classes: ["tox-form__grid", `tox-form__grid--${spec.columns}col`],
  },
  components: Arr.map(spec.items, backstage.interpreter),
});
