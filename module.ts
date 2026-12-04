import type { HubModule } from "core-fe-lib/components-shadcn/shell/types";
import { secretRoutes } from "./routes";
import { getSecretLinks, type SecretNavSection } from "./links";
import type { SecretUsage } from "./value-hints";
import enUS from "./i18n/en-US";
import fr from "./i18n/fr";
import es from "./i18n/es";
import it from "./i18n/it";
import de from "./i18n/de";
import pt from "./i18n/pt";

export interface SecretModuleOptions extends SecretUsage {
  requiredFeature?: string;
  adminOnly?: boolean;
  landingPath?: string;
  landingPriority?: number;
  navIcon?: string;
  /** File Secrets as one entry of a shared section (e.g. Settings, next to
   *  the other keys) instead of a section of its own. A shared section sits
   *  where its first contributor is registered, so register this module after
   *  the section's anchor. */
  section?: SecretNavSection;
}

export function createSecretModule(opts: SecretModuleOptions = {}): HubModule {
  return {
    id: "secret",
    name: "Secret",
    adminOnly: opts.adminOnly ?? true,
    requiredFeature: opts.requiredFeature,
    landingPath: opts.landingPath,
    landingPriority: opts.landingPriority,
    routes: (layouts) =>
      secretRoutes(layouts.MainLayout, {
        secretUses: opts.secretUses,
        testSecret: opts.testSecret,
      }),
    navLinks: (ctx) =>
      getSecretLinks(ctx.t, opts.navIcon ?? "lock", opts.section),
    messages: { "en-US": enUS, fr, es, it, de, pt },
  };
}
