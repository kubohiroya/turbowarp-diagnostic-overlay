import { registerBlockEditors } from '@kubohiroya/turbowarp-extension-data-editor';
import { isJapanese, listen } from '@kubohiroya/turbowarp-runtime-adapter/extension';
import { sourceEditorDefinitions } from './editor-schema.js';
import { createFixedInputEditorDefinitions } from './fixed-input-editors.js';
import definitions from './block-definitions.json' with { type: 'json' };
import { extensionConfig } from './config.js';
import { parseDiagnosticJson } from './diagnostic.js';
const blockDefinitions = definitions.blocks;
export class DiagnosticOverlayExtension {
    scratch;
    controller;
    disposed = false;
    editors;
    stopListening;
    constructor(scratch, controller) {
        this.scratch = scratch;
        this.controller = controller;
        const runtime = scratch.vm.runtime;
        this.editors = registerBlockEditors(scratch, runtime, {
            fixedInputs: () => createFixedInputEditorDefinitions(isJapanese(scratch)),
            sourceEditors: () => sourceEditorDefinitions
        });
        // The stage overlay stays for the next project, so only the current diagnostic is cleared.
        const clear = () => this.controller.clear();
        this.stopListening = listen(runtime, { PROJECT_LOADED: clear, RUNTIME_DISPOSED: clear });
    }
    getInfo() {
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
    showDiagnostic(args) {
        const diagnostic = {
            severity: this.severity(args.SEVERITY),
            code: this.string(args.CODE),
            message: this.string(args.MESSAGE)
        };
        this.controller.show(diagnostic);
    }
    showDiagnosticJson(args) {
        this.controller.show(parseDiagnosticJson(this.string(args.DIAGNOSTIC)));
    }
    clearDiagnosticOverlay() {
        this.controller.clear();
    }
    diagnosticOverlayVisible() {
        return this.controller.isVisible();
    }
    diagnosticSvg(args) {
        return this.controller.render(parseDiagnosticJson(this.string(args.DIAGNOSTIC)));
    }
    lastDiagnosticJson() {
        return this.controller.lastDiagnosticJson();
    }
    /** Final disposal by the owner: nothing registers again after it. */
    dispose = () => {
        if (this.disposed)
            return;
        this.disposed = true;
        this.stopListening();
        this.editors?.dispose();
        this.controller.dispose();
    };
    toScratchBlock(block) {
        return {
            opcode: block.opcode,
            blockType: this.scratch.BlockType[block.blockType],
            text: this.scratch.translate(block.text),
            ...(block.disableMonitor ? { disableMonitor: true } : {}),
            arguments: Object.fromEntries(Object.entries(block.arguments).map(([name, argument]) => [
                name,
                {
                    type: this.scratch.ArgumentType[argument.type],
                    defaultValue: argument.defaultValue,
                    ...(argument.menu ? { menu: argument.menu } : {})
                }
            ]))
        };
    }
    string(value) {
        return this.scratch.Cast.toString(value);
    }
    severity(value) {
        const severity = this.string(value).trim().toLowerCase();
        if (severity === 'info' || severity === 'warning' || severity === 'error' || severity === 'fatal') {
            return severity;
        }
        throw new Error(`Unsupported diagnostic severity: ${severity}`);
    }
}
//# sourceMappingURL=extension.js.map