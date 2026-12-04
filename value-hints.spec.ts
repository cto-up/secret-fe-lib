import { describe, expect, it } from "vitest";
import {
  applyFix,
  fixFor,
  hintFor,
  type SecretUse,
  type SecretUses,
} from "./value-hints";

const use = (sentAs: SecretUse["sentAs"], header = ""): SecretUse => ({
  connectionId: "c",
  connectionName: "lms",
  field: "auth_value",
  host: "api.example.com",
  testable: true,
  sentAs,
  header,
});
const uses = (currentScheme: string, ...u: SecretUse[]): SecretUses => ({
  currentScheme,
  uses: u,
});
const add = { kind: "add", scheme: "Bearer" };
const remove = { kind: "remove", scheme: "Bearer" };

describe("what to paste, from how it is sent", () => {
  it.each([
    [uses("Bearer", use("as_typed", "Authorization")), "typedWithScheme"],
    [uses("", use("as_typed", "authorization")), "typedNoScheme"],
    [uses("", use("as_typed", "X-API-Key")), "keyAlone"],
    [uses("", use("bearer_added")), "bearerAdded"],
    [uses("", use("basic")), "basic"],
    [uses("", use("other")), "asCurrent"],
    [uses("Bearer"), "asCurrent"],
    [
      uses("Bearer", use("as_typed", "Authorization"), use("bearer_added")),
      "asCurrent",
    ],
    [
      uses(
        "Bearer",
        use("as_typed", "Authorization"),
        use("as_typed", "authorization")
      ),
      "typedWithScheme",
    ],
  ])("%#", (u, hint) => expect(hintFor(u).hint).toBe(hint));
});

describe("what to propose", () => {
  const verbatim = uses("Bearer", use("as_typed", "Authorization"));
  const noScheme = uses("", use("as_typed", "Authorization"));
  const apiKey = uses("", use("as_typed", "X-API-Key"));
  const adds = uses("", use("bearer_added"));

  it.each([
    ["a key without its word", verbatim, "arch_1", false, add],
    ["a key with it", verbatim, "Bearer arch_1", false, null],
    ["a key with another word", verbatim, "Token arch_1", false, null],
    ["the word being typed", verbatim, "Bear", false, null],
    ["nothing typed", verbatim, "  ", false, null],
    ["the current value has no word", noScheme, "arch_1", false, null],
    ["…and a connection refused it", noScheme, "arch_1", true, add],
    ["Bearer in a key's own header", apiKey, "Bearer k", false, remove],
    ["a key in its own header", apiKey, "k", false, null],
    ["Bearer where we add it", adds, "bearer k", false, remove],
    ["a token where we add it", adds, "k", false, null],
    ["uses that differ", uses("", use("other")), "Bearer k", true, null],
  ])("%s", (_, u, typed, refused, fix) =>
    expect(fixFor(u, typed, refused)).toEqual(fix)
  );

  it("leaves Bearer in a header whose current value has it", () =>
    expect(
      fixFor(uses("Bearer", use("as_typed", "X-Auth")), "Bearer k", false)
    ).toBeNull());

  it("applies", () => {
    expect(applyFix({ kind: "add", scheme: "Bearer" }, " k ")).toBe("Bearer k");
    expect(applyFix({ kind: "remove", scheme: "Bearer" }, "bearer  k")).toBe(
      "k"
    );
  });
});
