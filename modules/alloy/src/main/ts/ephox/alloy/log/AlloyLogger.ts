import { type SugarElement, Truncate } from "avada-ephox-sugar";

const element = (elem: SugarElement<Node>): string => Truncate.getHtml(elem);

export { element };
