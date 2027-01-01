import { signal, type Signal } from "@alyra/reactivity";

export interface AuthClaims {
  sub?: string;
  exp?: number;
  roles?: string[];
  permissions?: string[];
  [key: string]: unknown;
}

export class AuthService {
  readonly token = signal<string | null>(null);
  readonly claims = signal<AuthClaims | null>(null);
  readonly authenticated: Signal<boolean>;

  constructor(private readonly storageKey = "alyra.auth.token") {
    if (typeof localStorage !== "undefined") this.token.set(localStorage.getItem(storageKey));
    this.claims.set(this.decode(this.token.get()));
    this.authenticated = {
      get: () => Boolean(this.token.get()),
      set: () => { throw new Error("Authenticated state is read-only."); },
      update: () => { throw new Error("Authenticated state is read-only."); },
      subscribe: (subscriber) => this.token.subscribe(subscriber)
    };
  }

  login(token: string) {
    this.token.set(token);
    this.claims.set(this.decode(token));
    localStorage.setItem(this.storageKey, token);
  }

  logout() {
    this.token.set(null);
    this.claims.set(null);
    localStorage.removeItem(this.storageKey);
  }

  hasRole(role: string) { return this.claims.get()?.roles?.includes(role) ?? false; }
  hasPermission(permission: string) { return this.claims.get()?.permissions?.includes(permission) ?? false; }
  isExpired() {
    const exp = this.claims.get()?.exp;
    return typeof exp === "number" && exp * 1000 <= Date.now();
  }

  private decode(token: string | null): AuthClaims | null {
    if (!token) return null;
    try {
      const payload = token.split(".")[1];
      if (!payload) return null;
      return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as AuthClaims;
    } catch {
      return null;
    }
  }
}
