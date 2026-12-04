<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { DefaultService as SecretService, type Secret } from "../lib";
import {
  applyFix,
  fixFor,
  hintFor,
  type SecretUsage,
  type SecretUse,
  type SecretUses,
} from "../value-hints";
import { Button } from "core-fe-lib/components-shadcn/ui/button";
import { Label } from "core-fe-lib/components-shadcn/ui/label";
import { Textarea } from "core-fe-lib/components-shadcn/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "core-fe-lib/components-shadcn/ui/dialog";
import { Check, Loader2 } from "lucide-vue-next";

const props = defineProps<{ secret: Secret | null; usage: SecretUsage }>();
const emit = defineEmits<{ (e: "close"): void; (e: "replaced"): void }>();

const { t } = useI18n();

type Blocked = "oauth" | "owned" | "elsewhere";
interface Result {
  name: string;
  ok: boolean | null;
  message: string;
}

const info = ref<SecretUses | null>(null);
const blocked = ref<Blocked | null>(null);
const loading = ref(false);
const value = ref("");
const shown = ref(false);
const trimmed = ref(false);
const busy = ref(false);
const results = ref<Result[]>([]);
const error = ref("");
const done = ref(false);

const statusOf = (e: unknown) => (e as { status?: number })?.status;

watch(
  () => props.secret,
  async (secret) => {
    info.value = null;
    blocked.value = null;
    value.value = "";
    shown.value = false;
    trimmed.value = false;
    results.value = [];
    error.value = "";
    done.value = false;
    if (!secret || !props.usage.secretUses) return;
    loading.value = true;
    try {
      const got = await props.usage.secretUses(secret.id);
      if (props.secret !== secret) return;
      info.value = got;
      blocked.value = got.notEditable ?? null;
    } catch (e) {
      // Any other failure costs the hint and the test, not the replacement.
      if (props.secret === secret && statusOf(e) === 404)
        blocked.value = "elsewhere";
    } finally {
      if (props.secret === secret) loading.value = false;
    }
  },
  { immediate: true }
);

const label = (u: SecretUse) =>
  u.host ? `${u.connectionName} (${u.host})` : u.connectionName;

const testable = computed(() =>
  props.usage.testSecret
    ? (info.value?.uses ?? []).filter((u) => u.testable)
    : []
);
const refused = computed(() => results.value.filter((r) => r.ok === false));
const accepted = computed(() => results.value.filter((r) => r.ok === true));

const hint = computed(() => {
  if (!info.value) return "";
  const { hint: key, header } = hintFor(info.value);
  const scheme = info.value.currentScheme;
  const base = t(`secret.replace.hint.${key}`, { header, scheme });
  return key === "asCurrent" && scheme
    ? `${base} ${t("secret.replace.hint.startsWith", { scheme })}`
    : base;
});
const fix = computed(() =>
  info.value && !busy.value
    ? fixFor(info.value, value.value, refused.value.length > 0)
    : null
);
const fixText = computed(() => {
  if (!fix.value || !info.value) return "";
  const { hint: key, header } = hintFor(info.value);
  const reason =
    fix.value.kind === "add"
      ? "usuallyStarts"
      : key === "bearerAdded"
        ? "weAdd"
        : "keyAlone";
  return t(`secret.replace.fix.${reason}`, {
    header,
    scheme: fix.value.scheme,
  });
});

// A result is about the value that was tried, not the one being typed now.
watch(value, () => {
  if (busy.value) return;
  results.value = [];
  error.value = "";
  trimmed.value = false;
});

function onFix() {
  if (fix.value) value.value = applyFix(fix.value, value.value);
}

function onEnter(e: KeyboardEvent) {
  if (e.isComposing || value.value.includes("\n")) return;
  e.preventDefault();
  void submit(true);
}

async function tryOn(u: SecretUse, candidate: string): Promise<Result> {
  try {
    const r = await props.usage.testSecret!(u.connectionId, u.field, candidate);
    return { name: u.connectionName, ...r };
  } catch (e) {
    const err = e as { body?: { error?: string }; message?: string };
    return {
      name: u.connectionName,
      ok: false,
      message: err.body?.error ?? err.message ?? "",
    };
  }
}

async function submit(test: boolean) {
  const secret = props.secret;
  const candidate = value.value.trim();
  if (!secret || !candidate || busy.value || loading.value) return;
  busy.value = true;
  error.value = "";
  const removed = candidate !== value.value;
  value.value = candidate;
  try {
    if (test && testable.value.length) {
      results.value = await Promise.all(
        testable.value.map((u) => tryOn(u, candidate))
      );
      if (refused.value.length) return;
    }
    await SecretService.replaceSecretValue(secret.id, { value: candidate });
    done.value = true;
    emit("replaced");
  } catch (e) {
    const err = e as { body?: { error?: string; message?: string } };
    error.value =
      statusOf(e) === 409
        ? t("secret.replace.changed")
        : statusOf(e) === 404
          ? t("secret.replace.blocked.elsewhere")
          : t("secret.replace.failed", {
              reason: err.body?.error ?? err.body?.message ?? "",
            });
  } finally {
    trimmed.value = removed;
    busy.value = false;
  }
}

function onOpenChange(open: boolean) {
  if (!open && !busy.value) emit("close");
}
</script>

<template>
  <Dialog :open="!!secret" @update:open="onOpenChange">
    <DialogContent class="sm:max-w-lg" data-test="replace-secret">
      <DialogHeader>
        <DialogTitle>{{ t("secret.replace.title") }}</DialogTitle>
        <DialogDescription class="break-all font-mono text-xs">
          {{ secret?.name }}
        </DialogDescription>
      </DialogHeader>

      <div
        v-if="loading"
        class="flex justify-center py-6"
        role="status"
        :aria-label="t('secret.picker.loading')"
      >
        <Loader2 class="h-5 w-5 animate-spin text-primary" />
      </div>

      <p v-else-if="blocked" class="text-sm" data-test="replace-blocked">
        {{ t(`secret.replace.blocked.${blocked}`) }}
      </p>

      <div v-else-if="done" class="space-y-2 text-sm" role="status">
        <p class="flex items-start gap-2 font-medium">
          <Check class="mt-0.5 h-4 w-4 shrink-0 text-success" />
          {{ t("secret.replace.done") }}
        </p>
        <template v-if="accepted.length">
          <p v-for="r in accepted" :key="r.name">
            {{ t("secret.replace.accepted", { name: r.name }) }}
          </p>
          <p class="text-muted-foreground">
            {{ t("secret.replace.notRights") }}
          </p>
        </template>
        <p v-else class="text-muted-foreground">
          {{ t("secret.replace.runSomething") }}
        </p>
        <p v-if="trimmed" class="text-muted-foreground">
          {{ t("secret.replace.trimmed") }}
        </p>
      </div>

      <form
        v-else
        id="replace-secret-form"
        class="min-w-0 space-y-3"
        @submit.prevent="submit(true)"
      >
        <div v-if="info" class="text-sm" data-test="replace-uses">
          <template v-if="info.uses.length">
            {{ t("secret.replace.usedBy") }}
            <ul class="list-inside list-disc">
              <li v-for="u in info.uses" :key="u.connectionId + u.field">
                {{ label(u) }}
              </li>
            </ul>
          </template>
          <template v-else>{{ t("secret.replace.unused") }}</template>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <Label for="replace-secret-value">
              {{ t("secret.replace.newValue") }}
            </Label>
            <button
              type="button"
              class="text-xs text-primary hover:underline"
              :aria-pressed="shown"
              aria-controls="replace-secret-value"
              @click="shown = !shown"
            >
              {{ t(shown ? "secret.replace.hide" : "secret.replace.show") }}
            </button>
          </div>
          <!-- A textarea, because a private key or a service account's JSON has
               several lines and a password input drops their breaks. -->
          <Textarea
            id="replace-secret-value"
            v-model="value"
            rows="2"
            class="min-h-0 break-all font-mono text-xs"
            :class="{ '[-webkit-text-security:disc]': !shown }"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            data-1p-ignore
            data-lpignore="true"
            :readonly="busy"
            :aria-invalid="refused.length > 0"
            aria-describedby="replace-secret-hint replace-secret-result"
            @keydown.enter="onEnter"
          />
          <p
            id="replace-secret-hint"
            class="text-xs text-muted-foreground"
            data-test="replace-hint"
          >
            {{ hint }}
          </p>
          <div
            v-if="fix"
            class="flex flex-wrap items-center gap-2 text-xs text-warning"
            role="status"
            data-test="replace-fix"
          >
            {{ fixText }}
            <Button type="button" variant="outline" size="sm" @click="onFix">
              {{ t(`secret.replace.fix.${fix.kind}`, { scheme: fix.scheme }) }}
            </Button>
          </div>
        </div>

        <div
          id="replace-secret-result"
          class="space-y-1 text-sm"
          aria-live="polite"
        >
          <template v-if="refused.length">
            <p
              v-for="r in refused"
              :key="r.name"
              class="break-words text-error"
            >
              {{
                t("secret.replace.refused", { name: r.name, reason: r.message })
              }}
            </p>
            <p>{{ t("secret.replace.stillInUse") }}</p>
          </template>
          <p v-if="error" class="break-words text-error">{{ error }}</p>
          <p v-if="trimmed" class="text-muted-foreground">
            {{ t("secret.replace.trimmed") }}
          </p>
          <p
            v-if="!testable.length"
            class="text-xs text-muted-foreground"
            data-test="replace-untestable"
          >
            {{ t("secret.replace.untestable") }}
          </p>
        </div>
      </form>

      <DialogFooter class="gap-2">
        <Button v-if="blocked || done" @click="emit('close')">
          {{ t("secret.replace.close") }}
        </Button>
        <template v-else-if="!loading">
          <Button variant="outline" :disabled="busy" @click="emit('close')">
            {{ t("actions.cancel") }}
          </Button>
          <Button
            v-if="refused.length"
            variant="outline"
            :disabled="busy"
            @click="submit(false)"
          >
            {{ t("secret.replace.anyway") }}
          </Button>
          <Button
            type="submit"
            form="replace-secret-form"
            :disabled="busy || !value.trim()"
          >
            <Loader2 v-if="busy" class="mr-2 h-4 w-4 animate-spin" />
            {{
              t(
                refused.length
                  ? "secret.replace.again"
                  : testable.length
                    ? "secret.replace.testAndReplace"
                    : "secret.replace.replace"
              )
            }}
          </Button>
        </template>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
