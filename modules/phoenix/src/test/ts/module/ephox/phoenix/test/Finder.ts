import type { Gene, TestUniverse } from "avada-ephox-boss";
import { Arr } from "avada-ephox-katamari";

const get = (universe: TestUniverse, id: string): Gene => {
  return universe
    .find(universe.get(), id)
    .getOrDie('Test element "' + id + '" not found');
};

const getAll = (universe: TestUniverse, ids: string[]): Gene[] => {
  return Arr.map(ids, (id) => {
    return get(universe, id);
  });
};

export { get, getAll };
