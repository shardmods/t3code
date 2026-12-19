import { AuthOrchestrationOperateScope, AuthOrchestrationReadScope } from "@t3tools/contracts/auth";
import {
  adoptDraftVibeCustomState,
  readTurnPrefill,
  readReview,
  decideReview,
  saveTurnPrefill,
  getVibeCustomGlobalUiOption,
  getVibeCustomThreadState,
  listVibeCustomProfiles,
  saveVibeCustomProfile,
  updateVibeCustomThreadState,
  type VibeCustomThreadState,
} from "@t3tools/provider-acp-registry/server/vibeCustomProxy";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import { HttpRouter, HttpServerRequest, HttpServerResponse } from "effect/http";

import * as EnvironmentAuth from "./auth/EnvironmentAuth.ts";

const authenticateScope = Effect.fnUntraced(function* (
  scope: typeof AuthOrchestrationReadScope | typeof AuthOrchestrationOperateScope,
) {
  const request = yield* HttpServerRequest.HttpServerRequest;
  const serverAuth = yield* EnvironmentAuth.EnvironmentAuth;
  const session = yield* serverAuth
    .authenticateHttpRequest(request)
    .pipe(Effect.catch(() => Effect.succeed(null)));
  if (!session) {
    return false;
  }
  return session.scopes.includes(scope);
});

function jsonResponse(body: unknown, status = 200) {
  return HttpServerResponse.text(JSON.stringify(body), {
    status,
    contentType: "application/json; charset=utf-8",
    headers: { "Cache-Control": "no-store" },
  });
}

function parseRequestUrl(request: HttpServerRequest.HttpServerRequest): URL | null {
  try {
    return new URL(request.url, "http://127.0.0.1");
  } catch {
    return null;
  }
}

export const layer = Layer.mergeAll(
  HttpRouter.add(
    "GET",
    "/api/vibe-custom/review",
    Effect.gen(function* () {
      if (!(yield* authenticateScope(AuthOrchestrationReadScope)))
        return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      return jsonResponse(readReview(parseRequestUrl(request)?.searchParams.get("threadId") ?? ""));
    }),
  ),
  HttpRouter.add(
    "POST",
    "/api/vibe-custom/review",
    Effect.gen(function* () {
      if (!(yield* authenticateScope(AuthOrchestrationOperateScope)))
        return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      const body = yield* request.json.pipe(Effect.catch(() => Effect.succeed(null)));
      if (!body || typeof body !== "object")
        return jsonResponse({ error: "Invalid decision" }, 400);
      const { threadId, id, action, text } = body as Record<string, unknown>;
      if (typeof threadId !== "string") return jsonResponse({ error: "Missing thread" }, 400);
      const error = decideReview(threadId, id, action, text);
      return error ? jsonResponse({ error }, 409) : jsonResponse(readReview(threadId));
    }),
  ),
  HttpRouter.add(
    "GET",
    "/api/vibe-custom/profiles",
    Effect.gen(function* () {
      const ok = yield* authenticateScope(AuthOrchestrationReadScope);
      if (!ok) return jsonResponse({ error: "Unauthorized" }, 401);
      return jsonResponse({
        profiles: listVibeCustomProfiles(),
        uiOption: getVibeCustomGlobalUiOption(),
      });
    }),
  ),
  HttpRouter.add(
    "POST",
    "/api/vibe-custom/profiles",
    Effect.gen(function* () {
      const ok = yield* authenticateScope(AuthOrchestrationOperateScope);
      if (!ok) return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      const body = yield* request.json.pipe(Effect.catch(() => Effect.succeed(null)));
      if (!body || typeof body !== "object") {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }
      const record = body as Record<string, unknown>;
      const name = typeof record.name === "string" ? record.name : "";
      const prompt = typeof record.prompt === "string" ? record.prompt : "";
      const tools = Array.isArray(record.tools)
        ? record.tools.filter((item): item is string => typeof item === "string")
        : undefined;
      const model = typeof record.model === "string" ? record.model : undefined;
      try {
        const profile = saveVibeCustomProfile({
          name,
          prompt,
          ...(tools !== undefined ? { tools } : {}),
          ...(model !== undefined ? { model } : {}),
        });
        return jsonResponse({
          profile,
          profiles: listVibeCustomProfiles(),
        });
      } catch (error) {
        return jsonResponse(
          { error: error instanceof Error ? error.message : "Failed to save profile" },
          400,
        );
      }
    }),
  ),
  HttpRouter.add(
    "GET",
    "/api/vibe-custom/state",
    Effect.gen(function* () {
      const ok = yield* authenticateScope(AuthOrchestrationReadScope);
      if (!ok) return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      const url = parseRequestUrl(request);
      const threadId = url?.searchParams.get("threadId")?.trim() || "__default__";
      const messageId = url?.searchParams.get("messageId");
      if (messageId) return jsonResponse({ prefill: readTurnPrefill(threadId, messageId) });
      return jsonResponse({
        state: getVibeCustomThreadState(threadId),
        profiles: listVibeCustomProfiles(),
      });
    }),
  ),
  HttpRouter.add(
    "PUT",
    "/api/vibe-custom/state",
    Effect.gen(function* () {
      const ok = yield* authenticateScope(AuthOrchestrationOperateScope);
      if (!ok) return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      const body = yield* request.json.pipe(Effect.catch(() => Effect.succeed(null)));
      if (!body || typeof body !== "object") {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }
      const record = body as Record<string, unknown>;
      const threadId =
        typeof record.threadId === "string" && record.threadId.trim().length > 0
          ? record.threadId.trim()
          : "__default__";
      const patch =
        record.patch && typeof record.patch === "object"
          ? (record.patch as Partial<VibeCustomThreadState>)
          : {};
      if (typeof record.messageId === "string" && record.messageId) {
        return jsonResponse({ prefill: saveTurnPrefill(threadId, record.messageId, patch) });
      }
      const state = updateVibeCustomThreadState(threadId, patch);
      return jsonResponse({ state });
    }),
  ),
  HttpRouter.add(
    "POST",
    "/api/vibe-custom/adopt-draft",
    Effect.gen(function* () {
      const ok = yield* authenticateScope(AuthOrchestrationOperateScope);
      if (!ok) return jsonResponse({ error: "Unauthorized" }, 401);
      const request = yield* HttpServerRequest.HttpServerRequest;
      const body = yield* request.json.pipe(Effect.catch(() => Effect.succeed(null)));
      if (!body || typeof body !== "object") {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }
      const record = body as Record<string, unknown>;
      const draftKey = typeof record.draftKey === "string" ? record.draftKey.trim() : "";
      const threadId = typeof record.threadId === "string" ? record.threadId.trim() : "";
      if (!draftKey || !threadId) {
        return jsonResponse({ error: "Missing draftKey or threadId" }, 400);
      }
      const state = adoptDraftVibeCustomState(draftKey, threadId);
      return jsonResponse({ state });
    }),
  ),
);
