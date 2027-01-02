import {extensionSchemaBundle, sourceTextBinding} from '@kubohiroya/turbowarp-extension-data-editor/schema';
import type {SourceEditorOptions} from '@kubohiroya/turbowarp-extension-data-editor/schema';
import {extensionConfig} from './config.js';
import document from '../schemas/diagnostic.schema.json' with {type: 'json'};
import {parseDiagnosticJson} from './diagnostic.js';
export const diagnosticSchemaBundle = extensionSchemaBundle({ownerId: 'turbowarp-diagnostic-overlay', contractId: 'diagnostic', document, ownerSource: {path: 'src/diagnostic.ts', symbol: 'parseDiagnosticJson'}});
const definitions = [{editorId: 'diagnostic-source', opcodes: ['showDiagnosticJson', 'diagnosticSvg'],
  bindings: [sourceTextBinding({argument: 'DIAGNOSTIC', schemaBundle: diagnosticSchemaBundle, read: JSON.parse, check: parseDiagnosticJson, uiSchema: {severity: {'ui:enum': ['info', 'warning', 'error', 'fatal']}}})]}];

export const sourceEditorDefinitions: readonly SourceEditorOptions[] = definitions.map(({editorId, opcodes, bindings}) => ({
  apiVersion: 1, extensionId: extensionConfig.id, editorId, opcodes: opcodes.map(opcode => `${extensionConfig.id}_${opcode}`), bindings,
  validationContext: () => ({consumerId: extensionConfig.id, nowMs: Date.now(), settings: null})
}));
