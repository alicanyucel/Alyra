export function animate(element: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions = {}) {
  if (!("animate" in element)) throw new Error("Web Animations API is unavailable.");
  return element.animate(keyframes, options);
}

export function fadeIn(element: Element, duration = 240) {
  return animate(element, [{ opacity: 0 }, { opacity: 1 }], { duration, easing: "ease-out" });
}

export function fadeOut(element: Element, duration = 240) {
  return animate(element, [{ opacity: 1 }, { opacity: 0 }], { duration, easing: "ease-in", fill: "forwards" });
}
