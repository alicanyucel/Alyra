export function registerServiceWorker(path = "/sw.js") {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return Promise.resolve(null);
  }
  return navigator.serviceWorker.register(path);
}

export function enableNotifications() {
  if (typeof Notification === "undefined") return Promise.resolve("unsupported");
  return Notification.requestPermission();
}

export function copyText(text: string) {
  if (!navigator.clipboard) throw new Error("Clipboard API is unavailable.");
  return navigator.clipboard.writeText(text);
}

export interface HydrationOptions {
  target: Element | string;
  render: () => Node;
  hydrateId?: string;
}

export function hydrate(options: HydrationOptions): () => void {
  const target = typeof options.target === "string"
    ? document.querySelector(options.target)
    : options.target;
  if (!target) throw new Error(`Hydration target "${options.target}" was not found.`);
  target.setAttribute("data-alyra-hydrated", options.hydrateId ?? "root");
  const existing = target.firstChild;
  if (existing) {
    const rendered = options.render();
    target.replaceChildren(rendered);
  } else {
    target.append(options.render());
  }
  return () => target.removeAttribute("data-alyra-hydrated");
}
