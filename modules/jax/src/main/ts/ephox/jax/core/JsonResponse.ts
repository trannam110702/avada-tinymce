import { Result } from "avada-ephox-katamari";

export const create = (text: string): Result<any, string> => {
  try {
    const parsed = JSON.parse(text);
    return Result.value(parsed);
  } catch {
    return Result.error("Response was not JSON.");
  }
};
