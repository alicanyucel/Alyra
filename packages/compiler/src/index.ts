import { h, type AlyraNode } from "@alyra/renderer";

export interface CompileOptions {
  interpolate?: (expression: string) => unknown;
  evaluate?: (expression: string, event?: Event) => unknown;
}

export function compile(template: string, options: CompileOptions = {}): AlyraNode {
  const container = typeof document === "undefined" ? null : document.createElement("template");
  if (container) container.innerHTML = template;
  const root = container?.content.firstElementChild;
  if (!root) throw new Error("Alyra template must have exactly one root element.");

  function compileElement(element: Element): AlyraNode {
    const ifExpression = element.getAttribute("*if");
    if (ifExpression && !Boolean(options.interpolate?.(ifExpression))) {
      return h("template");
    }
    const forExpression = element.getAttribute("*for");
    if (forExpression) {
      const match = /^(.+?)\s+of\s+(.+)$/.exec(forExpression);
      if (match) {
        const values = options.interpolate?.(match[2]!) as unknown[];
        if (Array.isArray(values)) {
          return h("template", {}, ...values.map((value) => h(element.tagName.toLowerCase(), {}, String(value))));
        }
      }
    }
    const props: Record<string, unknown> = {};
    for (const attribute of element.attributes) {
      const name = attribute.name;
      if ((name.startsWith("(") && name.endsWith(")")) || name.startsWith("on")) {
        const eventName = name.startsWith("on") ? name.slice(2).toLowerCase() : name.slice(1, -1);
        props["on" + eventName] = (event: Event) =>
          options.evaluate?.(attribute.value, event);
      } else if (name.startsWith("[") && name.endsWith("]")) {
        props[name.slice(1, -1)] = options.interpolate?.(attribute.value);
      } else if (name === "*if") {
        continue;
      } else if (name === "*for") {
        continue;
      } else {
        props[name] = attribute.value;
      }
    }
    const children = Array.from(element.childNodes).map((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        const match = /^\{\{\s*(.+?)\s*\}\}$/.exec(text.trim());
        return match ? (options.interpolate?.(match[1]!) as AlyraNode | string | number) ?? text : text;
      }
      return child instanceof Element ? compileElement(child) : "";
    });
    return h(element.tagName.toLowerCase(), props, ...children);
  }

  return compileElement(root);
}
