import {registerBlockEditors, type BlockEditorRegistration} from '@kubohiroya/turbowarp-extension-data-editor';
import {isJapanese, listen} from '@kubohiroya/turbowarp-runtime-adapter/extension';
import {sourceEditorDefinitions} from './editor-schema.js';
import {createFixedInputEditorDefinitions} from './fixed-input-editors.js';
import definitions from './block-definitions.json' with {type: 'json'};
import {extensionConfig} from './config.js';
import {parseDiagnosticJson} from './diagnostic.js';
import type {Diagnostic, DiagnosticSeverity} from './diagnostic.js';
import type {DiagnosticOverlayController} from './overlay.js';
import type {ScratchApi, TurboWarpRuntime} from './scratch.js';

type BlockTypeName = 'COMMAND' | 'REPORTER' | 'BOOLEAN';
type ArgumentTypeName = 'STRING';
type BlockArguments = Record<string, unknown>;

interface DefinitionArgument {
  type: ArgumentTypeName;
  defaultValue: string;
  menu?: string;
}

interface DefinitionBlock {
  opcode: string;
  blockType: BlockTypeName;
  text: string;
  description: string;
  disableMonitor?: boolean;
  arguments: Record<string, DefinitionArgument>;
}

const blockDefinitions = definitions.blocks as readonly DefinitionBlock[];

export class DiagnosticOverlayExtension {
  private disposed = false;
  private readonly editors: BlockEditorRegistration | undefined;
  private readonly stopListening: () => void;

  public constructor(
    private readonly scratch: ScratchApi,
    private readonly controller: DiagnosticOverlayController
  ) {
    const runtime: TurboWarpRuntime = scratch.vm.runtime;
    this.editors = registerBlockEditors(scratch, runtime, {
      fixedInputs: () => createFixedInputEditorDefinitions(isJapanese(scratch)),
      sourceEditors: () => sourceEditorDefinitions
    });
    // The stage overlay stays for the next project, so only the current diagnostic is cleared.
    const clear = () => this.controller.clear();
    this.stopListening = listen(runtime, {PROJECT_LOADED: clear, RUNTIME_DISPOSED: clear});
  }

  public getInfo(): Record<string, unknown> {
    return {
      id: extensionConfig.id,
      blockIconURI: extensionConfig.blockIconURI,
      docsURI: 'https://kubohiroya.github.io/turbowarp-diagnostic-overlay/',
      name: this.scratch.translate(definitions.extensionName),
      color1: '#C44747',
      color2: '#A83B3B',
      color3: '#8C3030',
      blocks: blockDefinitions.map((block) => this.toScratchBlock(block)),
      menus: {
        severityMenu: {
          acceptReporters: true,
          items: ['info', 'warning', 'error', 'fatal']
        }
      }
    };
  }

  public showDiagnostic(args: BlockArguments): void {
    const diagnostic: Diagnostic = {
      severity: this.severity(args.SEVERITY),
      code: this.string(args.CODE),
      message: this.string(args.MESSAGE)
    };
    this.controller.show(diagnostic);
  }

  public showDiagnosticJson(args: BlockArguments): void {
    this.controller.show(parseDiagnosticJson(this.string(args.DIAGNOSTIC)));
  }

  public clearDiagnosticOverlay(): void {
    this.controller.clear();
  }

  public diagnosticOverlayVisible(): boolean {
    return this.controller.isVisible();
  }

  public diagnosticSvg(args: BlockArguments): string {
    return this.controller.render(parseDiagnosticJson(this.string(args.DIAGNOSTIC)));
  }

  public lastDiagnosticJson(): string {
    return this.controller.lastDiagnosticJson();
  }

  /** Final disposal by the owner: nothing registers again after it. */
  public readonly dispose = (): void => {
    if (this.disposed) return;
    this.disposed = true;
    this.stopListening();
    this.editors?.dispose();
    this.controller.dispose();
  };

  private toScratchBlock(block: DefinitionBlock): Record<string, unknown> {
    return {
      opcode: block.opcode,
      blockType: this.scratch.BlockType[block.blockType],
      text: this.scratch.translate(block.text),
      ...(block.disableMonitor ? {disableMonitor: true} : {}),
      arguments: Object.fromEntries(
        Object.entries(block.arguments).map(([name, argument]) => [
          name,
          {
            type: this.scratch.ArgumentType[argument.type],
            defaultValue: argument.defaultValue,
            ...(argument.menu ? {menu: argument.menu} : {})
          }
        ])
      )
    };
  }

  private string(value: unknown): string {
    return this.scratch.Cast.toString(value);
  }

  private severity(value: unknown): DiagnosticSeverity {
    const severity = this.string(value).trim().toLowerCase();
    if (severity === 'info' || severity === 'warning' || severity === 'error' || severity === 'fatal') {
      return severity;
    }
    throw new Error(`Unsupported diagnostic severity: ${severity}`);
  }
}
