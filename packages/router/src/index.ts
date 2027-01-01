import { signal, type Signal } from "@alyra/reactivity";

export interface Route {
  path: string;
  component?: () => unknown;
  children?: Route[];
  redirectTo?: string;
  canActivate?: Array<(() => boolean | Promise<boolean>) | CanActivate>;
  canDeactivate?: Array<(() => boolean | Promise<boolean>) | CanDeactivate>;
  data?: Record<string, unknown>;
  loadComponent?: () => Promise<() => unknown>;
  resolve?: Record<string, () => unknown | Promise<unknown>>;
  title?: string;
  outlet?: string;
}

export interface RouteMatch {
  route: Route;
  params: Record<string, string>;
  query: URLSearchParams;
}

export type NavigationGuard = () => boolean | Promise<boolean>;

export interface CanActivate { canActivate(): boolean | Promise<boolean>; }
export interface CanDeactivate { canDeactivate(): boolean | Promise<boolean>; }

export class Router {
  readonly url: Signal<string>;
  readonly match = signal<RouteMatch | null>(null);
  private routes: Route[] = [];
  private currentRoute: Route | null = null;

  constructor(initialUrl = "/") {
    this.url = signal(initialUrl);
  }

  configure(routes: Route[]) {
    this.routes = routes;
    void this.navigate(this.url.get(), { replace: true });
  }

  async navigate(url: string, options: { replace?: boolean } = {}): Promise<boolean> {
    for (const guard of this.currentRoute?.canDeactivate ?? []) {
      const allowed = typeof guard === "function" ? await guard() : await guard.canDeactivate();
      if (!allowed) return false;
    }
    const [path, queryText] = url.split("?");
    const match = this.matchRoute(path ?? "/", this.routes);
    if (!match) throw new Error(`No route matched "${path}".`);
    for (const guard of match.route.canActivate ?? []) {
      const allowed = typeof guard === "function" ? await guard() : await guard.canActivate();
      if (!allowed) return false;
    }
    if (match.route.redirectTo) return this.navigate(match.route.redirectTo, options);
    if (match.route.loadComponent) {
      match.route.component = await match.route.loadComponent();
    }
    const resolved: Record<string, unknown> = {};
    for (const [name, resolver] of Object.entries(match.route.resolve ?? {})) {
      resolved[name] = await resolver();
    }
    this.currentRoute = match.route;
    this.match.set({ ...match, query: new URLSearchParams(queryText), route: { ...match.route, data: { ...match.route.data, resolved } } });
    this.url.set(url);
    if (typeof history !== "undefined") {
      history[options.replace ? "replaceState" : "pushState"]({}, "", url);
    }
    return true;
  }

  back() {
    if (typeof history !== "undefined") history.back();
  }

  private matchRoute(path: string, routes: Route[]): Omit<RouteMatch, "query"> | null {
    for (const route of routes) {
      if (route.path === "**") return { route, params: {} };
      const pattern = route.path === "/" ? "^/$" : `^${route.path.replace(/:[^/]+/g, "([^/]+)").replace(/\//g, "\\/")}/*$`;
      const result = new RegExp(pattern).exec(path);
      if (!result) {
        if (route.children) {
          const child = this.matchRoute(path, route.children);
          if (child) return child;
        }
        continue;
      }
      const params: Record<string, string> = {};
      route.path.match(/:[^/]+/g)?.forEach((name, index) => {
        params[name.slice(1)] = decodeURIComponent(result[index + 1] ?? "");
      });
      return { route, params };
    }
    return null;
  }
}
