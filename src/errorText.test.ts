import { describe, expect, it } from "vitest";
import { errorText } from "./errorText";
import { StenoError } from "./steno";

describe("errorText", () => {
  it("maps_missing_and_outdated_to_translated_titles", () => {
    expect(errorText("fr", new StenoError({ kind: "missing" }))).toBe("Khairan est introuvable");
    expect(errorText("en", new StenoError({ kind: "missing" }))).toBe("Khairan was not found");
    expect(errorText("en", new StenoError({ kind: "outdated" }))).toBe("Update Khairan");
  });

  it("uses_the_message_otherwise", () => {
    expect(errorText("fr", new StenoError({ kind: "failed", message: "base verrouillée" }))).toBe("base verrouillée");
    expect(errorText("fr", new StenoError({ kind: "host", code: "X", message: "boom" }))).toBe("boom");
    expect(errorText("fr", new Error("plain"))).toBe("plain");
    expect(errorText("fr", "str")).toBe("str");
  });
});
