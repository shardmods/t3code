import { assert, it } from "@effect/vitest";
import { ProviderInstanceId } from "@t3tools/contracts/providerInstance";
import { makeAcpContractDriver } from "@t3tools/provider-acp/testing";
import * as AdapterContract from "@t3tools/provider-testing/adapterContract";
import { resolveSelfInvocation } from "@t3tools/shared/nodeRuntime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientResponse from "effect/http/HttpClientResponse";

import { AcpRegistrySettings } from "../settings.ts";
import * as AcpRegistrySupport from "./AcpRegistrySupport.ts";
import { ACP_REGISTRY_PROVIDER, makeAcpRegistryAdapter, rewindVibeSession } from "./adapter.ts";

const FIXTURE_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({
  enabled: true,
  agentId: "fixture-agent",
});

const stubHttpLayer = Layer.succeed(
  HttpClient.HttpClient,
  HttpClient.make((request) =>
    Effect.succeed(
      HttpClientResponse.fromWeb(request, Response.json({ version: "1.0.0", agents: [] })),
    ),
  ),
);

const acpRegistryLayer = AcpRegistrySupport.layerFromHost.pipe(Layer.provide(stubHttpLayer));

AdapterContract.suite("AcpRegistryAdapter", {
  ...makeAcpContractDriver({
    driver: ACP_REGISTRY_PROVIDER,
    defaultModel: "default",
    makeAdapter: ({ attach }) =>
      Effect.gen(function* () {
        const selfInvocation = yield* resolveSelfInvocation();
        return yield* makeAcpRegistryAdapter({
          instanceId: ProviderInstanceId.make("acp-registry-contract"),
          settings: FIXTURE_SETTINGS,
          environment: {},
          selfInvocation,
          makeRuntime: (input) => Effect.succeed(attach(input)),
        });
      }),
  }),
  layer: acpRegistryLayer,
});

it.effect("rewinds Vibe before the first discarded prompt, leaving file restore to T3", () =>
  Effect.gen(function* () {
    const requests: unknown[] = [];
    const rewind = (kept: string) =>
      rewindVibeSession({
        kept,
        discarded: ["again", "again"],
        sessionId: "vibe",
        options: {},
        runtime: {
          loadSession: (sessionId, options) =>
            Effect.sync(() => {
              for (const [messageId, text] of [
                [
                  "one",
                  "<user_request>\nkeep\n</user_request>\n\n<runtime_info>info</runtime_info>",
                ],
                ["two", "ag"],
                ["two", "ain"],
                ["three", "again"],
              ] as const) {
                options?.onReplay?.({
                  sessionId,
                  update: {
                    sessionUpdate: "user_message_chunk",
                    messageId,
                    content: { type: "text", text },
                  },
                });
              }
              return {
                sessionId,
                initializeResult: { protocolVersion: 1, agentCapabilities: {}, authMethods: [] },
                sessionSetupResult: {},
                modelConfigId: undefined,
              };
            }),
          request: (method, params) =>
            Effect.sync(() => {
              requests.push([method, params]);
              return { messageContent: "again" };
            }),
        },
      });
    yield* Effect.flip(rewind("wrong"));
    assert.deepEqual(requests, []);
    yield* rewind("keep");
    assert.deepEqual(requests, [
      ["_rewind/to", { sessionId: "vibe", messageId: "two", restoreFiles: false }],
    ]);
  }),
);

it.effect("succeeds without calling _rewind/to when discarded turns never reached Vibe", () =>
  Effect.gen(function* () {
    const requests: unknown[] = [];
    yield* rewindVibeSession({
      kept: "keep",
      discarded: ["failed-before-send"],
      sessionId: "vibe",
      options: {},
      runtime: {
        loadSession: (sessionId, options) =>
          Effect.sync(() => {
            options?.onReplay?.({
              sessionId,
              update: {
                sessionUpdate: "user_message_chunk",
                messageId: "one",
                content: { type: "text", text: "keep" },
              },
            });
            return {
              sessionId,
              initializeResult: { protocolVersion: 1, agentCapabilities: {}, authMethods: [] },
              sessionSetupResult: {},
              modelConfigId: undefined,
            };
          }),
        request: (method, params) =>
          Effect.sync(() => {
            requests.push([method, params]);
            return { messageContent: "unused" };
          }),
      },
    });
    assert.deepEqual(requests, []);
  }),
);
