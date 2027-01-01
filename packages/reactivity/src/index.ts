type Cleanup = () => void;
type Subscriber = () => void;

let activeEffect: Subscriber | undefined;
let batching = false;
const pendingEffects = new Set<Subscriber>();

export interface Signal<T> {
  get(): T;
  set(value: T): void;
  update(updater: (value: T) => T): void;
  subscribe(subscriber: Subscriber): Cleanup;
}

export function signal<T>(initialValue: T): Signal<T> {
  let value = initialValue;
  const subscribers = new Set<Subscriber>();

  return {
    get() {
      if (activeEffect) subscribers.add(activeEffect);
      return value;
    },
    set(nextValue: T) {
      if (Object.is(value, nextValue)) return;
      value = nextValue;
      subscribers.forEach((subscriber) => {
        if (batching) pendingEffects.add(subscriber);
        else subscriber();
      });
    },
    update(updater: (value: T) => T) {
      this.set(updater(value));
    },
    subscribe(subscriber: Subscriber) {
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    }
  };
}

export function computed<T>(factory: () => T): Signal<T> {
  let dirty = true;
  let value: T;
  const subscribers = new Set<Subscriber>();

  function recompute() {
    const previousEffect = activeEffect;
    activeEffect = recompute;
    try {
      const nextValue = factory();
      if (!Object.is(value, nextValue)) {
        value = nextValue;
        dirty = false;
        subscribers.forEach((subscriber) => subscriber());
      }
      dirty = false;
    } finally {
      activeEffect = previousEffect;
    }
  }

  return {
    get() {
      if (dirty) recompute();
      if (activeEffect) subscribers.add(activeEffect);
      return value!;
    },
    set(_value: T) {
      throw new Error("A computed signal is read-only.");
    },
    update(_updater: (value: T) => T) {
      throw new Error("A computed signal is read-only.");
    },
    subscribe(subscriber: Subscriber) {
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    }
  };
}

export function effect(run: () => void | Cleanup): Cleanup {
  let cleanup: Cleanup | undefined;
  let stopped = false;
  const subscriber = () => {
    if (stopped) return;
    cleanup?.();
    activeEffect = subscriber;
    try {
      cleanup = run() || undefined;
    } finally {
      activeEffect = undefined;
    }
  };

  subscriber();
  return () => {
    stopped = true;
    cleanup?.();
  };
}

export function batch<T>(run: () => T): T {
  batching = true;
  try {
    return run();
  } finally {
    batching = false;
    pendingEffects.forEach((subscriber) => subscriber());
    pendingEffects.clear();
  }
}

export function linkedSignal<T>(source: Signal<T>, computation: (value: T) => T): Signal<T> {
  const state = signal(computation(source.get()));
  source.subscribe(() => state.set(computation(source.get())));
  return state;
}

export interface ResourceOptions<T> {
  loader: () => Promise<T>;
  defaultValue?: T;
}

export interface Resource<T> {
  value: Signal<T | undefined>;
  loading: Signal<boolean>;
  error: Signal<unknown>;
  reload(): Promise<void>;
}

export function resource<T>(options: ResourceOptions<T>): Resource<T> {
  const value = signal<T | undefined>(options.defaultValue);
  const loading = signal(false);
  const error = signal<unknown>(null);
  const reload = async () => {
    loading.set(true);
    error.set(null);
    try {
      value.set(await options.loader());
    } catch (caught) {
      error.set(caught);
    } finally {
      loading.set(false);
    }
  };
  void reload();
  return { value, loading, error, reload };
}
