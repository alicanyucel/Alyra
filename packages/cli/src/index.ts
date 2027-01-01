import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export function toKebabCase(value: string) {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase().replace(/^-+|-+$/g, "");
}

export async function generateComponent(name: string, directory = "src") {
  const kebab = toKebabCase(name);
  const folder = join(directory, kebab);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, `${kebab}.ts`), `import { component, h } from "@alyra/core";

export const ${name} = component({ selector: "alyra-${kebab}", standalone: true }, () => {
  return h("section", {}, "${name}");
});
`);
  await writeFile(join(folder, `${kebab}.test.ts`), `import { describe, expect, it } from "vitest";

describe("${name}", () => {
  it("works", () => {
    expect(true).toBe(true);
  });
});
`);
  return folder;
}

export async function generateService(name: string, directory = "src") {
  const kebab = toKebabCase(name);
  const folder = join(directory, "services");
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, `${kebab}.service.ts`), `import { HttpClient, Injectable } from "@alyra/core";

@Injectable({ providedIn: "root" })
export class ${name}Service {
  private readonly http = new HttpClient();

  list() {
    return this.http.get<unknown[]>("/api/${kebab}");
  }
}
`);
  return join(folder, `${kebab}.service.ts`);
}

export async function generateGuard(name: string, directory = "src") {
  const kebab = toKebabCase(name);
  const folder = join(directory, "guards");
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, `${kebab}.guard.ts`), `import { AuthService, CanActivate } from "@alyra/core";

export class ${name}Guard implements CanActivate {
  constructor(private readonly auth = new AuthService()) {}

  canActivate() {
    return this.auth.authenticated.get() && !this.auth.isExpired();
  }
}
`);
  return join(folder, `${kebab}.guard.ts`);
}

export async function generateInterceptor(name: string, directory = "src") {
  const kebab = toKebabCase(name);
  const folder = join(directory, "interceptors");
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, `${kebab}.interceptor.ts`), `import { HttpInterceptor } from "@alyra/core";

export const ${name}Interceptor: HttpInterceptor = (request, next) => {
  const updatedRequest = new Request(request);
  updatedRequest.headers.set("X-Alyra-Client", "1");
  return next(updatedRequest);
};
`);
  return join(folder, `${kebab}.interceptor.ts`);
}
