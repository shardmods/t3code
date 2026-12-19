import { extractClaudeSubagentUpdate, isClaudeProvisionalSubagentTool } from "./claudeAcp.ts";
import {
  normalizeDevinSessionUpdate,
  normalizeDevinToolCall,
  extractDevinSubagentUpdate,
  devinAnswerablePermissionOptions,
  rewriteDevinSkillMentions,
} from "./devinAcp.ts";
import { extractDroidElicitationForm } from "./droidAcp.ts";
import { makeKimiPromptOutcomeWatch } from "./kimiAcp.ts";
import { extractOmpElicitationForm } from "./ompAcp.ts";
import { extractOpenCodeElicitationForm } from "./opencodeAcp.ts";
import { extractAcpSubagentSessionEvent } from "./subagentSessions.ts";
import {
  copilotClientCapabilitiesMeta,
  extractCopilotSubagentUpdate,
  isCopilotLostSessionError,
  makeCopilotSubagentRouting,
} from "./copilotAcp.ts";
import { prefersHttpMcpTransport } from "./mcpTransport.ts";
import { beginVibeTurn, hasVibeCustomSystemPrompt, prepareVibeCustomRuntimeEnv } from "./vibeCustomProxy.ts";
import {
  defaultInstanceIdForDriver,
  ProviderDriverKind,
} from "@t3tools/contracts/providerInstance";
import { readCustomModelEntries } from "@t3tools/shared/model";
import type { AcpRegistrySettings } from "../settings.ts";
import * as HostProcess from "@t3tools/shared/HostProcess";
import { resolveSelfInvocation, type SelfInvocation } from "@t3tools/shared/nodeRuntime";
import type * as SecureRandom from "effect/crypto/SecureRandom";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import type * as Scope from "effect/Scope";
import * as ChildProcessSpawner from "effect/process/ChildProcessSpawner";
import type * as EffectAcpSchema from "effect-acp/compat";
import * as EffectAcpErrors from "effect-acp/errors";

import * as McpProviderSessions from "@t3tools/provider-core/server/McpProviderSessions";
import * as ProviderContinuationRequests from "@t3tools/provider-core/server/ProviderContinuationRequests";
import * as ProviderHost from "@t3tools/provider-core/server/ProviderHost";
import {
  acpRegistryLiveCatalogKey,
  normalizeAcpRegistryCommands,
  normalizeAcpRegistryLiveConfiguration,
  normalizeAcpRegistryWebUrl,
} from "./probe.ts";
import * as AcpRegistrySupport from "./AcpRegistrySupport.ts";
import * as AcpRegistryRuntimeCoordinator from "./AcpRegistryRuntimeCoordinator.ts";
import * as AcpSessionRuntime from "@t3tools/provider-acp/server/AcpSessionRuntime";
import { makeAcpNativeLoggerFactory } from "@t3tools/provider-acp/server/nativeLogging";
import * as ProviderEventLoggers from "@t3tools/provider-core/server/ProviderEventLoggers";
import { mergeProviderInstanceEnvironment } from "@t3tools/provider-core/server/instanceEnvironment";
import * as IdAllocator from "@t3tools/provider-core/server/IdAllocator";
import { makeProviderFailure } from "@t3tools/provider-core/server/failure";
import {
  ProviderAdapterDriverCreateError,
  type ProviderAdapterDriver,
  type ProviderAdapterDriverCreateInput,
} from "@t3tools/provider-core/server/adapterDriver";
import {
  AcpProviderCapabilities,
  makeAcpAdapter,
  type AcpAdapterExtensionContext,
  type AcpAdapterFlavor,
  type AcpAdapterRuntimeInput,
} from "@t3tools/provider-acp/server/adapter";

export const ACP_REGISTRY_PROVIDER = ProviderDriverKind.make("acpRegistry");
export const ACP_REGISTRY_DEFAULT_INSTANCE_ID = defaultInstanceIdForDriver(ACP_REGISTRY_PROVIDER);

const isAcpRequestError = Schema.is(EffectAcpErrors.AcpRequestError);

export interface AcpRegistryAdapterOptions {
  readonly instanceId: Parameters<typeof makeAcpAdapter>[0]["instanceId"];
  readonly settings: AcpRegistrySettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly selfInvocation: SelfInvocation;
  readonly nativeLogging?: Parameters<typeof makeAcpAdapter>[0]["nativeLogging"];
  readonly makeRuntime?: (
    input: AcpAdapterRuntimeInput,
  ) => Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | Scope.Scope
  >;
  readonly continuationRequests?: Parameters<typeof makeAcpAdapter>[0]["continuationRequests"];
  readonly assertComplete?: Effect.Effect<void, EffectAcpErrors.AcpError>;
}

// ACP added this error in schema-v1.36.0 (unstable), after the pinned schema.
const ACP_QUOTA_EXCEEDED = -32003;
// Without an offset the time would be read in the server's zone, and Date rolls February 30 into March.
const hasQuotaReset = Schema.is(
  Schema.Struct({
    resetsAt: Schema.String.check(
      Schema.isPattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i),
      Schema.makeFilter((value) => {
        const day = value.slice(0, 10);
        return Option.exists(DateTime.make(day), (date) => DateTime.formatIsoDateUtc(date) === day);
      }),
    ),
  }),
);

// Vibe doesn't echo live user IDs to third-party clients. session/load replays them in order.
export const rewindVibeSession = Effect.fn("Vibe.rewindSession")(function* (input: {
  readonly runtime: Pick<AcpSessionRuntime.AcpSessionRuntime["Service"], "loadSession" | "request">;
  readonly sessionId: string;
  readonly options: AcpSessionRuntime.AcpSessionActivationOptions;
  readonly kept: string;
  readonly discarded: ReadonlyArray<string>;
}) {
  const { sessionId, runtime } = input;
  const prompts = new Map<string, string>();
  let missingId = false;
  const loaded = yield* runtime.loadSession(sessionId, {
    ...input.options,
    onReplay: ({ update }) => {
      if (update.sessionUpdate !== "user_message_chunk") return;
      if (!update.messageId) {
        missingId = true;
        return;
      }
      const text = update.content.type === "text" ? update.content.text : "";
      prompts.set(update.messageId, (prompts.get(update.messageId) ?? "") + text);
    },
  });
  const promptList = Array.from(prompts);
  const matchesPrompt = (prompt: string, text: string): boolean => {
    const runtimeStart = prompt.lastIndexOf("\n\n<runtime_info>");
    const actual = (runtimeStart < 0 ? prompt : prompt.slice(0, runtimeStart)).trim();
    const wanted = text.trim();
    return (
      wanted.length > 0 &&
      (actual === wanted ||
        (actual.startsWith("<external_") && actual.endsWith("\n\n" + wanted)) ||
        actual.endsWith("\n\nUser message:\n" + wanted) ||
        actual.endsWith("\n\nUser message:\n" + text + "\n</user_request>") ||
        actual.endsWith("<user_request>\n" + text + "\n</user_request>"))
    );
  };
  // T3 may prepend instructions, and trailing discarded turns that failed before reaching Vibe
  // (e.g. openSession errors) won't exist in Vibe's history. Match the longest prefix of
  // [kept, ...discarded] at the tail of Vibe's replayed prompts.
  let matchedTail: ReadonlyArray<[string, string]> | null = null;
  let matchedDiscardedCount = -1;
  if (loaded.sessionId === sessionId && !missingId && input.discarded.length > 0) {
    for (let count = input.discarded.length; count >= 0; count--) {
      const expected = [input.kept, ...input.discarded.slice(0, count)];
      const tail = promptList.slice(-expected.length);
      if (
        tail.length === expected.length &&
        expected.every((text, index) => matchesPrompt(tail[index]?.[1] ?? "", text))
      ) {
        matchedTail = tail;
        matchedDiscardedCount = count;
        break;
      }
    }
  }
  if (matchedTail === null) {
    return yield* EffectAcpErrors.AcpRequestError.invalidParams(
      "Vibe history does not match the edit point. No messages were removed.",
    );
  }
  // All discarded turns failed before Vibe ever recorded them — Vibe is already at `kept`.
  if (matchedDiscardedCount === 0) {
    return loaded;
  }
  const rewindTargetId = matchedTail[1]?.[0];
  if (!rewindTargetId) {
    return yield* EffectAcpErrors.AcpRequestError.invalidParams(
      "Vibe history does not match the edit point. No messages were removed.",
    );
  }
  const result = yield* runtime.request("_rewind/to", {
    sessionId,
    messageId: rewindTargetId,
    restoreFiles: false,
  });
  if (typeof result !== "object" || result === null || !("messageContent" in result)) {
    return yield* EffectAcpErrors.AcpRequestError.invalidParams("Vibe did not confirm the rewind.");
  }
  return loaded;
});

// Mistral Vibe's application rate-limit code, outside ACP.
const MISTRAL_VIBE_RATE_LIMITED = -31001;

const MistralVibeSessionRetrying = Schema.Struct({
  sessionId: Schema.String,
  category: Schema.Literals(["rate_limited", "server_error", "timed_out", "connection", "unknown"]),
  detail: Schema.String,
});

/** Mistral Vibe (v2.25.5) reports SDK backoff through this ACP extension. */
export function registerMistralVibeAcpExtensions(context: AcpAdapterExtensionContext) {
  return context.runtime.handleExtNotification(
    "_session/retrying",
    MistralVibeSessionRetrying,
    (notice) =>
      context.reportProviderRetry({
        sessionId: notice.sessionId,
        failure: makeProviderFailure({
          message: notice.detail,
          class:
            notice.category === "rate_limited"
              ? "usage_limit"
              : notice.category === "unknown"
                ? "provider_error"
                : "transport_error",
          retryable: true,
        }),
      }),
  );
}

export function acpRegistryPromptFailure(agentId: string, cause: unknown) {
  if (!isAcpRequestError(cause)) return makeProviderFailure({ cause, class: "provider_error" });

  const quotaExceeded = cause.code === ACP_QUOTA_EXCEEDED;
  return makeProviderFailure({
    cause,
    message: cause.errorMessage,
    code: String(cause.code),
    class:
      quotaExceeded || (agentId === "mistral-vibe" && cause.code === MISTRAL_VIBE_RATE_LIMITED)
        ? "usage_limit"
        : "provider_error",
    resetAt: quotaExceeded && hasQuotaReset(cause.data) ? cause.data.resetsAt : null,
  });
}

function makeAcpRegistryRuntime(
  options: AcpRegistryAdapterOptions,
  catalog: AcpRegistrySupport.AcpRegistryCatalog["Service"],
  isVibe = false,
) {
  return (
    input: AcpAdapterRuntimeInput,
  ): Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | Scope.Scope
  > =>
    Effect.gen(function* () {
      const { processEnvironment, threadId, ...runtimeInput } = input;
      const resolved = yield* catalog
        .resolve(options.settings, input.cwd, options.environment)
        .pipe(
          Effect.mapError(
            (cause) =>
              new EffectAcpErrors.AcpSpawnError({
                command: options.settings.agentId || ACP_REGISTRY_PROVIDER,
                cause,
              }),
          ),
        );
      let mergedEnv: NodeJS.ProcessEnv | undefined =
        processEnvironment === undefined
          ? resolved.spawn.env
          : { ...resolved.spawn.env, ...processEnvironment };
      if (isVibe && threadId) {
        mergedEnv = yield* Effect.tryPromise({
          try: () => prepareVibeCustomRuntimeEnv(threadId, mergedEnv ?? process.env),
          catch: (cause) =>
            new EffectAcpErrors.AcpSpawnError({
              command: options.settings.agentId || ACP_REGISTRY_PROVIDER,
              cause,
            }),
        });
      }
      const context = yield* Layer.build(
        AcpSessionRuntime.layer({
          ...runtimeInput,
          clientCapabilities: { ...runtimeInput.clientCapabilities, plan: {} },
          spawn:
            mergedEnv === undefined
              ? resolved.spawn
              : {
                  ...resolved.spawn,
                  env: mergedEnv,
                },
          ...(options.settings.authMethodId ? { authMethodId: options.settings.authMethodId } : {}),
          customModels: readCustomModelEntries(options.settings.customModels).map(
            (entry) => entry.slug,
          ),
        }),
      );
      return yield* Effect.service(AcpSessionRuntime.AcpSessionRuntime).pipe(
        Effect.provide(context),
      );
    });
}

const isHermes = (
  initializeResult: AcpSessionRuntime.AcpSessionRuntimeStartResult["initializeResult"],
) => initializeResult.agentInfo?.name === "hermes-agent";

export const makeAcpRegistryAdapter = Effect.fn("makeAcpRegistryAdapter")(function* (
  options: AcpRegistryAdapterOptions,
) {
  const catalog = yield* AcpRegistrySupport.AcpRegistryCatalog;
  const runtimeCoordinator = Option.getOrUndefined(
    yield* Effect.serviceOption(AcpRegistryRuntimeCoordinator.AcpRegistryRuntimeCoordinator),
  );
  const registryAgentId = options.settings.source === "local" ? "" : options.settings.agentId;
  const startupKey =
    options.settings.source === "local" ? `local:${options.instanceId}` : registryAgentId;
  const isDevin = registryAgentId === "devin";
  const isAntigravityCli =
    options.settings.source === "local" &&
    /^(?:agy|antigravity)(?:\.(?:exe|cmd|bat))?$/i.test(
      options.settings.commandPath.split(/[\\/]/).pop() ?? "",
    );
  const isOmp =
    options.settings.source === "local" &&
    /^omp(\.exe|\.cmd)?$/i.test(options.settings.commandPath.split(/[\\/]/).pop() ?? "");
  const isOpenCode =
    registryAgentId === "opencode" ||
    registryAgentId === "opencode-v2" ||
    (options.settings.source === "local" &&
      /^opencode(?:-v2)?(\.exe|\.cmd)?$/i.test(
        options.settings.commandPath.split(/[\\/]/).pop() ?? "",
      ));
  // Local installs launch the `copilot` binary directly with no registry id.
  const isCopilot =
    registryAgentId === "github-copilot-cli" ||
    (options.settings.source === "local" &&
      /^copilot(\.exe|\.cmd)?$/i.test(options.settings.commandPath.split(/[\\/]/).pop() ?? ""));
  const isKimi =
    registryAgentId === "kimi-code" ||
    (options.settings.source === "local" &&
      /^kimi(\.exe|\.cmd)?$/i.test(options.settings.commandPath.split(/[\\/]/).pop() ?? ""));
  const isClaude =
    registryAgentId === "claude-acp" ||
    (options.settings.source === "local" &&
      /^claude-agent-acp(\.exe|\.cmd)?$/i.test(
        options.settings.commandPath.split(/[\\/]/).pop() ?? "",
      ));
  const isDroid =
    registryAgentId === "factory-droid" ||
    (options.settings.source === "local" &&
      /^(?:factory-)?droid(\.exe|\.cmd)?$/i.test(
        options.settings.commandPath.split(/[\\/]/).pop() ?? "",
      ));
  const isVibe =
    registryAgentId === "mistral-vibe" ||
    (options.settings.source === "local" &&
      /^(?:mistral-)?vibe(?:-acp)?(\.exe|\.cmd)?$/i.test(
        options.settings.commandPath.split(/[\\/]/).pop() ?? "",
      ));
  const runtimeOptions = isClaude
    ? {
        ...options,
        environment: {
          ...options.environment,
          CLAUDE_AGENT_ACP_EXPERIMENTAL_V2:
            options.environment.CLAUDE_AGENT_ACP_EXPERIMENTAL_V2 ?? "1",
        },
      }
    : options;
  const watchKimiPromptOutcome = isKimi
    ? yield* makeKimiPromptOutcomeWatch(options.environment.KIMI_CODE_HOME)
    : undefined;
  const copilotRouting = isCopilot ? makeCopilotSubagentRouting() : undefined;
  // Copilot CLI 1.0.105 rejects stdio MCP servers from the client, and Command Code cannot
  // start the stdio bridge on Windows (it spawns MCP commands through cmd.exe, which splits
  // the unquoted "T3 Code (Beta).exe" path). Both take T3's MCP endpoint over ACP HTTP.
  const useHttpMcpServers =
    copilotRouting !== undefined || prefersHttpMcpTransport(options.settings);
  const flavor: AcpAdapterFlavor = {
    driver: ACP_REGISTRY_PROVIDER,
    ...(isVibe ? { rewindSession: rewindVibeSession } : {}),
    capabilities: isVibe
      ? {
          ...AcpProviderCapabilities,
          checkpointing: {
            ...AcpProviderCapabilities.checkpointing,
            providerCanRollbackConversation: true,
          },
        }
      : isCopilot
        ? // Cancelling a Copilot prompt also kills the background agents it started.
          {
            ...AcpProviderCapabilities,
            turns: {
              ...AcpProviderCapabilities.turns,
              supportsSteeringByInterruptRestart: false,
            },
          }
        : AcpProviderCapabilities,
    customModels: readCustomModelEntries(options.settings.customModels).map((entry) => entry.slug),
    compactViaAdvertisedCommand: true,
    // Claude Code has native ToolSearch; Copilot uses dynamic tools/list_changed; other ACP agents defer via tool_search/tool_call.
    ...(isClaude ? {} : { deferMcpTools: "proxy" as const }),
    ...(isAntigravityCli ? { wakeOnDetachedRequest: true, replyEndsWithUsageUpdate: true } : {}),
    promptFailure: (cause) =>
      acpRegistryPromptFailure(isVibe ? "mistral-vibe" : registryAgentId, cause),
    ...(isDroid
      ? { extractElicitationForm: extractDroidElicitationForm }
      : isOmp
        ? { extractElicitationForm: extractOmpElicitationForm }
        : isOpenCode
          ? { extractElicitationForm: extractOpenCodeElicitationForm }
          : {}),
    ...(watchKimiPromptOutcome === undefined
      ? {}
      : {
          watchPromptOutcome: (sessionId: string) =>
            Effect.map(
              watchKimiPromptOutcome(sessionId),
              (check) => (result: EffectAcpSchema.PromptResponse) =>
                Effect.map(check(result), (failure) =>
                  failure === undefined
                    ? undefined
                    : { failure, threadDisposition: "reusable" as const },
                ),
            ),
        }),
    ...(isVibe
      ? {
          registerExtensions: registerMistralVibeAcpExtensions,
          onPromptPrepared: beginVibeTurn,
          shouldSkipT3Instructions: hasVibeCustomSystemPrompt,
        }
      : {}),
    // Both take effect only when the agent negotiates ACP v2.
    followAgentWorkState: true,
    extractSubagentSessionEvent: extractAcpSubagentSessionEvent,
    ...(isClaude
      ? {
          extractSubagentUpdate: extractClaudeSubagentUpdate,
          isProvisionalSubagentTool: isClaudeProvisionalSubagentTool,
        }
      : {}),
    // Hermes replies on the root session when a background process it started exits; no
    // prompt response follows, so the continuation ends on the deferred-finalize debounce.
    // Hermes is not in the public registry and may run through a wrapper, so only its
    // initialize reply identifies it. agy does the same and is known by its command.
    enablePostSettleContinuation: (initializeResult) =>
      isAntigravityCli || isHermes(initializeResult),
    deferFinalizeForBackgroundWork: (initializeResult) =>
      isAntigravityCli || isHermes(initializeResult),
    ...(isDevin
      ? {
          clientCapabilitiesMeta: {
            "cognition.ai/subagentSupport": true,
            "cognition.ai/messageGrouping": true,
          },
          normalizeSessionUpdate: normalizeDevinSessionUpdate,
          normalizeToolCall: normalizeDevinToolCall,
          extractSubagentUpdate: extractDevinSubagentUpdate,
          answerablePermissionOptions: devinAnswerablePermissionOptions,
        }
      : {}),
    ...(copilotRouting === undefined
      ? {}
      : {
          clientCapabilitiesMeta: copilotClientCapabilitiesMeta,
          deferMcpTools: true,
          registerExtensions: copilotRouting.registerExtensions,
          normalizeSessionUpdate: copilotRouting.normalizeSessionUpdate,
          extractSubagentUpdate: extractCopilotSubagentUpdate,
          restartRuntimeAfterPromptError: isCopilotLostSessionError,
          // A finished background agent wakes the root after assistant.idle settled the run.
          enablePostSettleContinuation: true,
          // session/new reports a built-in default, not the model Copilot runs (github/copilot-cli#5363).
          alwaysSetModel: true,
        }),
    mcpOverHttp: useHttpMcpServers,
    makeRuntime: options.makeRuntime ?? makeAcpRegistryRuntime(runtimeOptions, catalog, isVibe),
    ...(runtimeCoordinator === undefined
      ? {}
      : {
          onAvailableCommandsUpdate: (commands) =>
            runtimeCoordinator.publishAvailableCommands(
              options.instanceId,
              normalizeAcpRegistryCommands(commands),
            ),
          ...(isDevin
            ? {
                rewriteUserText: (text) =>
                  runtimeCoordinator.getAvailableCommands(options.instanceId).pipe(
                    Effect.map(
                      Option.match({
                        onNone: () => text,
                        onSome: ({ skills }) =>
                          rewriteDevinSkillMentions(
                            text,
                            new Set(skills.map((skill) => skill.name)),
                          ),
                      }),
                    ),
                  ),
              }
            : {}),
          // A new Copilot session starts at its own effort, not the one the composer shows.
          ...(isCopilot
            ? {
                unsetOptionDefaults: runtimeCoordinator
                  .getLiveConfiguration(options.instanceId)
                  .pipe(
                    Effect.map(
                      Option.match({
                        onNone: () => [],
                        onSome: ({ configOptions }) =>
                          configOptions.flatMap((descriptor) =>
                            descriptor.type === "select" &&
                            descriptor.role === "reasoning" &&
                            descriptor.currentValue !== undefined
                              ? [{ id: descriptor.id, value: descriptor.currentValue }]
                              : [],
                          ),
                      }),
                    ),
                  ),
              }
            : {}),
          onSessionConfigurationUpdate: (configOptions, modeState, modelState, updateOptions) => {
            const normalized = normalizeAcpRegistryLiveConfiguration(
              configOptions,
              modeState,
              modelState,
            );
            const catalogKey = acpRegistryLiveCatalogKey(normalized);
            const includeCatalog =
              catalogKey.length > 0 && catalogKey !== updateOptions?.lastCatalogKey;
            return runtimeCoordinator
              .publishLiveConfiguration(options.instanceId, {
                ...normalized,
                ...(includeCatalog ? {} : { models: [], modelsFromModelSelect: false }),
                supportsAudioInput: updateOptions?.supportsAudioInput === true,
              })
              .pipe(Effect.as(catalogKey.length > 0 ? catalogKey : null));
          },
          onUrlElicitation: ({ elicitationId, url, message }) => {
            const normalizedUrl = normalizeAcpRegistryWebUrl(url);
            if (normalizedUrl === undefined || elicitationId.trim().length === 0) {
              return Effect.succeed(false);
            }
            return runtimeCoordinator.requestUrlAuthentication(options.instanceId, {
              elicitationId: elicitationId.trim().slice(0, 256),
              url: normalizedUrl,
              message: message.trim().slice(0, 1_024),
            });
          },
          withRuntimeStartup: <A, E, R>(effect: Effect.Effect<A, E, R>) =>
            runtimeCoordinator.withForegroundStartup(startupKey, effect),
        }),
    ...(options.assertComplete === undefined ? {} : { assertComplete: options.assertComplete }),
  };
  return yield* makeAcpAdapter({
    instanceId: options.instanceId,
    flavor,
    selfInvocation: options.selfInvocation,
    environment: options.environment,
    ...(options.continuationRequests === undefined
      ? {}
      : { continuationRequests: options.continuationRequests }),
    // Devin runs commands through client terminals and has no ask mode over ACP to fall back on.
    ...(isDevin
      ? {
          clientTerminals: {
            environment: options.environment,
            shellCommands: true,
          },
        }
      : {}),
    ...(options.nativeLogging === undefined ? {} : { nativeLogging: options.nativeLogging }),
  });
});

export type AcpRegistryAdapterDriverEnv =
  | ChildProcessSpawner.ChildProcessSpawner
  | SecureRandom.SecureRandom
  | FileSystem.FileSystem
  | AcpRegistrySupport.AcpRegistryCatalog
  | IdAllocator.IdAllocatorV2
  | Path.Path
  | McpProviderSessions.McpProviderSessions
  | ProviderEventLoggers.ProviderEventLoggers
  | ProviderHost.ProviderHost;

export const AcpRegistryAdapterDriver: ProviderAdapterDriver<
  AcpRegistrySettings,
  AcpRegistryAdapterDriverEnv
> = {
  create: Effect.fn("AcpRegistryAdapterDriver.create")(
    function* (input: ProviderAdapterDriverCreateInput<AcpRegistrySettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const selfInvocation = yield* resolveSelfInvocation();
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      const makeNativeLogger = yield* makeAcpNativeLoggerFactory();
      return yield* makeAcpRegistryAdapter({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        selfInvocation,
        continuationRequests: yield* ProviderContinuationRequests.ProviderContinuationRequests,
        nativeLogging: (threadId) =>
          makeNativeLogger({
            nativeEventLogger: providerEventLoggers.native,
            provider: ACP_REGISTRY_PROVIDER,
            threadId,
          }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: ACP_REGISTRY_PROVIDER,
              instanceId: input.instanceId,
              detail: "Failed to create ACP Registry adapter.",
              cause,
            }),
        ),
      ),
  ),
};
