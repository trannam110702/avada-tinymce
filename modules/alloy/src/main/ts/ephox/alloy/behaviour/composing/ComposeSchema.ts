import { type FieldProcessor, FieldSchema } from "avada-ephox-boulder";

const ComposeSchema: FieldProcessor[] = [FieldSchema.required("find")];

export { ComposeSchema };
