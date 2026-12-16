// Shared access to the Lenis instance so any component can scroll to a section.
let lenis = null;
export const setLenis = (instance) => { lenis = instance; };
export const getLenis = () => lenis;

export function scrollToId(id, { immediate = false } = {}) {
  const el = id === 'home' ? document.body : document.getElementById(id);
  if (!el) return false;
  if (lenis) lenis.scrollTo(id === 'home' ? 0 : el, { offset: id === 'home' ? 0 : -20, immediate, duration: 1.3 });
  else window.scrollTo({ top: id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - 20, behavior: immediate ? 'auto' : 'smooth' });
  return true;
}
