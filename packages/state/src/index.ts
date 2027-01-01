import { signal, type Signal } from "@alyra/reactivity";

export interface StoreState {
  [key: string]: unknown;
}

export type StoreAction = (state: StoreState) => StoreState | void;

export class Store<T extends StoreState> {
  readonly state: Signal<T>;
  readonly actions = new Map<string, StoreAction>();

  constructor(initialState: T) {
    this.state = signal(initialState);
  }

  register(name: string, action: StoreAction) {
    this.actions.set(name, action);
  }

  dispatch(name: string) {
    const action = this.actions.get(name);
    if (!action) throw new Error(`Unknown store action "${name}".`);
    const result = action(this.state.get());
    if (result) this.state.set({ ...this.state.get(), ...result } as T);
  }

  select<K extends keyof T>(key: K): Signal<T[K]> {
    return {
      get: () => this.state.get()[key],
      set: (value: T[K]) => this.state.set({ ...this.state.get(), [key]: value }),
      update: (updater: (value: T[K]) => T[K]) =>
        this.state.set({ ...this.state.get(), [key]: updater(this.state.get()[key]) }),
      subscribe: (subscriber) => this.state.subscribe(() => subscriber())
    };
  }
}
