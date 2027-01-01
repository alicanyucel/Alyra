import { effect, type Signal } from "@alyra/reactivity";

export type AlyraChild = AlyraNode | string | number | Signal<unknown>;

export interface AlyraNode {
  type: string;
  props: Record<string, unknown>;
  children: AlyraChild[];
}

export function h(type: string, props: Record<string, unknown> = {}, ...children: AlyraChild[]): AlyraNode {
  return { type, props, children };
}

function isSignal(value: unknown): value is Signal<unknown> {
  return typeof value === "object"
    && value !== null
    && "get" in value
    && "subscribe" in value;
}

export function renderNode(node: AlyraChild): Node {
  if (isSignal(node)) {
    const text = document.createTextNode(String(node.get()));
    effect(() => {
      text.data = String(node.get());
    });
    return text;
  }

  if (typeof node === "string" || typeof node === "number") {
    return document.createTextNode(String(node));
  }

  const element = document.createElement(node.type);

  Object.entries(node.props).forEach(([name, value]) => {
    if (name === "className") {
      element.setAttribute("class", String(value));
    } else if (name.startsWith("on") && typeof value === "function") {
      const eventName = name.slice(2).toLowerCase();
      element.addEventListener(eventName, value as EventListener);
    } else if (isSignal(value)) {
      effect(() => {
        if (name === "disabled" || name === "hidden") {
          (element as HTMLElement & { disabled: boolean; hidden: boolean }).toggleAttribute(name, Boolean(value.get()));
        } else {
          element.setAttribute(name, String(value.get()));
        }
      });
    } else if (value !== false && value != null) {
      element.setAttribute(name, String(value));
    }
  });

  node.children.forEach((child) => element.append(renderNode(child)));
  return element;
}

export function mount(node: AlyraChild, target: Element | string): () => void {
  const root = typeof target === "string" ? document.querySelector(target) : target;
  if (!root) throw new Error(`Alyra mount target "${target}" was not found.`);
  const rendered = renderNode(node);
  root.replaceChildren(rendered);
  return () => root.replaceChildren();
}
