import { parse } from 'svelte/compiler';
import type { Plugin } from 'vite';

export function SvelteHarness(): Plugin {
    return {
        name: 'vite-svelte-harness',
        enforce: 'pre',
        async transform(code, id): Promise<null> {
            if (!id.endsWith('.svelte')) return null;

            const ast = parse(code, {
                loose: true,
            });
            console.log(ast);

            // generate harness

            return null; // don't modify original source
        },
    };
}
