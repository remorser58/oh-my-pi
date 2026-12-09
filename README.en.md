# oh-my-pi (OMP) — Overview and getting started

[English](https://github.com/remorser58/oh-my-pi/blob/main/README.en.md) · [日本語](https://github.com/remorser58/oh-my-pi/blob/main/README.ja.md) · [한국어](https://github.com/remorser58/oh-my-pi/blob/main/README.ko.md) · [简体中文](https://github.com/remorser58/oh-my-pi/blob/main/README.zh-CN.md)

OMP is a terminal AI coding agent that connects file editing, language servers, debugger tools, model providers and subagents in one workspace.

This is a concise guide to this fork, not a full translation of the original README.

This repository is a public fork of: [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi).

## What it does

- Read, search and edit project files with built-in tools.
- Use language-server and debugger integrations alongside model conversations.
- Extend the agent with skills, MCP servers and provider configuration.

## Getting started

Choose an installation method in the main README. The following command installs the upstream package; it does not build this fork. Configure a provider using the Providers guide before starting model work.

```sh
bun install -g @oh-my-pi/pi-coding-agent
```

## Requirements and scope

The README documents macOS, Linux and Windows. Package installation requires Bun 1.4.4 or newer. Model access and optional native tools depend on your selected provider and environment.

## Questions and answers

### Does cloning this repository provide a model account?

No. Model access is configured separately. The Providers guide covers hosted services, local engines and credentials.

### How can I use tools beyond the built-in set?

Read the MCP configuration and extensions guides. Which tools are available depends on the servers and extensions you configure.

## Source documentation

- [README.md](https://github.com/remorser58/oh-my-pi/blob/main/README.md)
- [docs/providers.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/providers.md)
- [docs/mcp-config.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/mcp-config.md)
- [docs/extensions.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/extensions.md)
- [LICENSE](https://github.com/remorser58/oh-my-pi/blob/main/LICENSE)

Source baseline: [72c608d70e70](https://github.com/remorser58/oh-my-pi/commit/72c608d70e702e7938722c74d384b66f5c869d92).
