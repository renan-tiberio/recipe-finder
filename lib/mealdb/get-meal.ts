import { cacheLife } from "next/cache";
import { lookupMeal } from "./api";

// A published recipe almost never changes, so one API call per recipe per day is enough.
export const getMeal = async ({ id }: { id: string }) => {
  "use cache";
  cacheLife("days");
  return lookupMeal({ id });
};
