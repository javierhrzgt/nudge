import { describe, it, expect } from "vitest";
import { invitationLink } from "./invitationLink";

describe("invitationLink", () => {
  it("Arma el enlace normal", () => {
    const result = invitationLink("https://nudge.app", "abc");

    expect(result).toBe("https://nudge.app/invite/abc");
  });
  it("Quita la barra final del origen", () => {
    const result = invitationLink("https://nudge.app/", "abc");

    expect(result).toBe("https://nudge.app/invite/abc");
  });
});
