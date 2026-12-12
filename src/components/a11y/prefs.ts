export type A11yPrefs = {
  text: 'md' | 'lg' | 'xl';
  contrast: 'normal' | 'high';
  motion: 'auto' | 'reduce';
  focus: 'normal' | 'strong';
  readable: 'off' | 'on';
};

export const defaultPrefs: A11yPrefs = { text: 'md', contrast: 'normal', motion: 'auto', focus: 'normal', readable: 'off' };
export const PREFS_KEY = 'kd-a11y';

/** Maps prefs to <html data-*> attributes. Keep in sync with prefsScript below. */
export function applyPrefs(p: A11yPrefs) {
  const el = document.documentElement;
  el.dataset.text = p.text;
  el.dataset.contrast = p.contrast;
  el.dataset.motion = p.motion;
  el.dataset.focus = p.focus;
  el.dataset.readable = p.readable;
}

/** Runs in <head> before first paint so saved settings never flash. */
export const prefsScript = `(function(){try{var p=JSON.parse(localStorage.getItem('${PREFS_KEY}')||'{}');var d=document.documentElement;d.dataset.text=p.text||'md';d.dataset.contrast=p.contrast||'normal';d.dataset.motion=p.motion||'auto';d.dataset.focus=p.focus||'normal';d.dataset.readable=p.readable||'off';}catch(e){}})();`;
