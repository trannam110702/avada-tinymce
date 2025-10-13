import {
  type FieldProcessor,
  FieldSchema,
  StructureSchema,
} from "avada-ephox-boulder";

export default [
  FieldSchema.requiredArrayOf(
    "events",
    StructureSchema.objOf([
      FieldSchema.requiredString("native"),
      FieldSchema.requiredString("simulated"),
    ])
  ),
] as FieldProcessor[];
