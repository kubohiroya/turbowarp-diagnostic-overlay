import type { SchemaBundle, SchemaDocument, SourceBinding } from '@kubohiroya/turbowarp-extension-data-editor/schema';
export declare function canonicalBundle(ownerId: string, contractId: string, document: SchemaDocument, ownerSource: {
    path: string;
    symbol: string;
}): SchemaBundle;
export declare function sourceBinding(argument: string, bundle: SchemaBundle, read: (source: string) => unknown, check?: (source: string) => unknown, format?: 'json' | 'yaml', uiSchema?: SourceBinding['variants'][number]['uiSchema']): SourceBinding;
//# sourceMappingURL=source-editor.d.ts.map