/**
 * Saves the given text to the user's clipboard.
 *
 * @param text The text to be saved to the user's clipboard.
 * @returns Whether it was copied.
 */
export async function saveToClipboard(text: string): Promise<boolean> {
    // only there on secure pages, so not over plain http on a network address
    if (navigator.clipboard) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // refused: try the old way
        }
    }
    return copyBySelecting(text);
}

// the older way: select the text in a hidden field and ask the browser to copy it
function copyBySelecting(text: string): boolean {
    const focused = document.activeElement as HTMLElement | null;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true; // keeps the phone keyboard down
    field.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px'; // 16px stops iOS zooming
    document.body.appendChild(field);
    field.focus({ preventScroll: true });
    field.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    field.remove();
    focused?.focus({ preventScroll: true });
    return copied;
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
