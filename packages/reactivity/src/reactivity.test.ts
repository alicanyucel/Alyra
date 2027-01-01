import { describe, expect, it } from "vitest";
import { batch, computed, effect, signal } from "./index";

describe("reactivity", () => {
  it("updates subscribers when a signal changes", () => {
    const count = signal(0);
    const values: number[] = [];
    const stop = effect(() => { values.push(count.get()); });

    count.set(1);
    count.set(2);

    expect(values).toEqual([0, 1, 2]);
    stop();
  });

  it("memoizes computed values", () => {
    const base = signal(2);
    const doubled = computed(() => base.get() * 2);

    expect(doubled.get()).toBe(4);
    base.set(3);
    expect(doubled.get()).toBe(6);
  });

  it("batches multiple updates", () => {
    const first = signal(1);
    const second = signal(2);
    let runs = 0;

    effect(() => {
      runs++;
      first.get();
      second.get();
    });

    batch(() => {
      first.set(3);
      second.set(4);
    });

    expect(runs).toBe(2);
  });
});
