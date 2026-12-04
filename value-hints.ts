/** How a connection puts a secret on the wire, which decides what to paste. */
export type SentAs = "as_typed" | "bearer_added" | "basic" | "other";

export interface SecretUse {
  connectionId: string;
  connectionName: string;
  /** The secret field this secret fills. */
  field: string;
  host: string;
  testable: boolean;
  sentAs: SentAs;
  /** Set when sentAs is "as_typed". */
  header: string;
}

export interface SecretUses {
  /** The current value's first word, when it is one. */
  currentScheme: string;
  /** Why no value may be pasted; absent when one may. */
  notEditable?: "oauth" | "owned";
  uses: SecretUse[];
}

/** Supplied by the host, which knows the connections; this library does not. */
export interface SecretUsage {
  secretUses?: (secretId: string) => Promise<SecretUses>;
  /** ok null: this connection could not be tested. */
  testSecret?: (
    connectionId: string,
    field: string,
    value: string
  ) => Promise<{ ok: boolean | null; message: string }>;
}

export type Hint =
  | "typedWithScheme"
  | "typedNoScheme"
  | "keyAlone"
  | "bearerAdded"
  | "basic"
  | "asCurrent";

export type Fix = { kind: "add" | "remove"; scheme: string };

const isAuthorization = (header: string) =>
  header.toLowerCase() === "authorization";

/** The one way every use sends the value, or null when they differ. */
function commonUse(u: SecretUses): SecretUse | null {
  const [first, ...rest] = u.uses;
  if (!first) return null;
  const same = rest.every(
    (x) =>
      x.sentAs === first.sentAs &&
      x.header.toLowerCase() === first.header.toLowerCase()
  );
  return same ? first : null;
}

export function hintFor(u: SecretUses): { hint: Hint; header: string } {
  const use = commonUse(u);
  const header = use?.header ?? "";
  switch (use?.sentAs) {
    case "as_typed":
      if (!isAuthorization(header)) return { hint: "keyAlone", header };
      return {
        hint: u.currentScheme ? "typedWithScheme" : "typedNoScheme",
        header,
      };
    case "bearer_added":
      return { hint: "bearerAdded", header };
    case "basic":
      return { hint: "basic", header };
    default:
      return { hint: "asCurrent", header };
  }
}

const startsWith = (value: string, scheme: string) =>
  new RegExp(`^${scheme}\\s+\\S`, "i").test(value);

/** Still typing the scheme word itself: too early to say it is missing. */
const typingScheme = (value: string, scheme: string) =>
  `${scheme} `.toLowerCase().startsWith(value.toLowerCase());

/**
 * What to propose for the value as typed. `refused` is whether a connection has
 * just refused it: the only reason to propose a scheme the current value does
 * not have.
 */
export function fixFor(
  u: SecretUses,
  typed: string,
  refused: boolean
): Fix | null {
  const value = typed.trim();
  if (!value) return null;
  const { hint } = hintFor(u);
  if (hint === "typedWithScheme" || (hint === "typedNoScheme" && refused)) {
    const scheme = u.currentScheme || "Bearer";
    const has = /^[A-Za-z][\w-]*\s+\S/.test(value);
    return has || typingScheme(value, scheme) ? null : { kind: "add", scheme };
  }
  if (
    hint === "bearerAdded" ||
    (hint === "keyAlone" && u.currentScheme !== "Bearer")
  ) {
    return startsWith(value, "Bearer")
      ? { kind: "remove", scheme: "Bearer" }
      : null;
  }
  return null;
}

export function applyFix(fix: Fix, typed: string): string {
  const value = typed.trim();
  return fix.kind === "add"
    ? `${fix.scheme} ${value}`
    : value.replace(new RegExp(`^${fix.scheme}\\s+`, "i"), "");
}
