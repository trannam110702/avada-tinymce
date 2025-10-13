import { FieldSchema, ValueType } from "avada-ephox-boulder";
import { Fun } from "avada-ephox-katamari";

import AnchorSchema from "../../positioning/mode/AnchorSchema";

const TransitionSchema = [
  FieldSchema.requiredArrayOf("classes", ValueType.string),
  FieldSchema.defaultedStringEnum("mode", "all", [
    "all",
    "layout",
    "placement",
  ]),
];

export const PositionSchema = [
  FieldSchema.defaulted("useFixed", Fun.never),
  FieldSchema.option("getBounds"),
];

export const PlacementSchema = [
  FieldSchema.requiredOf("anchor", AnchorSchema),
  FieldSchema.optionObjOf("transition", TransitionSchema),
];
