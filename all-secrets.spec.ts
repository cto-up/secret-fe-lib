import { beforeEach, describe, expect, it, vi } from "vitest";

const listSecrets = vi.hoisted(() => vi.fn());
vi.mock("./lib", () => ({ DefaultService: { listSecrets } }));

import { allSecrets } from "./all-secrets";

// office#840
describe("every secret, over pages of 100", () => {
  beforeEach(() => listSecrets.mockReset());

  it.each([
    [0, 1],
    [99, 1],
    [100, 2],
    [230, 3],
  ])("%i secrets take %i calls", async (total, calls) => {
    const names = Array.from({ length: total }, (_, i) => ({ name: `s${i}` }));
    listSecrets.mockImplementation(
      async (_s, _c, _t, page: number, size: number) =>
        names.slice((page - 1) * size, page * size)
    );
    expect(await allSecrets("smtp")).toEqual(names);
    expect(listSecrets).toHaveBeenCalledTimes(calls);
    expect(listSecrets).toHaveBeenCalledWith(
      undefined,
      "smtp",
      undefined,
      1,
      100
    );
  });
});
