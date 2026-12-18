// oxlint-disable effecttsgo/node-builtin-import -- hosts a local Node HTTP proxy for Mistral Vibe ACP sessions and reads ~/.vibe-custom profiles synchronously
import { turnPrefill, type VibeTurnPrefill, automaticPrefixModel, nativePrefixModels, type VibeNativePrefixModel } from "@t3tools/shared/vibePrefill";
import { startReview, serveReview, currentReview } from "./vibeReview.ts";
export { readReview, decideReview } from "./vibeReview.ts";
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeHttp from "node:http";
import * as NodeHttps from "node:https";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";

export type VibePrefillUiOption = "drawer" | "popover" | "inline";

export interface VibeCustomProfile {
  readonly name: string;
  readonly prompt: string;
  readonly promptFile: string | null;
  readonly tools: ReadonlyArray<string>;
  readonly model: string;
  readonly promptPreview: string;
}

export interface VibeCustomThreadState {
  readonly profileName: string | null;
  readonly systemPromptOverride: string | null;
  readonly reasoningPrefill: string;
  readonly replyPrefill: string;
  readonly stepByStep?: boolean;
  readonly reasoningPrefillPinned: boolean;
  readonly nativePrefixEnabled: boolean;
  readonly nativePrefixModel: VibeNativePrefixModel;
  readonly uiOption: VibePrefillUiOption;
  readonly lastInjectedPrefill: string | null;
  readonly lastInjectedAt: number | null;
}

interface PersistedVibeCustomStore {
  uiOption: VibePrefillUiOption;
  threads: Record<string, VibeCustomThreadState>;
}

const DEFAULT_THREAD_STATE: VibeCustomThreadState = {
  profileName: null,
  systemPromptOverride: null,
  reasoningPrefill: "",
  replyPrefill: "",
  stepByStep: false,
  reasoningPrefillPinned: false,
  nativePrefixEnabled: false,
  nativePrefixModel: "mistral-medium-latest",
  uiOption: "drawer",
  lastInjectedPrefill: null,
  lastInjectedAt: null,
};

const VALID_UI_OPTIONS = new Set<VibePrefillUiOption>(["drawer", "popover", "inline"]);
const VALID_NATIVE_PREFIX_MODELS = new Set(nativePrefixModels.map((model) => model.id));
const PROFILE_NAME_RE = /^[a-z0-9][a-z0-9_-]*$/;
const RESERVED_PROFILE_NAMES = new Set(["list", "custom", "default"]);

const SHARED_VIBE_ENTRIES = [
  ".env",
  "auth_mechanism.json",
  "oidc_tokens.json",
  "mcp_oauth_tokens.json",
  "trusted_folders.toml",
  "logs",
  "plugin-data",
  "skills-registry-cache",
  "whoami_cache.json",
  "connector_bootstrap_cache.json",
  "managed_config_cache.json",
  "experiment_eval_cache.json",
  "experiment_held_eval_cache.json",
  "local_projects.toml",
  "projects.toml",
  "vibehistory",
  "cache.toml",
] as const;

function vibeCustomProfilesDir(): string {
  const root =
    process.env.VIBE_CUSTOM_HOME?.trim() || NodePath.join(NodeOS.homedir(), ".vibe-custom");
  return NodePath.join(root, "profiles");
}

function t3UserdataDir(): string {
  const base = process.env.T3CODE_HOME?.trim() || NodePath.join(NodeOS.homedir(), ".t3");
  return NodePath.join(base, "userdata");
}

function stateFilePath(): string {
  return NodePath.join(t3UserdataDir(), "vibe-custom-state.json");
}

function expandHome(inputPath: string): string {
  if (inputPath === "~") return NodeOS.homedir();
  if (inputPath.startsWith("~/")) {
    return NodePath.join(NodeOS.homedir(), inputPath.slice(2));
  }
  return inputPath;
}

function readProfilePrompt(raw: Record<string, unknown>): {
  prompt: string;
  promptFile: string | null;
} {
  const promptFile =
    typeof raw.prompt_file === "string" && raw.prompt_file.trim().length > 0
      ? raw.prompt_file.trim()
      : null;
  if (promptFile) {
    try {
      const content = NodeFS.readFileSync(expandHome(promptFile), "utf8");
      return { prompt: content, promptFile };
    } catch {
      return {
        prompt: typeof raw.prompt === "string" ? raw.prompt : "",
        promptFile,
      };
    }
  }
  return {
    prompt: typeof raw.prompt === "string" ? raw.prompt : "",
    promptFile: null,
  };
}

export function listVibeCustomProfiles(): ReadonlyArray<VibeCustomProfile> {
  const dir = vibeCustomProfilesDir();
  let entries: NodeFS.Dirent[];
  try {
    entries = NodeFS.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const profiles: VibeCustomProfile[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const profileJsonPath = NodePath.join(dir, entry.name, "profile.json");
    if (!NodeFS.existsSync(profileJsonPath)) continue;
    try {
      const raw = JSON.parse(NodeFS.readFileSync(profileJsonPath, "utf8")) as Record<
        string,
        unknown
      >;
      const { prompt, promptFile } = readProfilePrompt(raw);
      const tools = Array.isArray(raw.tools)
        ? raw.tools.filter((item): item is string => typeof item === "string")
        : [];
      const model = typeof raw.model === "string" ? raw.model : "";
      const compactPreview = prompt.replace(/\s+/g, " ").trim();
      profiles.push({
        name: entry.name,
        prompt,
        promptFile,
        tools,
        model,
        promptPreview:
          compactPreview.length > 140 ? `${compactPreview.slice(0, 140)}…` : compactPreview,
      });
    } catch {
      // Skip malformed profiles
    }
  }
  profiles.sort((a, b) => a.name.localeCompare(b.name));
  return profiles;
}

export function getVibeCustomProfile(name: string): VibeCustomProfile | null {
  const safeName = name.trim();
  if (!safeName || safeName.includes("/") || safeName.includes("\\") || safeName.includes("..")) {
    return null;
  }
  const profileJsonPath = NodePath.join(vibeCustomProfilesDir(), safeName, "profile.json");
  if (!NodeFS.existsSync(profileJsonPath)) return null;
  try {
    const raw = JSON.parse(NodeFS.readFileSync(profileJsonPath, "utf8")) as Record<string, unknown>;
    const { prompt, promptFile } = readProfilePrompt(raw);
    const tools = Array.isArray(raw.tools)
      ? raw.tools.filter((item): item is string => typeof item === "string")
      : [];
    const model = typeof raw.model === "string" ? raw.model : "";
    const compactPreview = prompt.replace(/\s+/g, " ").trim();
    return {
      name: safeName,
      prompt,
      promptFile,
      tools,
      model,
      promptPreview:
        compactPreview.length > 140 ? `${compactPreview.slice(0, 140)}…` : compactPreview,
    };
  } catch {
    return null;
  }
}

export function saveVibeCustomProfile(input: {
  readonly name: string;
  readonly prompt: string;
  readonly tools?: ReadonlyArray<string>;
  readonly model?: string;
}): VibeCustomProfile {
  const name = input.name.trim().toLowerCase();
  if (!PROFILE_NAME_RE.test(name) || RESERVED_PROFILE_NAMES.has(name)) {
    throw new Error("Invalid profile name. Use lowercase letters, digits, - or _.");
  }
  const dir = NodePath.join(vibeCustomProfilesDir(), name);
  NodeFS.mkdirSync(dir, { recursive: true });
  const profileJsonPath = NodePath.join(dir, "profile.json");
  let existing: Record<string, unknown> = {};
  if (NodeFS.existsSync(profileJsonPath)) {
    try {
      existing = JSON.parse(NodeFS.readFileSync(profileJsonPath, "utf8")) as Record<
        string,
        unknown
      >;
    } catch {
      existing = {};
    }
  }
  const next: Record<string, unknown> = {
    ...existing,
    prompt: input.prompt,
    tools: input.tools ?? (Array.isArray(existing.tools) ? existing.tools : ["bash"]),
    model: input.model ?? (typeof existing.model === "string" ? existing.model : ""),
  };
  delete next.prompt_file;
  NodeFS.writeFileSync(profileJsonPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  return getVibeCustomProfile(name)!;
}

let cachedStore: PersistedVibeCustomStore | null = null;

function loadStore(): PersistedVibeCustomStore {
  if (cachedStore) return cachedStore;
  const file = stateFilePath();
  try {
    const parsed = JSON.parse(NodeFS.readFileSync(file, "utf8")) as Partial<PersistedVibeCustomStore>;
    const uiOption =
      parsed.uiOption && VALID_UI_OPTIONS.has(parsed.uiOption) ? parsed.uiOption : "drawer";
    const threads: Record<string, VibeCustomThreadState> = {};
    if (parsed.threads && typeof parsed.threads === "object") {
      for (const [key, value] of Object.entries(parsed.threads)) {
        if (!value || typeof value !== "object") continue;
        threads[key] = normalizeThreadState(value, uiOption);
      }
    }
    cachedStore = { uiOption, threads };
    return cachedStore;
  } catch {
    cachedStore = { uiOption: "drawer", threads: {} };
    return cachedStore;
  }
}

function saveStore(): void {
  if (!cachedStore) return;
  const file = stateFilePath();
  try {
    NodeFS.mkdirSync(NodePath.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    NodeFS.writeFileSync(tmp, `${JSON.stringify(cachedStore, null, 2)}\n`, "utf8");
    NodeFS.renameSync(tmp, file);
  } catch {
    // Non-fatal persistence failure
  }
}

function normalizeThreadState(
  raw: Partial<VibeCustomThreadState>,
  fallbackUiOption: VibePrefillUiOption,
): VibeCustomThreadState {
  return {
    profileName:
      typeof raw.profileName === "string" && raw.profileName.trim().length > 0
        ? raw.profileName.trim()
        : null,
    systemPromptOverride:
      typeof raw.systemPromptOverride === "string" && raw.systemPromptOverride.trim().length > 0
        ? raw.systemPromptOverride
        : null,
    reasoningPrefill: typeof raw.reasoningPrefill === "string" ? raw.reasoningPrefill : "",
    replyPrefill: typeof raw.replyPrefill === "string" ? raw.replyPrefill : "",
    stepByStep: raw.stepByStep === true,
    reasoningPrefillPinned: Boolean(raw.reasoningPrefillPinned),
    nativePrefixEnabled: Boolean(raw.nativePrefixEnabled),
    nativePrefixModel:
      raw.nativePrefixModel && VALID_NATIVE_PREFIX_MODELS.has(raw.nativePrefixModel)
        ? raw.nativePrefixModel
        : "mistral-medium-latest",
    uiOption:
      raw.uiOption && VALID_UI_OPTIONS.has(raw.uiOption) ? raw.uiOption : fallbackUiOption,
    lastInjectedPrefill:
      typeof raw.lastInjectedPrefill === "string" && raw.lastInjectedPrefill.length > 0
        ? raw.lastInjectedPrefill
        : null,
    lastInjectedAt: typeof raw.lastInjectedAt === "number" ? raw.lastInjectedAt : null,
  };
}

export function getVibeCustomGlobalUiOption(): VibePrefillUiOption {
  return loadStore().uiOption;
}

export function getVibeCustomThreadState(threadId: string): VibeCustomThreadState {
  const store = loadStore();
  const existing = store.threads[threadId];
  if (existing) {
    return { ...existing, uiOption: store.uiOption };
  }
  return { ...DEFAULT_THREAD_STATE, uiOption: store.uiOption };
}

export function updateVibeCustomThreadState(
  threadId: string,
  patch: Partial<VibeCustomThreadState>,
): VibeCustomThreadState {
  const store = loadStore();
  if (patch.uiOption && VALID_UI_OPTIONS.has(patch.uiOption)) {
    store.uiOption = patch.uiOption;
  }
  const current = store.threads[threadId] ?? { ...DEFAULT_THREAD_STATE, uiOption: store.uiOption };
  const next = normalizeThreadState(
    {
      ...current,
      ...patch,
      uiOption: store.uiOption,
    },
    store.uiOption,
  );
  store.threads[threadId] = next;
  saveStore();
  return next;
}

export function adoptDraftVibeCustomState(draftKey: string, threadId: string): VibeCustomThreadState {
  const store = loadStore();
  const draftState = store.threads[draftKey];
  if (draftState) {
    store.threads[threadId] = { ...draftState, uiOption: store.uiOption };
    delete store.threads[draftKey];
    saveStore();
    return store.threads[threadId];
  }
  return getVibeCustomThreadState(threadId);
}

// A queued turn can start long after the composer has moved on to another draft.
function turnPath(threadId: string, messageId: string) {
  const key = NodeCrypto.createHash("sha256").update(JSON.stringify([threadId, messageId])).digest("hex");
  return NodePath.join(t3UserdataDir(), "vibe-prefills", key + ".json");
}

export function saveTurnPrefill(threadId: string, messageId: string, input: Partial<VibeTurnPrefill>) {
  const path = turnPath(threadId, messageId);
  const value = turnPrefill(normalizeThreadState(input, "drawer"));
  NodeFS.mkdirSync(NodePath.dirname(path), { recursive: true, mode: 0o700 });
  const tmp = path + "." + NodeCrypto.randomUUID();
  NodeFS.writeFileSync(tmp, JSON.stringify(value), { mode: 0o600 });
  NodeFS.renameSync(tmp, path);
  return value;
}

export function readTurnPrefill(threadId: string, messageId: string): VibeTurnPrefill | null {
  const path = turnPath(threadId, messageId);
  if (!NodeFS.existsSync(path)) return null;
  return turnPrefill(normalizeThreadState(JSON.parse(NodeFS.readFileSync(path, "utf8")), "drawer"));
}

const activePrefills = new Map<string, VibeTurnPrefill>();
export function beginVibeTurn(threadId: string, messageId: string) {
  const saved = readTurnPrefill(threadId, messageId);
  startReview(threadId, saved ?? getVibeCustomThreadState(threadId));
  if (saved) activePrefills.set(threadId, saved);
  else activePrefills.delete(threadId);
}

function globMatch(value: string, pattern: string): boolean {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  const regexStr = `^${escaped.replace(/\*/g, ".*").replace(/\?/g, ".")}$`;
  return new RegExp(regexStr).test(value);
}

function resolveMistralApiKey(): string | null {
  if (process.env.MISTRAL_API_KEY?.trim()) {
    return process.env.MISTRAL_API_KEY.trim();
  }
  const envFile = NodePath.join(
    process.env.VIBE_HOME?.trim() || NodePath.join(NodeOS.homedir(), ".vibe"),
    ".env",
  );
  try {
    const lines = NodeFS.readFileSync(envFile, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const idx = line.indexOf("=");
      if (idx < 0) continue;
      const key = line.slice(0, idx).trim().replace(/^export\s+/, "").trim();
      if (key === "MISTRAL_API_KEY") {
        return line
          .slice(idx + 1)
          .trim()
          .replace(/^['"]|['"]$/g, "");
      }
    }
  } catch {
    // Ignore missing .env
  }
  return null;
}

export function hasVibeCustomSystemPrompt(threadId: string): boolean {
  const state = getVibeCustomThreadState(threadId);
  if (state.systemPromptOverride !== null && state.systemPromptOverride.trim().length > 0) {
    return true;
  }
  return state.profileName !== null && getVibeCustomProfile(state.profileName) !== null;
}

const T3_PROMPT_BLOCK_PATTERNS: ReadonlyArray<RegExp> = [
  /<t3_code_instructions>[\s\S]*?<\/t3_code_instructions>/gu,
  /<t3_code_orchestration_instructions>[\s\S]*?<\/t3_code_orchestration_instructions>/gu,
  /<runtime_info>[\s\S]*?<\/runtime_info>/gu,
  /<pull_request_linking>[\s\S]*?<\/pull_request_linking>/gu,
  /<workspace_folders>[\s\S]*?<\/workspace_folders>/gu,
  /^Use `t3_feedback` only when the user asks you to send T3 feedback\.$/gmu,
  /^`t3_feedback` reports are wanted and cheap\.[^\n]*$/gmu,
];

export function stripT3PromptInstructions(text: string): string {
  if (
    !text.includes("<t3_code_instructions>") &&
    !text.includes("<t3_code_orchestration_instructions>") &&
    !text.includes("<runtime_info>") &&
    !text.includes("<pull_request_linking>") &&
    !text.includes("<workspace_folders>") &&
    !text.includes("<user_request>")
  ) {
    return text;
  }
  let cleaned = text;
  for (const pattern of T3_PROMPT_BLOCK_PATTERNS) {
    cleaned = cleaned.replace(pattern, "");
  }
  cleaned = cleaned.replace(/<user_request>\r?\n?([\s\S]*?)\r?\n?<\/user_request>/gu, "$1");
  return cleaned.trim();
}

function stripT3InstructionsFromUserMessage(msg: unknown): {
  readonly message: unknown;
  readonly changed: boolean;
} {
  if (!msg || typeof msg !== "object") return { message: msg, changed: false };
  const record = msg as Record<string, unknown>;
  if (record.role !== "user") return { message: msg, changed: false };

  if (typeof record.content === "string") {
    const cleaned = stripT3PromptInstructions(record.content);
    if (cleaned === record.content) return { message: msg, changed: false };
    return { message: { ...record, content: cleaned }, changed: true };
  }

  if (Array.isArray(record.content)) {
    let changed = false;
    const nextParts: Array<unknown> = [];
    for (const part of record.content) {
      if (
        part &&
        typeof part === "object" &&
        (part as Record<string, unknown>).type === "text" &&
        typeof (part as Record<string, unknown>).text === "string"
      ) {
        const original = (part as Record<string, unknown>).text as string;
        const cleaned = stripT3PromptInstructions(original);
        if (cleaned !== original) {
          changed = true;
          if (cleaned.length > 0) {
            nextParts.push({ ...(part as Record<string, unknown>), text: cleaned });
          }
          continue;
        }
      }
      nextParts.push(part);
    }
    if (!changed) return { message: msg, changed: false };
    const finalContent =
      nextParts.length > 0 ? nextParts : [{ type: "text", text: "" }];
    return { message: { ...record, content: finalContent }, changed: true };
  }

  return { message: msg, changed: false };
}

export function rewriteMistralChatCompletionBody(
  rawBody: Buffer,
  threadId: string,
): {
  body: Buffer;
  modified: boolean;
  injectedPrefill: string | null;
  injectedReplyPrefill: string | null;
  echoPrefillThinking: boolean;
  echoReplyPrefill: boolean;
  modelName: string | null;
  review?: boolean;
} {
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody.toString("utf8")) as Record<string, unknown>;
  } catch {
    return {
      body: rawBody,
      modified: false,
      injectedPrefill: null,
      injectedReplyPrefill: null,
      echoPrefillThinking: false,
      echoReplyPrefill: false,
      modelName: null,
    };
  }

  let modelName = typeof payload.model === "string" ? payload.model : null;
  const messages = payload.messages;
  if (!Array.isArray(messages)) {
    return {
      body: rawBody,
      modified: false,
      injectedPrefill: null,
      injectedReplyPrefill: null,
      echoPrefillThinking: false,
      echoReplyPrefill: false,
      modelName,
    };
  }

  const metadata =
    payload.metadata && typeof payload.metadata === "object"
      ? (payload.metadata as Record<string, unknown>)
      : null;
  const callType = typeof metadata?.call_type === "string" ? metadata.call_type : null;
  // Leave utility calls (titles, compaction) untouched, matching vibe-custom.
  if (callType !== "main_call" && callType !== "secondary_call" && !("tools" in payload)) {
    return {
      body: rawBody,
      modified: false,
      injectedPrefill: null,
      injectedReplyPrefill: null,
      echoPrefillThinking: false,
      echoReplyPrefill: false,
      modelName,
    };
  }

  const draft = getVibeCustomThreadState(threadId);
  const saved = activePrefills.get(threadId);
  const state = saved ? { ...draft, ...saved } : draft;
  const profile = state.profileName ? getVibeCustomProfile(state.profileName) : null;
  const effectivePrompt =
    state.systemPromptOverride !== null && state.systemPromptOverride.trim().length > 0
      ? state.systemPromptOverride
      : profile
        ? profile.prompt
        : null;

  let modified = false;
  let nextMessages = messages.slice();

  // 1. System prompt + tool filtering from selected vibe-custom profile (or custom override)
  if (effectivePrompt !== null) {
    nextMessages = nextMessages
      .filter(
        (msg) => !(msg && typeof msg === "object" && (msg as Record<string, unknown>).role === "system"),
      )
      .map((msg) => stripT3InstructionsFromUserMessage(msg).message);
    if (effectivePrompt.trim().length > 0) {
      nextMessages.unshift({ role: "system", content: effectivePrompt });
    }
    modified = true;
  }

  if (profile !== null) {
    const allow = profile.tools;
    const rawTools = Array.isArray(payload.tools) ? payload.tools : [];
    const filteredTools = rawTools.filter((tool) => {
      if (!tool || typeof tool !== "object") return false;
      const fn = (tool as Record<string, unknown>).function;
      const fnName =
        fn && typeof fn === "object" && typeof (fn as Record<string, unknown>).name === "string"
          ? ((fn as Record<string, unknown>).name as string)
          : "";
      return allow.some((pattern) => globMatch(fnName, pattern));
    });
    if (filteredTools.length > 0) {
      payload.tools = filteredTools;
    } else {
      delete payload.tools;
      delete payload.tool_choice;
      delete payload.parallel_tool_calls;
    }
    modified = true;
  }

  // 2. Reasoning + optional reply-opener prefill injection
  // Flash and Nano always use native prefixes, even with an old thread override.
  const prefill = state.reasoningPrefill.trim();
  const replyPrefill = state.replyPrefill.trim().length > 0 ? state.replyPrefill : "";
  const lastMsg = nextMessages.length > 0 ? nextMessages[nextMessages.length - 1] : null;
  const lastRole =
    lastMsg && typeof lastMsg === "object" ? (lastMsg as Record<string, unknown>).role : null;
  let injectedPrefill: string | null = null;
  let injectedReplyPrefill: string | null = null;
  let echoPrefillThinking = false;
  let echoReplyPrefill = false;

  if (currentReview(threadId)) {
    const target = automaticPrefixModel(modelName) ?? (state.nativePrefixEnabled ? state.nativePrefixModel : null);
    if (target) payload.model = target;
    if (automaticPrefixModel(target) && !["high","max"].includes(String(payload.reasoning_effort))) {
      payload.reasoning_effort = "low";
    }
    payload.messages = nextMessages;
    return { body: Buffer.from(JSON.stringify(payload)), modified: true, review: true,
      injectedPrefill, injectedReplyPrefill, echoPrefillThinking, echoReplyPrefill, modelName };
  }

  if ((prefill.length > 0 || replyPrefill.length > 0) && lastRole === "user") {
    const assistantContent: Array<Record<string, unknown>> = [];
    if (prefill.length > 0) {
      assistantContent.push({
        type: "thinking",
        thinking: [{ type: "text", text: prefill }],
      });
    }
    if (replyPrefill.length > 0) {
      assistantContent.push({
        type: "text",
        text: replyPrefill,
      });
    }

    const targetModel =
      automaticPrefixModel(modelName) ?? (state.nativePrefixEnabled ? state.nativePrefixModel : null);
    if (targetModel) {
      payload.model = targetModel;
      modelName = targetModel;

      // Remap reasoning_effort to values supported by the target native-prefix model.
      if (targetModel === "mistral-medium-latest") {
        payload.reasoning_effort = prefill.length > 0 ? "high" : "none";
      } else if (targetModel === "deepseek-v4-1-flash-1017") {
        const curEffort = typeof payload.reasoning_effort === "string" ? payload.reasoning_effort : "";
        if (prefill.length > 0) {
          payload.reasoning_effort = curEffort === "max" ? "max" : "high";
        } else if (curEffort === "medium") {
          payload.reasoning_effort = "low";
        }
      } else {
        const effort = payload.reasoning_effort;
        payload.reasoning_effort = effort === "high" || effort === "max" ? effort : "low";
      }

      // Use real native Mistral `prefix: true` (no tool boundary).
      // For text-only prefills, send string content.
      const nativeContent =
        prefill.length === 0 && replyPrefill.length > 0 ? replyPrefill : assistantContent;
      nextMessages.push({
        role: "assistant",
        content: nativeContent,
        prefix: true,
      });

      injectedPrefill = prefill.length > 0 ? prefill : null;
      injectedReplyPrefill = replyPrefill.length > 0 ? replyPrefill : null;
      // Mistral 5 Flash and Nano already stream both prefixes, including paired ones.
      // Mistral Medium echoes thinking chunks (and string-only prefixes) itself in SSE,
      // but does NOT echo the text chunk when paired with a thinking chunk.
      // DeepSeek does NOT echo either thinking or text chunks in SSE.
      if (targetModel === "mistral-medium-latest") {
        echoPrefillThinking = false;
        echoReplyPrefill = prefill.length > 0 && replyPrefill.length > 0;
      } else if (targetModel === "deepseek-v4-1-flash-1017") {
        echoPrefillThinking = prefill.length > 0;
        echoReplyPrefill = replyPrefill.length > 0;
      }
    } else {
      const syntheticCallId = `pre${NodeCrypto.randomBytes(3).toString("hex")}`;
      nextMessages.push(
        {
          role: "assistant",
          content: assistantContent,
          tool_calls: [
            {
              id: syntheticCallId,
              type: "function",
              function: { name: "think", arguments: "{}" },
            },
          ],
        },
        {
          role: "tool",
          tool_call_id: syntheticCallId,
          name: "think",
          content: "",
        },
      );
      // Mistral Large 4 re-thinks and overrides prefills at medium/high effort; force low for prefilled turns.
      if (
        modelName &&
        (modelName.toLowerCase().includes("mistral-large-4") ||
          modelName.toLowerCase() === "mistral-large-latest")
      ) {
        payload.reasoning_effort = "low";
      }
      injectedPrefill = prefill.length > 0 ? prefill : null;
      injectedReplyPrefill = replyPrefill.length > 0 ? replyPrefill : null;
      echoPrefillThinking = injectedPrefill !== null;
      echoReplyPrefill = injectedReplyPrefill !== null;
    }

    modified = true;

    if (saved) activePrefills.set(threadId, { ...saved, reasoningPrefill: "", replyPrefill: "" });
    const preserveDraft = state.reasoningPrefillPinned || draft.reasoningPrefillPinned ||
      draft.reasoningPrefill !== state.reasoningPrefill || draft.replyPrefill !== state.replyPrefill;
    updateVibeCustomThreadState(threadId, {
      lastInjectedPrefill: prefill.length > 0 ? prefill : replyPrefill,
      lastInjectedAt: Date.now(),
      ...(preserveDraft ? {} : { reasoningPrefill: "", replyPrefill: "" }),
    });
  }

  if (!modified) {
    return {
      body: rawBody,
      modified: false,
      injectedPrefill: null,
      injectedReplyPrefill: null,
      echoPrefillThinking: false,
      echoReplyPrefill: false,
      modelName,
    };
  }

  payload.messages = nextMessages;
  return {
    body: Buffer.from(JSON.stringify(payload), "utf8"),
    modified: true,
    injectedPrefill,
    injectedReplyPrefill,
    echoPrefillThinking,
    echoReplyPrefill,
    modelName,
  };
}

let proxyServer: NodeHttp.Server | null = null;
let proxyPortPromise: Promise<number> | null = null;
let proxyPortResolved: number | null = null;

function upstreamBaseUrl(): URL {
  return new URL(process.env.VIBE_CUSTOM_UPSTREAM?.trim() || "https://api.mistral.ai");
}

function handleProxyRequest(
  req: NodeHttp.IncomingMessage,
  res: NodeHttp.ServerResponse,
): void {
  const rawUrl = req.url || "/";
  // Expected path: /t/<encodedThreadId>/<rest>
  const match = /^\/t\/([^/]+)(\/.*)?$/.exec(rawUrl);
  if (!match) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Missing thread prefix");
    return;
  }

  const threadId = decodeURIComponent(match[1] || "");
  const forwardPath = match[2] || "/";
  const upstream = upstreamBaseUrl();
  const targetUrl = new URL(forwardPath, upstream);
  const isChatCompletions =
    req.method === "POST" && targetUrl.pathname.replace(/\/+$/, "").endsWith("/chat/completions");

  const chunks: Buffer[] = [];
  req.on("data", (chunk: Buffer) => chunks.push(chunk));
  req.on("error", () => {
    if (!res.headersSent) {
      res.writeHead(400, { "content-type": "text/plain" });
      res.end("Request stream error");
    }
  });
  req.on("end", () => {
    const rawBody = chunks.length > 0 ? Buffer.concat(chunks) : Buffer.alloc(0);
    const rewritten =
      isChatCompletions && rawBody.length > 0
        ? rewriteMistralChatCompletionBody(rawBody, threadId)
        : {
            body: rawBody,
            modified: false,
            injectedPrefill: null,
            injectedReplyPrefill: null,
            echoPrefillThinking: false,
            echoReplyPrefill: false,
            modelName: null,
          };
    const body = rewritten.body;
    const injectedPrefill = rewritten.echoPrefillThinking ? rewritten.injectedPrefill : null;
    const injectedReplyPrefill = rewritten.echoReplyPrefill ? rewritten.injectedReplyPrefill : null;
    const hasStreamEcho = Boolean(injectedPrefill || injectedReplyPrefill);
    const fallbackModelName = rewritten.modelName ?? "mistral-large-4-0";

    const headers: Record<string, string | string[]> = {};
    for (const [key, value] of Object.entries(req.headers)) {
      if (value === undefined) continue;
      const lower = key.toLowerCase();
      if (
        lower === "host" ||
        lower === "content-length" ||
        lower === "accept-encoding" ||
        lower === "connection" ||
        lower === "transfer-encoding"
      ) {
        continue;
      }
      headers[key] = value;
    }

    if (!headers.authorization && !headers.Authorization) {
      const fallbackKey = resolveMistralApiKey();
      if (fallbackKey) {
        headers.authorization = `Bearer ${fallbackKey}`;
      }
    }
    if (rewritten.review) {
      const review = currentReview(threadId);
      if (!review) { res.destroy(); return; }
      void serveReview(review, targetUrl, headers, body, res);
      return;
    }
    if (body.length > 0) {
      headers["content-length"] = String(body.length);
    }

    const transport = targetUrl.protocol === "http:" ? NodeHttp : NodeHttps;
    const upstreamReq = transport.request(
      targetUrl,
      {
        method: req.method,
        headers,
      },
      (upstreamRes) => {
        const resHeaders: Record<string, string | string[]> = {};
        for (const [key, value] of Object.entries(upstreamRes.headers)) {
          if (value === undefined) continue;
          const lower = key.toLowerCase();
          if (
            lower === "transfer-encoding" ||
            lower === "connection" ||
            lower === "content-length" ||
            lower === "content-encoding"
          ) {
            continue;
          }
          resHeaders[key] = value;
        }
        resHeaders.connection = "close";
        const statusCode = upstreamRes.statusCode ?? 502;
        const contentType = String(upstreamRes.headers["content-type"] ?? "").toLowerCase();

        // Echo the prefilled thought and/or reply opener into the Mistral stream so T3 shows
        // the native Thought block + seamless opening text (and Vibe history stays complete).
        if (statusCode === 200 && hasStreamEcho && contentType.includes("text/event-stream")) {
          res.writeHead(statusCode, resHeaders);
          let injected = false;
          let pendingBuf = "";
          const buildSyntheticPrefixEvents = (
            id: string,
            created: number,
            model: string,
            includeRole: boolean,
          ) => {
            let out = "";
            let roleUsed = false;
            if (injectedPrefill) {
              out += `data: ${JSON.stringify({
                id,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: 0,
                    delta: {
                      ...(includeRole ? { role: "assistant" } : {}),
                      content: [
                        {
                          type: "thinking",
                          thinking: [{ type: "text", text: `${injectedPrefill}\n\n` }],
                        },
                      ],
                    },
                    finish_reason: null,
                  },
                ],
              })}\n\n`;
              roleUsed = true;
            }
            if (injectedReplyPrefill) {
              out += `data: ${JSON.stringify({
                id,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: 0,
                    delta: {
                      ...(includeRole && !roleUsed ? { role: "assistant" } : {}),
                      content: injectedReplyPrefill,
                    },
                    finish_reason: null,
                  },
                ],
              })}\n\n`;
            }
            return out;
          };

          upstreamRes.on("data", (chunk: Buffer) => {
            if (injected) {
              res.write(chunk);
              return;
            }
            pendingBuf += chunk.toString("utf8");
            const sepIdx = pendingBuf.indexOf("\n\n");
            if (sepIdx < 0) {
              return;
            }
            const firstEvent = pendingBuf.slice(0, sepIdx + 2);
            const rest = pendingBuf.slice(sepIdx + 2);
            pendingBuf = "";
            injected = true;

            let id = `prefill-${Date.now()}`;
            let created = Math.floor(Date.now() / 1000);
            let model = fallbackModelName;
            let firstHasContent = false;
            const dataLine = firstEvent
              .split(/\r?\n/)
              .find((line) => line.startsWith("data: {"));
            if (dataLine) {
              try {
                const parsed = JSON.parse(dataLine.slice(6)) as {
                  id?: string;
                  created?: number;
                  model?: string;
                  choices?: Array<{ delta?: { content?: unknown } }>;
                };
                if (typeof parsed.id === "string") id = parsed.id;
                if (typeof parsed.created === "number") created = parsed.created;
                if (typeof parsed.model === "string") model = parsed.model;
                const c = parsed.choices?.[0]?.delta?.content;
                firstHasContent =
                  (typeof c === "string" && c.length > 0) || (Array.isArray(c) && c.length > 0);
              } catch {
                // Keep defaults
              }
            }

            if (firstHasContent) {
              res.write(buildSyntheticPrefixEvents(id, created, model, true));
              res.write(firstEvent);
            } else {
              res.write(firstEvent);
              res.write(buildSyntheticPrefixEvents(id, created, model, false));
            }
            if (rest.length > 0) {
              res.write(rest);
            }
          });
          upstreamRes.on("end", () => {
            if (!injected && pendingBuf.length > 0) {
              res.write(pendingBuf);
            }
            res.end();
          });
          upstreamRes.on("error", () => {
            res.end();
          });
          return;
        }

        if (statusCode === 200 && hasStreamEcho && contentType.includes("application/json")) {
          const resChunks: Buffer[] = [];
          upstreamRes.on("data", (chunk: Buffer) => resChunks.push(chunk));
          upstreamRes.on("end", () => {
            const rawRes = Buffer.concat(resChunks);
            let outRes = rawRes;
            try {
              const parsed = JSON.parse(rawRes.toString("utf8")) as {
                choices?: Array<{ message?: { content?: unknown } }>;
              };
              const msg = parsed.choices?.[0]?.message;
              if (msg) {
                const prefixText = injectedReplyPrefill ?? "";
                const thinkingChunk = injectedPrefill
                  ? {
                      type: "thinking",
                      thinking: [{ type: "text", text: injectedPrefill }],
                    }
                  : null;
                if (typeof msg.content === "string") {
                  const combinedText = `${prefixText}${msg.content}`;
                  msg.content = thinkingChunk
                    ? [thinkingChunk, { type: "text", text: combinedText }]
                    : combinedText;
                } else if (Array.isArray(msg.content)) {
                  const items = msg.content.slice();
                  if (prefixText) {
                    const textIdx = items.findIndex(
                      (item) =>
                        item &&
                        typeof item === "object" &&
                        (item as Record<string, unknown>).type === "text",
                    );
                    if (textIdx >= 0) {
                      const prev = items[textIdx] as { type: string; text?: string };
                      items[textIdx] = { ...prev, text: `${prefixText}${prev.text ?? ""}` };
                    } else {
                      items.push({ type: "text", text: prefixText });
                    }
                  }
                  msg.content = thinkingChunk ? [thinkingChunk, ...items] : items;
                }
                outRes = Buffer.from(JSON.stringify(parsed), "utf8");
              }
            } catch {
              // Return original body on parse error
            }
            resHeaders["content-length"] = String(outRes.length);
            res.writeHead(statusCode, resHeaders);
            res.end(outRes);
          });
          return;
        }

        res.writeHead(statusCode, resHeaders);
        upstreamRes.pipe(res);
      },
    );

    upstreamReq.on("error", (err) => {
      if (!res.headersSent) {
        res.writeHead(502, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: `Vibe custom proxy error: ${err.message}` }));
      } else {
        res.end();
      }
    });

    if (body.length > 0) {
      upstreamReq.write(body);
    }
    upstreamReq.end();
  });
}

export function ensureVibeCustomProxyStarted(): Promise<number> {
  if (proxyPortResolved !== null) {
    return Promise.resolve(proxyPortResolved);
  }
  if (proxyPortPromise) {
    return proxyPortPromise;
  }
  proxyPortPromise = new Promise<number>((resolve, reject) => {
    const server = NodeHttp.createServer(handleProxyRequest);
    server.on("error", (err) => {
      proxyPortPromise = null;
      reject(err);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        proxyPortPromise = null;
        reject(new Error("Failed to bind Vibe custom proxy port"));
        return;
      }
      proxyServer = server;
      proxyServer.unref();
      proxyPortResolved = addr.port;
      resolve(addr.port);
    });
  });
  return proxyPortPromise;
}

function stripMistralProviderBlocks(tomlContent: string): string {
  // Remove any [[providers]] table block whose name = "mistral" so our proxy entry wins cleanly.
  const lines = tomlContent.split(/\r?\n/);
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i]!.trim();
    if (trimmed === "[[providers]]") {
      let j = i + 1;
      let isMistral = false;
      while (j < lines.length) {
        const nextTrimmed = lines[j]!.trim();
        if (nextTrimmed.startsWith("[") && !nextTrimmed.startsWith("#")) {
          break;
        }
        if (/^name\s*=\s*["']mistral["']/.test(nextTrimmed)) {
          isMistral = true;
        }
        j++;
      }
      if (isMistral) {
        i = j;
        continue;
      }
    }
    out.push(lines[i]!);
    i++;
  }
  return out.join("\n").trimEnd();
}

export async function prepareVibeCustomRuntimeEnv(
  threadId: string,
  baseEnv: NodeJS.ProcessEnv,
): Promise<NodeJS.ProcessEnv> {
  const port = await ensureVibeCustomProxyStarted();
  const realVibeHome =
    baseEnv.VIBE_HOME?.trim() ||
    process.env.VIBE_HOME?.trim() ||
    NodePath.join(NodeOS.homedir(), ".vibe");

  const threadHash = NodeCrypto.createHash("sha256").update(threadId).digest("hex").slice(0, 16);
  const customHome = NodePath.join(t3UserdataDir(), "vibe-custom-homes", threadHash);
  NodeFS.mkdirSync(customHome, { recursive: true });

  // Symlink shared auth, caches, and logs so sessions & ACP rewind stay 100% shared with ~/.vibe.
  for (const entry of SHARED_VIBE_ENTRIES) {
    const src = NodePath.join(realVibeHome, entry);
    const dst = NodePath.join(customHome, entry);
    if (entry === "logs" && !NodeFS.existsSync(src)) {
      try {
        NodeFS.mkdirSync(src, { recursive: true });
      } catch {
        // Ignore if cannot create
      }
    }
    if (!NodeFS.existsSync(src)) continue;
    try {
      const existing = NodeFS.lstatSync(dst);
      if (existing.isSymbolicLink() && NodeFS.readlinkSync(dst) === src) {
        continue;
      }
      NodeFS.rmSync(dst, { recursive: true, force: true });
    } catch {
      // Destination does not exist yet
    }
    try {
      NodeFS.symlinkSync(src, dst);
    } catch {
      // Ignore symlink race
    }
  }

  let baseConfig = "";
  try {
    baseConfig = stripMistralProviderBlocks(
      NodeFS.readFileSync(NodePath.join(realVibeHome, "config.toml"), "utf8"),
    );
  } catch {
    baseConfig = 'active_model = "mistral-large-4-0"';
  }

  const proxyApiBase = `http://127.0.0.1:${port}/t/${encodeURIComponent(threadId)}/v1`;

  // Seed per-thread model_catalog_cache.json with `<principal>@<proxyApiBase>` aliases so
  // Vibe gets an immediate catalog cache hit on session/new and session/load (Vibe keys its
  // disk catalog cache by `<principal>@<api_base>` for non-default endpoints and won't block
  // session open when active_model is pinned, which otherwise drops catalog models like DeepSeek).
  try {
    const srcCatalog = NodePath.join(realVibeHome, "model_catalog_cache.json");
    const dstCatalog = NodePath.join(customHome, "model_catalog_cache.json");
    if (NodeFS.existsSync(srcCatalog)) {
      const parsed = JSON.parse(NodeFS.readFileSync(srcCatalog, "utf8")) as Record<string, unknown>;
      const seeded: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(parsed)) {
        if (!key.includes("@")) {
          seeded[key] = value;
          seeded[`${key}@${proxyApiBase}`] = value;
        }
      }
      try {
        if (NodeFS.lstatSync(dstCatalog).isSymbolicLink()) {
          NodeFS.unlinkSync(dstCatalog);
        }
      } catch {
        // Not a symlink yet
      }
      NodeFS.writeFileSync(dstCatalog, JSON.stringify(seeded), "utf8");
    }
  } catch {
    // Non-fatal: Vibe falls back to background catalog fetch
  }

  const generatedConfig = `${baseConfig ? `${baseConfig}\n\n` : ""}# Managed by T3 Code Vibe Custom proxy
[[providers]]
name = "mistral"
api_base = ${JSON.stringify(proxyApiBase)}
preserve_api_base = true
api_key_env_var = "MISTRAL_API_KEY"
backend = "mistral"
`;
  NodeFS.writeFileSync(NodePath.join(customHome, "config.toml"), generatedConfig, "utf8");

  return {
    ...baseEnv,
    VIBE_HOME: customHome,
  };
}
