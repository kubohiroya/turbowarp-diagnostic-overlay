# TurboWarp-Diagnostic-Overlay

<img src="assets/block-icon.svg" alt="" width="48" height="48">

English | [日本語](README.ja.md)

An application-neutral TurboWarp extension that validates structured diagnostics, renders them as
safe SVG text, and displays them over the stage. It does not depend on a particular application or
DSL.

The [English guide](https://kubohiroya.github.io/turbowarp-diagnostic-overlay/) and
[Japanese guide](https://kubohiroya.github.io/turbowarp-diagnostic-overlay/ja/) cover installation,
the Composition API, safety, and lifecycle behavior.

## Runnable sample

[**Open the demo in TurboWarp Editor**](https://turbowarp.org/editor?project_url=https%3A%2F%2Fkubohiroya.github.io%2Fturbowarp-diagnostic-overlay%2Fsamples%2Fshow-and-clear-diagnostic.sb3) · [Download the SB3](https://kubohiroya.github.io/turbowarp-diagnostic-overlay/samples/show-and-clear-diagnostic.sb3)

Select **Run without sandbox**, then **Allow**, and click the green flag.
A DEMO001 warning is visible. Press Space to clear it.

Editable sources and expected results: [`samples/README.md`](samples/README.md).
Run `pnpm run samples:build` after source/bundle changes and `pnpm run samples:check` before committing.

## Responsibility boundary

This package validates diagnostic data, generates SVG, and displays, updates, or clears the current
overlay. The caller discovers diagnostics, stops projects or Scratch threads when appropriate, and
persists logs.

The renderer does not accept external SVG or HTML and XML-escapes every input string. The overlay
uses `pointer-events: none`, so it does not block mouse or touch input on the stage.

## Installation

Load [`dist/diagnostic-overlay.js`](dist/diagnostic-overlay.js) as a local custom extension in
TurboWarp Desktop and allow it to **run without the sandbox**.

When installing from npm, pin the reviewed version:

```bash
pnpm add --save-exact @kubohiroya/turbowarp-diagnostic-overlay@0.11.2
```

The standalone extension is also available from this version-pinned CDN URL:

```text
https://cdn.jsdelivr.net/npm/@kubohiroya/turbowarp-diagnostic-overlay@0.11.2/dist/diagnostic-overlay.js
```

The machine-readable block API manifest is generated from `src/block-definitions.json` during the
build. Consumers can pin and verify the extension ID, opcodes, block types, argument IDs and types,
and menu references without evaluating the runtime bundle:

```text
https://cdn.jsdelivr.net/npm/@kubohiroya/turbowarp-diagnostic-overlay@0.11.2/dist/extension-manifest.json
```

## Diagnostic JSON

The required fields are `severity`, `code`, and `message`. The `severity` value must be `info`,
`warning`, `error`, or `fatal`.

```json
{
  "severity": "error",
  "code": "DSL401",
  "message": "Stage is not defined",
  "detail": "stage2 has not been registered.",
  "source": {
    "name": "story.kamishibai",
    "line": 18,
    "column": 7,
    "excerpt": "goto: stage2"
  }
}
```

Line and column numbers are positive, one-based integers. Empty optional strings are treated as
omitted. Unknown fields are ignored for forward compatibility.

## Blocks

<!-- BEGIN GENERATED BLOCKS -->

### `show [SEVERITY] diagnostic [CODE]: [MESSAGE]`

Displays a simple diagnostic on the TurboWarp stage.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `showDiagnostic` |
| `SEVERITY` | String, default: `error`, menu: `severityMenu` |
| `CODE` | String, default: `APP001` |
| `MESSAGE` | String, default: `Something went wrong.` |

### `show diagnostic JSON [DIAGNOSTIC]`

Validates and displays one structured diagnostic JSON object.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `showDiagnosticJson` |
| `DIAGNOSTIC` | String, default: `{"severity":"error","code":"APP001","message":"Something went wrong."}` |

### `clear diagnostic overlay`

Removes the current diagnostic overlay without stopping the project.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `clearDiagnosticOverlay` |

### `diagnostic overlay is visible?`

Returns whether a diagnostic overlay is currently visible.

| Property | Value |
|---|---|
| Type | Boolean |
| Opcode | `diagnosticOverlayVisible` |
| Monitor | Disabled |

### `diagnostic SVG for JSON [DIAGNOSTIC]`

Returns safe SVG text for one diagnostic without displaying it.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `diagnosticSvg` |
| Monitor | Disabled |
| `DIAGNOSTIC` | String, default: `{"severity":"warning","code":"APP002","message":"Please check the input."}` |

### `last diagnostic JSON`

Returns the last displayed normalized diagnostic as JSON, or an empty string.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `lastDiagnosticJson` |
| Monitor | Disabled |

<!-- END GENERATED BLOCKS -->

## Composition API

The package root and `/composition` are side-effect-free ES modules and do not register an extension
with TurboWarp automatically.

```ts
import {
  createDiagnosticOverlayComposition,
  renderDiagnosticSvg
} from '@kubohiroya/turbowarp-diagnostic-overlay/composition';

const {extension, controller} = createDiagnosticOverlayComposition(Scratch);

// Register once at the composition root.
Scratch.extensions.register(extension);

controller.show({
  severity: 'error',
  code: 'APP001',
  message: 'Check the input.'
});

const svg = renderDiagnosticSvg({
  severity: 'warning',
  code: 'APP002',
  message: 'This value is deprecated.'
});
```

Import the pure renderer from `@kubohiroya/turbowarp-diagnostic-overlay/svg-renderer` when no
extension or overlay controller is needed.

See the [English specification](docs/specification.md) or
[Japanese specification](docs/ja/specification.md) for the complete contract.

### Options, validation and custom hosts

`createDiagnosticOverlayComposition(Scratch, {host, svg})` takes two optional settings, and `renderDiagnosticSvg(diagnostic, options)` takes the same `svg` object:

| Option | Default | Accepted range |
|---|---|---|
| `svg.width` | 480 (the stage width when composed) | 160-4096 |
| `svg.height` | 360 (the stage height when composed) | 120-4096 |
| `svg.maxMessageLines` | 3 | 1-12 |
| `svg.maxDetailLines` | 4 | 1-20 |
| `svg.maxExcerptLines` | 4 | 1-20 |

Values are rounded and clamped to the range; a value that is not finite falls back to the default.

`host` replaces the DOM overlay. It implements `DiagnosticOverlayHost`: `showSvg(svg, accessibleText)`, `clear()`, `isVisible()` and `dispose()`. The returned `controller` offers `show(diagnostic)` (renders, displays and returns the SVG), `render(diagnostic)` (returns the SVG without displaying it), `clear()`, `isVisible()`, `lastDiagnosticJson()` and `dispose()`. The default `BrowserStageOverlayHost` marks its element with `data-turbowarp-diagnostic-overlay`, `role="alert"` and `aria-live="assertive"`.

`parseDiagnosticJson(text)` and `normalizeDiagnostic(value)` return the frozen normalized diagnostic, or throw `DiagnosticValidationError` whose `path` names the field (for example `$.source.line`). `severity` is trimmed and case-insensitive, so `"Error"` is accepted. Text fields are trimmed, and the limits are 65536 characters for the JSON, 256 for `code`, 16384 for `message`, 32768 for `detail` and `source.excerpt`, and 2048 for `source.name`. `accessibleDiagnosticText(diagnostic)` returns the text used for `aria-label`, and `DIAGNOSTIC_SEVERITIES` lists the four severities.

## Development

Use Node.js 24 or later with Corepack.

```bash
npm install --global corepack@latest
corepack enable
pnpm install --frozen-lockfile
pnpm run check
pnpm run release:check
```

`dist/diagnostic-overlay.js` and `dist/extension-manifest.json` are committed as reviewable generated
artifacts. Run `pnpm run docs` after changing block definitions to update this README.

## Release

Keep the pinned version in `package.json`, this README, the public guides, and `CHANGELOG.md` in
sync in every release PR. After CI and the Pages deployment succeed on `main`, create a
`v<version>` tag on that merge commit. Pushing the tag creates the GitHub Release and standalone
extension artifact. Publish the same version to npm exactly once. Consumers can roll back by
pinning the preceding version.

## License

SPDX-License-Identifier: MPL-2.0

## 固定引数の編集フォーム（S3-4）

共通エディターの起動時フラグ `blockEditorFixedInputs` とDialogsがONのGUIでは、`showDiagnostic` の `SEVERITY` だけを固定フォームとして登録します。旧GUI・フラグOFFでは追加登録を行いません。Schemaの正本は `schemas/block-editor-fixed-inputs.schema.json#/$defs/showDiagnostic/properties/SEVERITY`、codecと登録は `src/fixed-input-editors.ts` です。既存raw値・未変更alias・未知enumは無操作保存で書き換えず、reporterを評価しません。明示変更だけを検査し、他の引数やブロック宣言、保存形式を変更しません。

SEVERITYの候補はinfo/warning/error/fatalです。既存runtimeのtrim/lowercaseを投影へ適用し、未変更の原文は保持します。CODE/MESSAGEは今回のbindingに追加しません。

登録はoptional API（apiVersion:1）に限定し、RUNTIME_DISPOSED/明示disposeで解除します。起動フラグOFF＋再読込で従来経路へ切り戻せます。依存を戻す場合はmanifest/lock/実解決を一組で復旧します。npm公開や後続段階の動的候補は含みません。

Schemaが記述する契約の根拠は実getInfoの宣言と既存の純粋なruntime変換です。SchemaBundleのretrievalUriはこのローカル文書の識別子であり、URL配信済み・HTTP取得によるref解決を意味しません。Schemaは同梱文書だけでcompileします。

Registration uses the optional editor API available when the extension instance is constructed. Adding or replacing that API later is not followed automatically; reload the GUI and reconstruct the extension instance after changing the startup configuration.
