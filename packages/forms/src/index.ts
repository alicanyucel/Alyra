import { signal, type Signal } from "@alyra/reactivity";

export type Validator<T> = (value: T) => string | null;

export class FormControl<T = unknown> {
  readonly value: Signal<T>;
  readonly errors = signal<Record<string, string>>({});
  readonly touched = signal(false);
  readonly disabled = signal(false);

  constructor(initialValue: T, private readonly validators: Validator<T>[] = []) {
    this.value = signal(initialValue);
    this.validate();
  }

  setValue(value: T) {
    this.value.set(value);
    this.validate();
  }

  markAsTouched() { this.touched.set(true); }
  markAsDisabled() { this.disabled.set(true); }
  markAsEnabled() { this.disabled.set(false); }
  get valid() { return Object.keys(this.errors.get()).length === 0; }

  validate() {
    const errors: Record<string, string> = {};
    this.validators.forEach((validator) => {
      const error = validator(this.value.get());
      if (error) errors[error] = error;
    });
    this.errors.set(errors);
  }
}

export class FormGroup {
  constructor(public readonly controls: Record<string, FormControl<unknown>>) {}
  get value() {
    return Object.fromEntries(Object.entries(this.controls).map(([name, control]) => [name, control.value.get()]));
  }
  get valid() { return Object.values(this.controls).every((control) => control.valid); }
  markAllAsTouched() { Object.values(this.controls).forEach((control) => control.markAsTouched()); }
}

export const Validators = {
  required: (message = "Bu alan zorunludur"): Validator<unknown> =>
    (value) => value === null || value === undefined || value === "" ? message : null,
  minLength: (length: number, message = `En az ${length} karakter olmalı`): Validator<string> =>
    (value) => typeof value === "string" && value.length < length ? message : null,
  maxLength: (length: number, message = `En fazla ${length} karakter olmalı`): Validator<string> =>
    (value) => typeof value === "string" && value.length > length ? message : null,
  email: (message = "Geçerli bir e-posta adresi girin"): Validator<string> =>
    (value) => typeof value === "string" && value !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? message : null,
  pattern: (pattern: RegExp, message = "Değer biçimi geçersiz"): Validator<string> =>
    (value) => typeof value === "string" && value !== "" && !pattern.test(value) ? message : null
};
