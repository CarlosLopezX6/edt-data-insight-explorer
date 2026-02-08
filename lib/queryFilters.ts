import { parseAsStringEnum } from "nuqs"
import type { Category, Zone, TimePeriod } from "@/mock/data"


export const categoryParser = parseAsStringEnum<Category>([
  "all",
  "calzado",
  "ropa",
  "accesorios",
  "electronica",
]);

export const zoneParser = parseAsStringEnum<Zone>([
    "all",
    "norte",
    "centro",
    "sur",
    "occidente",
]);

export const periodParser = parseAsStringEnum<TimePeriod>([
    "7d",
    "14d",
    "30d",
    "90d",
]);