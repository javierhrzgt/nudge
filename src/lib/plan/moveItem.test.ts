import { describe, it, expect } from "vitest";
import { moveItem } from "./moveItem";

describe("moveItem", () => {
  it("Subir intercambia con el anterior", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "c", "up");

    expect(result).toEqual([
      { id: "c", position: 2 },
      { id: "b", position: 3 },
    ]);
  });
  it("Bajar intercambia con el siguiente", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "a", "down");

    expect(result).toEqual([
      { id: "b", position: 1 },
      { id: "a", position: 2 },
    ]);
  });
  it("El primero no puede subir -> []", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "a", "up");

    expect(result).toEqual([]);
  });
  it("El ultimo no puede bajar -> []", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "c", "down");

    expect(result).toEqual([]);
  });
  it("Un id que no existe -> []", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "d", "up");

    expect(result).toEqual([]);
  });
  it("Lista de un solo elemento -> []", () => {
    const items = [{ id: "a", position: 1 }];

    const result = moveItem(items, "a", "down");

    expect(result).toEqual([]);
  });
  it("Con huecos (por ejemplo 1,5,9): bajar el de 1 se intercambia con el de 5", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 5 },
      { id: "c", position: 9 },
    ];

    const result = moveItem(items, "a", "down");

    expect(result).toEqual([
      { id: "b", position: 1 },
      { id: "a", position: 5 },
    ]);
  });
  it("Lista desordenada: mismo resultado que ordenada", () => {
    const items = [
      { id: "c", position: 3 },
      { id: "a", position: 1 },
      { id: "b", position: 2 },
    ];

    const result = moveItem(items, "c", "up");

    expect(result).toEqual([
      { id: "c", position: 2 },
      { id: "b", position: 3 },
    ]);
  });
  it("No modifica la lista de entrada", () => {
    const items = [
      { id: "c", position: 3 },
      { id: "a", position: 1 },
      { id: "b", position: 2 },
    ];

    moveItem(items, "c", "up");

    expect(items).toEqual([
      { id: "c", position: 3 },
      { id: "a", position: 1 },
      { id: "b", position: 2 },
    ]);
  });

  it("Bajar hacia el ultimo lugar", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "b", "down");

    expect(result).toEqual([
      { id: "c", position: 2 },
      { id: "b", position: 3 },
    ]);
  });

  it("Subir hacia el primer lugar", () => {
    const items = [
      { id: "a", position: 1 },
      { id: "b", position: 2 },
      { id: "c", position: 3 },
    ];

    const result = moveItem(items, "b", "up");

    expect(result).toEqual([
      { id: "b", position: 1 },
      { id: "a", position: 2 },
    ]);
  });
});
