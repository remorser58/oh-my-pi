# oh-my-pi (OMP) — 概要と使い方

[English](https://github.com/remorser58/oh-my-pi/blob/main/README.en.md) · [日本語](https://github.com/remorser58/oh-my-pi/blob/main/README.ja.md) · [한국어](https://github.com/remorser58/oh-my-pi/blob/main/README.ko.md) · [简体中文](https://github.com/remorser58/oh-my-pi/blob/main/README.zh-CN.md)

OMP は、ファイル編集、言語サーバー、デバッガー、モデルプロバイダー、サブエージェントをひとつの作業環境で扱うターミナル用 AI コーディングエージェントです。

このフォークの概要です。既存 README 全文の翻訳ではありません。

このリポジトリは次のプロジェクトの公開フォークです: [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi).

## 主な機能

- 組み込みツールでプロジェクトのファイルを読み、検索し、編集します。
- モデルとの対話で言語サーバーやデバッガーの機能を使えます。
- スキル、MCP サーバー、プロバイダー設定で拡張できます。

## 始め方

メイン README で導入方法を選んでください。次のコマンドは上流のパッケージをインストールし、このフォークをビルドするものではありません。モデルを使う前に Providers ガイドに沿って接続先を設定してください。

```sh
bun install -g @oh-my-pi/pi-coding-agent
```

## 動作条件と範囲

README には macOS、Linux、Windows の導入方法があります。パッケージ版には Bun 1.4.4 以降が必要です。モデルへの接続と任意のネイティブツールは、選択したプロバイダーと環境に依存します。

## よくある質問

### リポジトリを複製するとモデルのアカウントも使えますか。

いいえ。モデルへの接続は別途設定します。Providers ガイドにホスト型サービス、ローカルエンジン、認証情報の説明があります。

### 組み込み以外のツールを追加できますか。

MCP 設定と拡張機能のガイドを参照してください。使えるツールは設定したサーバーや拡張機能によって変わります。

## 元のドキュメント

- [README.md](https://github.com/remorser58/oh-my-pi/blob/main/README.md)
- [docs/providers.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/providers.md)
- [docs/mcp-config.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/mcp-config.md)
- [docs/extensions.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/extensions.md)
- [LICENSE](https://github.com/remorser58/oh-my-pi/blob/main/LICENSE)

参照したソース: [72c608d70e70](https://github.com/remorser58/oh-my-pi/commit/72c608d70e702e7938722c74d384b66f5c869d92).
