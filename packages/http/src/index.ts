export interface HttpOptions extends Omit<RequestInit, "cache"> {
  query?: Record<string, string | number | boolean | undefined>;
  retries?: number;
  timeoutMs?: number;
  cache?: "none" | "memory";
}

export type HttpInterceptor = (request: Request, next: (request: Request) => Promise<Response>) => Promise<Response>;

export function authInterceptor(getToken: () => string | null): HttpInterceptor {
  return (request, next) => {
    const token = getToken();
    if (!token) return next(request);
    const authenticatedRequest = new Request(request);
    authenticatedRequest.headers.set("Authorization", `Bearer ${token}`);
    return next(authenticatedRequest);
  };
}

export function retryInterceptor(maxRetries: number): HttpInterceptor {
  return async (request, next) => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try { return await next(request.clone()); } catch (error) { lastError = error; }
    }
    throw lastError;
  };
}

const memoryCache = new Map<string, Promise<Response>>();

export class HttpClient {
  constructor(private readonly interceptors: HttpInterceptor[] = []) {}

  get<T>(url: string, options: HttpOptions = {}) { return this.request<T>("GET", url, options); }
  post<T>(url: string, body?: unknown, options: HttpOptions = {}) { return this.request<T>("POST", url, { ...options, body: body == null ? undefined : JSON.stringify(body) }); }
  put<T>(url: string, body?: unknown, options: HttpOptions = {}) { return this.request<T>("PUT", url, { ...options, body: body == null ? undefined : JSON.stringify(body) }); }
  patch<T>(url: string, body?: unknown, options: HttpOptions = {}) { return this.request<T>("PATCH", url, { ...options, body: body == null ? undefined : JSON.stringify(body) }); }
  delete<T>(url: string, options: HttpOptions = {}) { return this.request<T>("DELETE", url, options); }

  async request<T>(method: string, url: string, options: HttpOptions = {}): Promise<T> {
    const target = new URL(url, typeof location === "undefined" ? "http://localhost" : location.href);
    Object.entries(options.query ?? {}).forEach(([key, value]) => {
      if (value !== undefined) target.searchParams.set(key, String(value));
    });
    const headers = new Headers(options.headers);
    if (options.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
    const { cache: _cache, query: _query, retries: _retries, timeoutMs: _timeout, ...requestInit } = options;
    const request = new Request(target, { ...requestInit, method, headers });
    const cacheKey = `${method}:${target.toString()}`;

    if (options.cache === "memory" && method === "GET" && memoryCache.has(cacheKey)) {
      return this.parse<T>(await memoryCache.get(cacheKey)!);
    }

    let attempts = Math.max(0, options.retries ?? 0) + 1;
    const execute = async (current: Request): Promise<Response> => {
      for (let index = 0; index < attempts; index++) {
        try {
          let responsePromise: Promise<Response>;
          if (this.interceptors.length) {
            let position = 0;
            const dispatch = (nextRequest: Request): Promise<Response> => {
              const interceptor = this.interceptors[position++];
              return interceptor ? interceptor(nextRequest, dispatch) : fetch(nextRequest);
            };
            responsePromise = dispatch(current);
          } else {
            responsePromise = fetch(current);
          }
          const response = await this.withTimeout(responsePromise, options.timeoutMs);
          if (response.ok) return response;
          if (index === attempts - 1) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        } catch (error) {
          if (index === attempts - 1) throw error;
        }
      }
      throw new Error("HTTP request failed.");
    };

    const responsePromise = execute(request);
    if (options.cache === "memory" && method === "GET") memoryCache.set(cacheKey, responsePromise);
    return this.parse<T>(await responsePromise);
  }

  private withTimeout(promise: Promise<Response>, timeoutMs?: number) {
    if (!timeoutMs) return promise;
    return Promise.race([
      promise,
      new Promise<Response>((_, reject) => setTimeout(() => reject(new Error("HTTP request timed out.")), timeoutMs))
    ]);
  }

  private async parse<T>(response: Response): Promise<T> {
    if (response.status === 204) return undefined as T;
    const text = await response.text();
    return text ? JSON.parse(text) as T : undefined as T;
  }
}
