export { signal, computed, effect, batch, linkedSignal, resource } from "@alyra/reactivity";
export { h, mount, renderNode, type AlyraChild, type AlyraNode } from "@alyra/renderer";
export * from "@alyra/router";
export * from "@alyra/forms";
export * from "@alyra/http";
export * from "@alyra/state";
export * from "@alyra/auth";
export * from "@alyra/common";
export * from "@alyra/i18n";
export * from "@alyra/enum";
export * from "@alyra/guards";
export * from "@alyra/animations";
export * from "@alyra/platform-browser";
export * from "@alyra/platform-server";
export * from "@alyra/testing";
export * from "@alyra/zoneless";
export * from "@alyra/compiler";
import { mount } from "@alyra/renderer";
import { signal } from "@alyra/reactivity";

export type AlyraComponent = () => import("@alyra/renderer").AlyraNode;

export interface StandaloneComponentOptions {
  selector: string;
  standalone?: boolean;
  providers?: Provider[];
  imports?: unknown[];
}

export interface StandaloneComponent {
  readonly selector: string;
  readonly standalone: boolean;
  readonly render: AlyraComponent;
}

export function component(options: StandaloneComponentOptions, render: AlyraComponent): StandaloneComponent {
  return { selector: options.selector, standalone: options.standalone !== false, render };
}

export interface ComponentOptions {
  selector: string;
  providers?: Provider[];
}

export interface Provider {
  provide: object;
  useValue?: unknown;
  useFactory?: () => unknown;
}

export class Injector {
  private readonly values = new Map<object, unknown>();

  constructor(private readonly parent?: Injector) {}

  register(provider: Provider): void {
    const value = provider.useValue ?? provider.useFactory?.();
    this.values.set(provider.provide, value);
  }

  get<T>(token: object): T {
    if (this.values.has(token)) return this.values.get(token) as T;
    if (this.parent) return this.parent.get<T>(token);
    throw new Error("No provider found for the requested injection token.");
  }
}

export const rootInjector = new Injector();

export function inject<T>(token: object): T {
  return rootInjector.get<T>(token);
}

export function Injectable(options: { providedIn?: "root" | "platform" | "any" } = {}) {
  return <T extends object>(target: T): T => target;
}

export function Component(options: StandaloneComponentOptions) {
  return <T extends object>(target: T): T => target;
}

export function input<T>(initialValue: T) {
  return signal(initialValue);
}

export class OutputEmitter<T> {
  private listeners = new Set<(value: T) => void>();
  emit(value: T) {
    this.listeners.forEach((listener) => listener(value));
  }
  subscribe(listener: (value: T) => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export function output<T>() {
  return new OutputEmitter<T>();
}

export function model<T>(initialValue: T) {
  const state = signal(initialValue);
  const emitter = new OutputEmitter<T>();
  state.subscribe(() => emitter.emit(state.get()));
  return { value: state, emit: emitter.emit.bind(emitter), emitter };
}

export function viewChild<T>(selector: string) {
  return {
    get: () => document.querySelector<T & Element>(selector),
    selector
  };
}

export function forwardRef<T>(factory: () => T): () => T {
  return factory;
}

export function bootstrap(component: AlyraComponent | StandaloneComponent, target: Element | string = "#app"): () => void {
  if (typeof component === "function") return mount(component(), target);
  const standalone = component as unknown as StandaloneComponent;
  return mount(standalone.render(), target);
}
