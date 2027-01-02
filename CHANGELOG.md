# Changelog

このプロジェクトの注目すべき変更を記録します。形式は[Keep a Changelog](https://keepachangelog.com/ja/1.1.0/)に基づき、[Semantic Versioning](https://semver.org/lang/ja/)に従います。

## [0.11.11] - 2027-01-02

### Changed

- 診断 JSON の編集画面を `@kubohiroya/turbowarp-extension-data-editor` の `sourceTextBinding` と `extensionSchemaBundle` から作り、複製を外した。ブロックと保存される値は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.10` に固定。

## [0.11.10] - 2027-01-02

### Changed

- 共通部品 `@kubohiroya/turbowarp-runtime-adapter` を 0.8.1 に上げた。ブロックの動作は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.9` に固定。

## [0.11.9] - 2027-01-02

### Changed

- 編集画面で、`SEVERITY` の代わりに「重大度」（英語では Severity）と表示する。ブロックと保存される値は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.8` に固定。

## [0.11.8] - 2027-01-02

### Changed

- 重大度の編集画面の定義を `@kubohiroya/turbowarp-extension-data-editor` の `createFixedInputOwnerEditors` から作り、複製を外した。ブロックと保存される値は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.7` に固定。

## [0.11.7] - 2027-01-01

### Changed

- 編集画面の登録、読み直し、解除を `@kubohiroya/turbowarp-extension-data-editor` の `registerBlockEditors` に任せ、拡張ごとの複製を外した。ブロックの動作は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.6` に固定。

## [0.11.6] - 2027-01-02

### Fixed

- 別の作品を開いたとき、ブロックの編集画面を登録し直せなくても、作品の読み込みを止めないようにした。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.5` に固定。

## [0.11.5] - 2026-12-30

### Added

- エディターが作品の拡張の版を更新するときに照合する `dist/extension-package.json` を配布物に追加。API と実行時の動作は変わらない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.4` に固定。

## [0.11.4] - 2026-12-14

### Changed

- README と README.ja.md の冒頭に、機能を示す図版を掲げた（kubohiroya/turbowarp-plus-packages#204）。コードの変更はない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.3` に固定。

## [0.11.3] - 2026-12-14

### Changed

- README に書かれていなかった機能を文書に追記（kubohiroya/turbowarp-plus-packages#201）。コードの変更はない。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.11.2` に固定。

## [0.11.2] - 2026-11-24

### Changed

- 実行時依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.11.4` から `^0.11.5` へ更新。

## [0.11.1] - 2026-11-24

### Changed

- 実行時依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.11.2` から `^0.11.4` へ更新。

## [0.11.0] - 2026-11-22

### Changed

- 実行時依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.11.0` から `^0.11.2` へ更新。
- ビルド依存 `@kubohiroya/turbowarp-extension-manifest` を `^0.5.0` から `^0.6.0` へ更新。

## [0.10.1] - 2026-11-21

- パッケージにリソース利用宣言を追加。切り戻しは `@kubohiroya/turbowarp-diagnostic-overlay@0.10.0` に固定。

## [0.10.0] - 2026-11-20

### Changed

- @kubohiroya/turbowarp-extension-data-editor を ^0.8.1 から ^0.11.0 へ更新。

## [0.9.1] - 2026-11-15

### Fixed

- 別の作品を開いたあと（`RUNTIME_DISPOSED` のあと）も、ブロックの編集ダイアログを開けるようにした。外した登録を次の `PROJECT_LOADED` で登録し直す (#37)。
- 別の作品を開いたあとも、診断のオーバーレイを表示できるようにした。`RUNTIME_DISPOSED` では表示中の診断を消すだけにし、オーバーレイ用ホストの破棄は持ち主が `dispose()` を呼んだときに限る (#38)。

## [0.9.0] - 2026-11-09

### Changed

- 実行時依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.5.0` から `^0.8.1` へ更新。
- ビルド依存 `@kubohiroya/vite-plugin-turbowarp-extension` を `^0.10.0` から `^0.11.0` へ更新。

## [0.8.0] - 2026-10-29

### Changed

- 製作者情報を name: `Hiroya Kubo`、email: `hiroya@cuc.ac.jp`、url: `https://github.com/kubohiroya` のオブジェクトへ統一。
- 実行時依存 `@kubohiroya/turbowarp-extension-data-editor` を `^0.4.0` から `^0.5.0` へ更新。
- ビルド依存 `@kubohiroya/turbowarp-extension-manifest` を `^0.4.0` から `^0.5.0` へ更新。
- ビルド依存 `@kubohiroya/vite-plugin-turbowarp-extension` を `^0.9.0` から `^0.10.0` へ更新。
- ロールバック: `@kubohiroya/turbowarp-diagnostic-overlay@0.7.0` を固定して利用する。

## [0.7.0] - 2026-10-27

### Changed

- 共通data-editorとmanifest 0.4.0、vite-plugin 0.9.0へ追従し、版・lockfile・配布物・利用例を更新します。
- 診断オーバーレイのruntime APIと拡張ブロックの契約を維持します。
- 切り戻しは`@kubohiroya/turbowarp-diagnostic-overlay@0.6.0`への固定です。

## [0.6.0] - 2026-10-26

### Changed

- 共通エディター0.3.4、ビルドプラグイン0.8.0へ追従し、配布物を再生成しました。
- 既存API・保存形式・既定OFFの機能フラグを維持します。

### Compatibility

- 移行は不要です。問題がある場合は0.5.1へ固定して切り戻せます。

## [0.5.1] - 2026-10-19

### Changed

- 既存の公開API・保存形式・既定OFFのフラグを維持し、共通エディターとビルド依存を検証済みの最新npm改訂版へ固定しました。
- 公開パッケージに基準Git SHAとリリース用変更状態のメタデータを追加しました。

### Compatibility

- 既存データの移行は不要です。flagをOFFにして再読込するか、`@kubohiroya/turbowarp-diagnostic-overlay@0.5.0`へ固定してロールバックできます。

## [0.5.0] - 2026-10-18

### Added

- 固定Schemaに基づくSource/Form編集とseverity選択、既存GUIの編集導線に必要なblock iconを追加しました。
- 起動時固定・既定OFFの`blockEditorSourceForms`と`blockEditorDialogs`により段階導入します。

### Compatibility

- 既存APIとraw保存形式を保持します。無変更・Cancelでは元の入力を維持します。
- flagをOFFにして再読込するか、`@kubohiroya/turbowarp-diagnostic-overlay@0.4.0`へ固定してロールバックできます。

## [0.4.0] - 2026-09-13

### Added

- TurboWarp block contractを機械検証するための決定的な`dist/extension-manifest.json`を追加しました。

### Compatibility

- 利用側は`@kubohiroya/turbowarp-diagnostic-overlay@0.3.0`へ固定してロールバックできます。

## [0.3.0] - 2026-09-10

### Changed

- リポジトリスクリプトを`.mjs`からTypeScriptへ移行し、Nodeのネイティブ型ストリッピングで実行するようにしました。
- `engines.node`を`>=22.18.0`に引き上げました。型ストリッピングがフラグなしで動作する最初のリリースです。
- ビルドをVite 8および`vite-plugin-turbowarp-extension` 0.3.0へ更新しました。生成される拡張機能バンドルが再生成されます。

## [0.2.0] - 2026-08-25

### Changed

- ルート`LICENSE`をMozilla Public License 2.0正式全文へ更新
- repository policyと`repo:check`を追加し、license、README、bundle metadata、package archiveを検査
- README、Pages、CHANGELOGの公開version表記を`0.2.0`へ同期

### Compatibility

- diagnostic validation、SVG生成、overlay lifecycle、Extension ID、opcodeは変更なし
- 利用側は`@kubohiroya/turbowarp-diagnostic-overlay@0.1.1`へ固定してロールバック可能

## [0.1.1] - 2026-08-06

### Added

- English/JapaneseのGitHub Pages利用ガイド
- ドキュメントの構造とローカルリンクを検証するsite check
- Pagesの自動deploy workflow

### Compatibility

- runtime API、ブロック、配布JavaScriptの挙動は0.1.0から変更なし
- 利用側は`@kubohiroya/turbowarp-diagnostic-overlay@0.1.0`へ固定してロールバック可能

## [0.1.0] - 2026-08-03

### Added

- 汎用`Diagnostic`データモデルとJSON validator
- XMLエスケープ済みの純粋SVG renderer
- TurboWarpステージに追従する非操作型DOM overlay
- 表示、JSON表示、消去、表示中判定、SVG生成、最後の診断JSONブロック
- 副作用のない`composition`、`diagnostic`、`svg-renderer` package exports

[0.2.0]: https://github.com/kubohiroya/turbowarp-diagnostic-overlay/releases/tag/v0.2.0
[0.1.1]: https://github.com/kubohiroya/turbowarp-diagnostic-overlay/releases/tag/v0.1.1
[0.1.0]: https://github.com/kubohiroya/turbowarp-diagnostic-overlay/releases/tag/v0.1.0
