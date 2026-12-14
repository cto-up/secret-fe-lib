import { DefaultService as SecretService, type Secret } from "./lib";

const PAGE_SIZE = 100;

// The API gives at most 100 secrets per page; these screens show them all.
export async function allSecrets(connectorType?: string): Promise<Secret[]> {
  const all: Secret[] = [];
  for (let page = 1; ; page++) {
    const rows =
      (await SecretService.listSecrets(
        undefined,
        connectorType,
        undefined,
        page,
        PAGE_SIZE
      )) ?? [];
    all.push(...rows);
    if (rows.length < PAGE_SIZE) return all;
  }
}
