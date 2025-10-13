import { FocusTools } from "avada-ephox-agar";
import { SugarDocument, type SugarElement } from "avada-ephox-sugar";

const pAssertFocusOnItem = (
  label: string,
  selector: string
): Promise<SugarElement<HTMLElement>> =>
  FocusTools.pTryOnSelector(
    `Focus should be on: ${label}`,
    SugarDocument.getDocument(),
    selector
  );

export { pAssertFocusOnItem };
