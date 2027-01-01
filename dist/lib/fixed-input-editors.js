import { createFixedInputOwnerEditors } from '@kubohiroya/turbowarp-extension-data-editor';
import schemas from '../schemas/block-editor-fixed-inputs.schema.json';
import { extensionConfig } from './config.js';
export const fixedInputEditorDefinitions = createFixedInputOwnerEditors({
    extensionId: extensionConfig.id, repository: 'turbowarp-diagnostic-overlay', schemas,
    projectChoice: (_opcode, _argument, value) => value.trim().toLowerCase()
}).options();
//# sourceMappingURL=fixed-input-editors.js.map