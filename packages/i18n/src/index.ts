import { signal } from "@alyra/reactivity";

export type Translation = Record<string, string>;

export class I18n {
  readonly locale = signal("tr-TR");
  private messages = new Map<string, Translation>();

  addLocale(locale: string, messages: Translation) {
    this.messages.set(locale, messages);
  }

  setLocale(locale: string) {
    if (!this.messages.has(locale)) throw new Error(`Locale "${locale}" is not registered.`);
    this.locale.set(locale);
  }

  translate(key: string, params: Record<string, string | number> = {}) {
    let text = this.messages.get(this.locale.get())?.[key] ?? key;
    Object.entries(params).forEach(([name, value]) => {
      text = text.replaceAll(`{{${name}}}`, String(value));
    });
    return text;
  }
}

export const t = (i18n: I18n, key: string, params?: Record<string, string | number>) =>
  i18n.translate(key, params);
