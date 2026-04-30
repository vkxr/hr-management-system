import { customAlphabet } from "nanoid";

export function uniqueId(size = 21) {
  return customAlphabet(
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    size,
  )();
}

export function isNumeric(value: any): boolean {
  return value !== "" && !Number.isNaN(Number(value));
}

export const normalizeEmptyStrings = (obj: any) => {
  Object.keys(obj).forEach((key) => {
    if (typeof obj[key] === "string" && obj[key].trim() === "") {
      obj[key] = null;
    }
  });
  return obj;
};
