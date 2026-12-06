/**
 * Federation routes are mounted at boot.
 *
 * createApp mounts the federation routes only when deps.federation is set
 * (app.ts). The boot used to call wireFederation after createApp, so a server
 * logged federation.ready while its /openapi.json and router had none of the
 * nine federation paths. These tests pin both halves: the boot order, and
 * what createApp does once deps.federation is set (routes in the spec, behind
 * the same bearer auth as every other route).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcrypt";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { createApp } from "../../app.js";
import type { ApiKeyLookup } from "../../auth.js";
import type { ServerDeps } from "../../deps.js";
import { makeMockCognitive } from "../helpers/mockCognitive.js";

const WS = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
const KEY = "mns_test_fedbootmount000000000001";
let keyHash = "";

beforeAll(async () => {
  keyHash = await bcrypt.hash(KEY, 4);
});

function makeApiKeys(): ApiKeyLookup {
  return {
    async listActive() {
      return [
        {
          id: "fed-boot-mount",
          keyHash,
          workspaceId: WS,
          scopes: ["memory:read", "memory:admin", "memory:federation", "federation:admin"],
          plan: "free",
          userId: "fed-boot-mount",
        },
      ];
    },
    async touch() {},
  };
}

function makeApp(withFederation: boolean) {
  const noopSpan = { setAttribute: () => {}, setStatus: () => {}, end: () => {} };
  const federation = {
    peerStore: {
      list: vi.fn().mockResolvedValue([]),
      get: vi.fn().mockResolvedValue(null),
      deletePeer: vi.fn(),
      addPeer: vi.fn(),
    },
    mtls: { processAnnounce: vi.fn(), approveKeyRotation: vi.fn() },
    jobStore: { create: vi.fn(), update: vi.fn(), get: vi.fn() },
    syncEngine: null,
    jtiStore: undefined,
    selfAudience: "mnemo:instance:self",
    transport: { trustProxyHeaders: false, allowInsecure: false },
  };
  const deps = {
    apiKeys: makeApiKeys(),
    embedModel: "text-embedding-3-small",
    cognitive: makeMockCognitive(),
    storage: { appendAuditEntry: vi.fn().mockResolvedValue(undefined) },
    ...(withFederation ? { federation } : {}),
    telemetry: {
      startSpan: () => noopSpan,
      counter: () => {},
      histogram: () => {},
      gauge: () => {},
      shutdown: async () => {},
    },
  } as unknown as ServerDeps;
  return createApp({ deps, version: "test" });
}

const auth = { Authorization: `Bearer ${KEY}` };

describe("federation routes at boot", () => {
  it("the boot wires federation before it builds the app", () => {
    const src = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), "..", "..", "index.ts"),
      "utf8"
    );
    const wireIdx = src.indexOf("await wireFederation({");
    const appIdx = src.indexOf("const app = createApp({ deps");
    expect(wireIdx).toBeGreaterThan(-1);
    expect(appIdx).toBeGreaterThan(-1);
    expect(wireIdx).toBeLessThan(appIdx);
  });

  it("with deps.federation set, /openapi.json lists the nine federation paths", async () => {
    const res = await makeApp(true).request("/openapi.json", { headers: auth });
    expect(res.status).toBe(200);
    const doc = (await res.json()) as { paths: Record<string, unknown> };
    const fed = Object.keys(doc.paths).filter((p) => p.startsWith("/memory/federation/"));
    expect(fed.sort()).toEqual(
      [
        "/memory/federation/items",
        "/memory/federation/peers",
        "/memory/federation/peers/pending",
        "/memory/federation/peers/{id}",
        "/memory/federation/peers/{id}/approve",
        "/memory/federation/peers/{id}/approve-key",
        "/memory/federation/resolve",
        "/memory/federation/sync",
        "/memory/federation/sync/{jobId}",
      ].sort()
    );
  });

  it("a federation route answers 401 without a key and serves with one", async () => {
    const app = makeApp(true);
    const anon = await app.request("/memory/federation/peers");
    expect(anon.status).toBe(401);
    const authed = await app.request("/memory/federation/peers", { headers: auth });
    expect(authed.status).toBe(200);
  });

  it("without deps.federation the routes are not mounted", async () => {
    const res = await makeApp(false).request("/memory/federation/peers", { headers: auth });
    expect(res.status).toBe(404);
  });
});
