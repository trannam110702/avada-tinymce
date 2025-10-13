import { FieldSchema } from "avada-ephox-boulder";
import { Fun } from "avada-ephox-katamari";

import * as TabbingTypes from "./TabbingTypes";

export default TabbingTypes.create(
  FieldSchema.customField("cyclic", Fun.always)
);
