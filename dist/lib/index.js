import { requireUnsandboxed } from '@kubohiroya/turbowarp-runtime-adapter/extension';
import { createDiagnosticOverlayComposition } from './composition.js';
import { extensionConfig } from './config.js';
requireUnsandboxed(Scratch, extensionConfig);
const { extension } = createDiagnosticOverlayComposition(Scratch);
Scratch.extensions.register(extension);
//# sourceMappingURL=index.js.map