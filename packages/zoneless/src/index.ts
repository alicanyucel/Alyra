import { batch } from "@alyra/reactivity";

export type ChangeListener = () => void;

export class ChangeDetector {
  private listeners = new Set<ChangeListener>();
  private scheduled = false;

  markForCheck(listener?: ChangeListener) {
    if (listener) this.listeners.add(listener);
  }

  detach(listener: ChangeListener) {
    this.listeners.delete(listener);
  }

  detectChanges<T>(work: () => T): T {
    return batch(work);
  }

  scheduleMicrotask() {
    if (this.scheduled) return;
    this.scheduled = true;
    queueMicrotask(() => {
      this.scheduled = false;
      this.listeners.forEach((listener) => listener());
    });
  }

  checkNoChanges() {
    this.scheduleMicrotask();
  }
}

export const zoneless = new ChangeDetector();

export function provideZonelessChangeDetection() {
  return { provide: "ChangeDetectionStrategy", useValue: "Zoneless" };
}
