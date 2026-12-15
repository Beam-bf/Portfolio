// Keep native anchor navigation and respect reduced motion preferences.
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.documentElement.style.scrollBehavior = "smooth";
}
