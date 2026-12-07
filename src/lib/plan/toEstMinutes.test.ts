import { describe, it, expect } from "vitest";
import { toEstMinutes } from "./toEstMinutes";

describe("toEstMinutes", () => {
  it("número entero se devuelve igual", () => {
    expect(toEstMinutes(15)).toBe(15);
  });
  it("el cero se devuelve como cero", () => {
    expect(toEstMinutes(0)).toBe(0);
  });
  it("un decimal no se redondea", () => {
    expect(toEstMinutes(15.3)).toBe(15.3);
  });
  it("cadena vacía es null", () => {
    expect(toEstMinutes("")).toBeNull();
  });
  it("texto no numérico es null", () => {
    expect(toEstMinutes("abc")).toBeNull();
  });
  it("NaN es null", () => {
    expect(toEstMinutes(NaN)).toBeNull();
  });
});
