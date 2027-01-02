import { createFixedInputOwnerEditors } from '@kubohiroya/turbowarp-extension-data-editor';
import schemas from '../schemas/block-editor-fixed-inputs.schema.json';
import { extensionConfig } from './config.js';
export const createFixedInputEditorDefinitions = (japanese) => createFixedInputOwnerEditors({
    extensionId: extensionConfig.id, repository: 'turbowarp-diagnostic-overlay', schemas,
    projectChoice: (_opcode, _argument, value) => value.trim().toLowerCase(),
    // SEVERITY is the only input of this form.
    describe: () => ({ label: japanese ? '重大度' : 'Severity' })
}).options();
//# sourceMappingURL=fixed-input-editors.js.map