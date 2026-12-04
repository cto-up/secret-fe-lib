import { type Component } from "vue";
import { type RouteRecordRaw } from "vue-router";
import type { SecretUsage } from "./value-hints";

export function secretRoutes(
  MainLayout: Component,
  usage: SecretUsage = {}
): RouteRecordRaw {
  return {
    path: "/admin/secrets",
    component: MainLayout,
    children: [
      {
        path: "",
        component: () =>
          import("core-fe-lib/components-shadcn/layouts/PassthroughLayout.vue"),
        children: [
          {
            path: "",
            name: "admin-secrets",
            component: () => import("./components/SecretsAdminPage.vue"),
            props: () => usage,
            meta: { requiresAuth: true, adminOnly: true },
          },
        ],
      },
    ],
  };
}
