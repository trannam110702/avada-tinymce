import type { ColourTypes } from "avada-ephox-acid";
import type { CustomEvent, SliderTypes } from "avada-ephox-alloy";
import { Id } from "avada-ephox-katamari";

const fieldsUpdate = Id.generate("rgb-hex-update");
const sliderUpdate = Id.generate("slider-update");
const paletteUpdate = Id.generate("palette-update");

export interface SliderUpdateEvent extends CustomEvent {
  readonly value: SliderTypes.SliderValueY;
}

export interface PaletteUpdateEvent extends CustomEvent {
  readonly value: SliderTypes.SliderValueXY;
}

export interface FieldsUpdateEvent extends CustomEvent {
  readonly hex: ColourTypes.Hex;
}

export { fieldsUpdate, sliderUpdate, paletteUpdate };
