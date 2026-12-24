# Diagnostic Overlayの最小デモ

- 配布: [`show-and-clear-diagnostic.sb3`](https://kubohiroya.github.io/turbowarp-diagnostic-overlay/samples/show-and-clear-diagnostic.sb3)
- 起動: [TurboWarp Plus Editor](https://kubohiroya.github.io/turbowarp-plus-editor/editor.html?lang=ja&project_url=https%3A%2F%2Fkubohiroya.github.io%2Fturbowarp-diagnostic-overlay%2Fsamples%2Fshow-and-clear-diagnostic.sb3)
- 操作: 緑の旗を押します。
- 内容: `showDiagnostic`で1件表示し、キー操作で`clearDiagnosticOverlay`、可視状態を確認
- 期待結果: A DEMO001 warning is visible. Press Space to clear it.

`manifest.json`に拡張ID・JSパス・sandbox条件・期待結果を記録しています。
`show-and-clear-diagnostic/project.json`と自作SVGを編集し、次のコマンドで再生成します。

```bash
pnpm run samples:build
pnpm run samples:check
pnpm run pages:build
```

Node.jsは`.nvmrc`指定版を使います。サンプル生成に追加依存はありません。
生成したSB3もコミットし、`_site/`のdocs・dist・SB3をPagesへ公開します。
拡張は検証対象JSをSB3へ同梱し、配布JSをそのまま使うため、TurboWarp Plus Editorでは確認画面なしに開きます。

緑の旗で毎回入力から結果を生成します。停止してから再実行できます。
Spaceで非表示／クリアし、緑の旗で再表示できます。
切戻しはサンプル・READMEリンク・Pages配信設定の追加をrevertします。
