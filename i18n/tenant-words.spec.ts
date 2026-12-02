import { expect, it } from "vitest";
import { wrongTenantWordsIn } from "core-fe-lib/components-shadcn/i18n/tenant-words";

it("calls a tenant an organization in every text (office#433)", () => {
  const files = import.meta.glob(["./*.ts", "!**/*.spec.ts"], { eager: true });
  expect(Object.keys(files).length).toBeGreaterThan(1);
  expect(wrongTenantWordsIn(files)).toEqual([]);
});
