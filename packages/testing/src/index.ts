import { mount, type AlyraChild } from "@alyra/renderer";

export interface TestHarness {
  query(selector: string): Element | null;
  get text(): string;
  setHtml(html: string): void;
  destroy(): void;
}

export function createTestHarness(target: Element, node: AlyraChild): TestHarness {
  const destroy = mount(node, target);
  return {
    query: (selector) => target.querySelector(selector),
    get text() { return target.textContent ?? ""; },
    setHtml: (html) => { target.innerHTML = html; },
    destroy
  };
}

export function click(element: Element) {
  element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

export function input(element: HTMLInputElement, value: string) {
  element.value = value;
  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
}
