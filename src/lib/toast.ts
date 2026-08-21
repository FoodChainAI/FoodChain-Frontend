// Lightweight toast using browser notifications / console fallback
export const toast = {
  success: (msg: string) => {
    if (typeof window !== 'undefined') {
      console.info('[Toast ✓]', msg);
      // In production integrate react-hot-toast or similar
      // For now we fire a custom DOM event that can be caught by a ToastContainer
      window.dispatchEvent(new CustomEvent('fc:toast', { detail: { type: 'success', msg } }));
    }
  },
  error: (msg: string) => {
    if (typeof window !== 'undefined') {
      console.error('[Toast ✗]', msg);
      window.dispatchEvent(new CustomEvent('fc:toast', { detail: { type: 'error', msg } }));
    }
  },
};
