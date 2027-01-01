import { extensionConfig } from './config.js';
import { fixedInputSchemaBundle } from './fixed-input-schema.js';
const choices = ["info", "warning", "error", "fatal"];
export const fixedInputEditorDefinitions = [{
        apiVersion: 1, extensionId: extensionConfig.id, editorId: 'showDiagnostic-fixed-inputs',
        opcodes: [`${extensionConfig.id}_showDiagnostic`],
        contractId: 'turbowarp-diagnostic-overlay:showDiagnostic.SEVERITY', contractRevision: 'fixed-inputs-v1',
        bindings: [{ argument: 'SEVERITY', schemaBundle: fixedInputSchemaBundle,
                control: { kind: 'enum', label: 'SEVERITY', choices: [{ "value": "info", "label": "info" }, { "value": "warning", "label": "warning" }, { "value": "error", "label": "error" }, { "value": "fatal", "label": "fatal" }] },
                read(value) {
                    if (typeof value !== 'string')
                        throw new TypeError('Expected a literal enum value.');
                    const normalized = value.trim().toLowerCase();
                    return choices.includes(normalized) ? normalized : value;
                },
                encode(value) {
                    if (typeof value !== 'string' || !choices.includes(value))
                        throw new TypeError('Unsupported severity.');
                    return value;
                },
                validateCandidate(value) {
                    return typeof value === 'string' && choices.includes(value.trim().toLowerCase()) ? []
                        : [{ path: '/inputs/SEVERITY', message: 'Unsupported diagnostic severity.' }];
                }
            }],
        validationContext: () => ({ consumerId: extensionConfig.id, nowMs: Date.now(), settings: null })
    }];
//# sourceMappingURL=fixed-input-editors.js.map