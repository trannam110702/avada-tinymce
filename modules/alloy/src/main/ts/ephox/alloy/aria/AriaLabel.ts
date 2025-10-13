import { Fun, Id } from "avada-ephox-katamari";
import { Attribute, type SugarElement } from "avada-ephox-sugar";

export const labelledBy = (
  labelledElement: SugarElement<Element>,
  labelElement: SugarElement<Element>
): void => {
  const labelId = Attribute.getOpt(labelledElement, "id").fold(() => {
    const id = Id.generate("dialog-label");
    Attribute.set(labelElement, "id", id);
    return id;
  }, Fun.identity);

  Attribute.set(labelledElement, "aria-labelledby", labelId);
};
