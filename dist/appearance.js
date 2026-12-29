// Resolve appearance before painting.
try {
 const mode=localStorage.getItem('daniel.appearance')||'system'
 document.documentElement.classList.toggle('dark',mode==='dark'||(mode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))
} catch {}
