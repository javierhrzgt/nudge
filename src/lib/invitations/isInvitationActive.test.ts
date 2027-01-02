import { describe, it, expect } from "vitest";
import { isInvitationActive } from "./isInvitationActive";

describe("isInvitationActive", () => {
  it("Pendiente y con fecha futura", () => {
    const now = new Date("2027-01-01T12:00:00Z");
    const result = isInvitationActive(
      {
        status: "pending",
        expires_at: "2027-01-08T12:00:00Z",
      },
      now,
    );

    expect(result).toBe(true);
  });
  it("Pendiente pero caducada", () => {
    const now = new Date("2027-01-01T12:00:00Z");
    const result = isInvitationActive(
      {
        status: "pending",
        expires_at: "2026-12-31T12:00:00Z",
      },
      now,
    );

    expect(result).toBe(false);
  });
  it("Aceptada y con fecha futura", () => {
    const now = new Date("2027-01-01T12:00:00Z");
    const result = isInvitationActive(
      {
        status: "accepted",
        expires_at: "2027-01-10T12:00:00Z",
      },
      now,
    );

    expect(result).toBe(false);
  });
  it("Cancelada y con fecha futura", () => {
    const now = new Date("2027-01-01T12:00:00Z");
    const result = isInvitationActive(
      {
        status: "cancelled",
        expires_at: "2027-01-08T12:00:00Z",
      },
      now,
    );

    expect(result).toBe(false);
  });
  it("El limite, expires_at exactamente igual a now", () => {
    const now = new Date("2027-01-01T12:00:00Z");
    const result = isInvitationActive(
      {
        status: "pending",
        expires_at: "2027-01-01T12:00:00Z",
      },
      now,
    );

    expect(result).toBe(false);
  });
});
