import {
  type FieldProcessor,
  FieldSchema,
  StructureSchema,
  ValueType,
} from "avada-ephox-boulder";
import { Result } from "avada-ephox-katamari";

export default [
  FieldSchema.requiredOf(
    "others",
    StructureSchema.setOf(Result.value, ValueType.anyValue())
  ),
] as FieldProcessor[];
