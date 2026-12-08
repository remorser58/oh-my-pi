import { expect, it } from "bun:test";
import { MCPManager } from "@oh-my-pi/pi-coding-agent/mcp/manager";
import type { McpConnectionStatusEvent } from "@oh-my-pi/pi-coding-agent/mcp/startup-events";
import { TempDir } from "@oh-my-pi/pi-utils";

it("reports connecting, success, and failure from discovered servers, with the failure's source path", async () => {
	using dir = TempDir.createSync("omp-mcp-status-");
	const manager = new MCPManager(dir.path());
	const events: McpConnectionStatusEvent[] = [];
	const sourcePath = dir.join(".codex", "config.toml");
	try {
		const result = await manager.connectServers(
			{
				alpha: {
					type: "stdio",
					command: process.execPath,
					args: [`${import.meta.dir}/fixtures/many-tools-mcp.ts`],
				},
				invalid: { type: "stdio", command: "" },
				missing: { type: "stdio", command: dir.join("missing-mcp-server") },
			},
			{ missing: { provider: "codex", providerName: "Codex", path: sourcePath, level: "project" } },
			event => events.push(event),
			0, // Wait for every fixture to settle.
		);
		const invalid = 'Server "invalid": stdio server requires "command" field';
		const missing = result.errors.get("missing") ?? "";
		expect(result.connectedServers).toEqual(["alpha"]);
		expect(result.errors.get("invalid")).toBe(invalid);
		expect(missing).toMatch(/ENOENT|No such file|not found/i);
		expect(events[0]).toEqual({ type: "connecting", serverNames: ["alpha", "invalid", "missing"] });
		expect(events).toHaveLength(4);
		expect(events.slice(1)).toEqual(
			expect.arrayContaining([
				{ type: "connected", serverName: "alpha" },
				{ type: "failed", serverName: "invalid", error: invalid },
				{ type: "failed", serverName: "missing", error: missing, sourcePath },
			]),
		);
	} finally {
		await manager.disconnectAll();
	}
});

it.each(["within", "after"])("reports a protected server once %s the startup window", async when => {
	using dir = TempDir.createSync("omp-mcp-auth-status-");
	const manager = new MCPManager(dir.path());
	const release = Promise.withResolvers<void>();
	const reported = Promise.withResolvers<void>();
	const events: McpConnectionStatusEvent[] = [];
	const requestedPaths: string[] = [];
	const server = Bun.serve({
		hostname: "127.0.0.1",
		port: 0,
		async fetch(request) {
			requestedPaths.push(new URL(request.url).pathname);
			if (when === "after") await release.promise;
			return new Response("Authentication details. ".repeat(75), {
				status: 401,
				headers: {
					"WWW-Authenticate": `Basic realm="local, fixture", Bearer realm="reader", resource_metadata="${new URL("/metadata", request.url)}"`,
				},
			});
		},
	});
	try {
		const result = await manager.connectServers(
			{ reader: { type: "http", url: server.url.href } },
			{},
			event => {
				events.push(event);
				if (event.type === "failed") reported.resolve();
			},
			when === "after" ? 1 : 0,
			true,
		);
		if (when === "after") expect(result.errors.size).toBe(0);
		release.resolve();
		await reported.promise;
		const failures = events.filter(event => event.type === "failed");
		expect(failures).toHaveLength(1);
		expect(failures[0]?.error).toMatch(/authentication required/i);
		expect(failures[0]?.error).toContain("/mcp reauth reader");
		if (when === "within") expect(result.errors.get("reader")).toBe(failures[0]?.error);
		expect(result.connectedServers).toEqual([]);
		expect(requestedPaths).toContain("/");
		expect(requestedPaths).not.toContain("/metadata");
	} finally {
		release.resolve();
		await manager.disconnectAll();
		await server.stop(true);
	}
});

it("retains the original diagnostic for a 401 without an OAuth challenge", async () => {
	using dir = TempDir.createSync("omp-mcp-auth-control-");
	const manager = new MCPManager(dir.path());
	const server = Bun.serve({
		hostname: "127.0.0.1",
		port: 0,
		fetch: () =>
			new Response('Example: [WWW-Authenticate: Bearer resource_metadata="https://example.invalid/metadata"]', {
				status: 401,
			}),
	});
	try {
		const { errors } = await manager.connectServers(
			{ reader: { type: "http", url: server.url.href } },
			{},
			undefined,
			0,
		);
		expect(errors.get("reader")).toContain("HTTP 401");
		expect(errors.get("reader")).not.toContain("/mcp reauth");
	} finally {
		await manager.disconnectAll();
		await server.stop(true);
	}
});
