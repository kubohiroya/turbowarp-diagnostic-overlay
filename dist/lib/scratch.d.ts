import type { ScratchTranslate } from '@kubohiroya/turbowarp-runtime-adapter/extension';
export type { ScratchTranslate };
export interface TurboWarpRuntime {
    renderer: {
        canvas: HTMLCanvasElement;
    };
    stageWidth?: number;
    stageHeight?: number;
    on?(eventName: string, listener: () => void): void;
    off?(eventName: string, listener: () => void): void;
}
export interface ScratchApi {
    extensions: {
        unsandboxed: boolean;
        register(extension: unknown): void;
    };
    BlockType: Record<'COMMAND' | 'REPORTER' | 'BOOLEAN', string>;
    ArgumentType: Record<'STRING', string>;
    Cast: {
        toString(value: unknown): string;
    };
    translate: ScratchTranslate;
    vm: {
        runtime: TurboWarpRuntime;
    };
}
//# sourceMappingURL=scratch.d.ts.map