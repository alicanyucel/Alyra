import { bootstrap, component, computed, h, signal } from "@alyra/core";
import "./styles.css";

const Counter = component({ selector: "alyra-counter", standalone: true }, () => {
  const count = signal(0);
  const dark = signal(true);
  const language = signal<"tr" | "en">("tr");

  const text = {
    tr: {
      breadcrumb: "Alyra Framework",
      search: "Ara",
      searchPlaceholder: "Dokümanlarda ara",
      github: "GitHub'da görüntüle",
      overview: "Genel bakış",
      hero: "Modern web uygulamaları için Alyra.",
      lead: "TypeScript tabanlı bağımsız frontend framework.",
      author: "Ali Can Yücel tarafından geliştirilmektedir.",
      start: "Kuruluma başla",
      first: "İlk bileşeni oluştur"
    },
    en: {
      breadcrumb: "Alyra Framework",
      search: "Search",
      searchPlaceholder: "Search documentation",
      github: "View on GitHub",
      overview: "Overview",
      hero: "Alyra for modern web applications.",
      lead: "An independent, TypeScript-based frontend framework.",
      author: "Developed by Ali Can Yücel.",
      start: "Get started",
      first: "Create first component"
    }
  } as const;

  return h("main", {
    className: "docs",
    "data-theme": computed(() => dark.get() ? "dark" : "light"),
    "data-language": language
  },
    h("aside", { className: "sidebar" },
      h("a", { className: "brand", href: "#top" },
        h("span", { className: "brand-mark" }, "A"),
        h("span", { className: "brand-name" }, "Alyra")
      ),
      h("label", { className: "search" },
        h("span", {}, computed(() => text[language.get()].search)),
        h("input", {
          type: "search",
          placeholder: computed(() => text[language.get()].searchPlaceholder),
          "aria-label": computed(() => text[language.get()].searchPlaceholder),
          onInput: (event: Event) => {
            const query = (event.target as HTMLInputElement).value.toLocaleLowerCase("tr");
            document.querySelectorAll<HTMLElement>(".doc-nav a").forEach((link) => {
              link.hidden = !link.textContent?.toLocaleLowerCase("tr").includes(query);
            });
          }
        })
      ),
      h("nav", { className: "doc-nav", "aria-label": "Dokümantasyon" },
        h("p", {}, "Başlarken"),
        h("a", { className: "active", href: "#top" }, "Genel bakış"),
        h("a", { href: "#kurulum" }, "Kurulum"),
        h("a", { href: "#ilk-bilesen" }, "İlk bileşen"),
        h("p", {}, "Framework"),
        h("a", { href: "#signals" }, "Reaktivite"),
        h("a", { href: "#router" }, "Router"),
        h("a", { href: "#forms" }, "Forms"),
        h("a", { href: "#http" }, "HTTP"),
        h("a", { href: "#zoneless" }, "Zoneless"),
        h("p", {}, "Araçlar"),
        h("a", { href: "#compiler" }, "Template compiler"),
        h("a", { href: "#cli" }, "Alyra CLI"),
        h("a", { href: "#testing" }, "Unit ve E2E test")
      ),
      h("a", { className: "github-link", href: "https://github.com/alicanyucel", target: "_blank" },
        computed(() => text[language.get()].github))
    ),
    h("div", { className: "page" },
      h("header", { className: "topbar" },
        h("span", { className: "breadcrumb" }, computed(() => text[language.get()].breadcrumb)),
        h("div", { className: "top-actions" },
          h("button", {
            className: "theme-button",
            type: "button",
            "aria-label": computed(() => dark.get() ? "Light temaya geç" : "Dark temaya geç"),
            onClick: () => dark.update((value) => !value)
          }, computed(() => dark.get() ? "☀️" : "🌙")),
          h("button", {
            className: "language-button",
            type: "button",
            "aria-label": "Dil değiştir",
            onClick: () => language.update((value) => value === "tr" ? "en" : "tr")
          }, computed(() => language.get() === "tr" ? "EN" : "TR"))
        )
      ),
      h("article", { id: "top", className: "content" },
        h("div", { className: "hero" },
          h("div", { className: "hero-copy" },
            h("p", { className: "eyebrow" }, "DOKÜMANTASYON"),
            h("h1", {}, computed(() => text[language.get()].hero)),
            h("p", { className: "lead" }, computed(() => text[language.get()].lead)),
            h("p", { className: "author" },
              computed(() => text[language.get()].author),
              h("a", { href: "https://github.com/alicanyucel", target: "_blank" }, "GitHub")
            )
          ),
          h("div", { className: "hero-actions" },
            h("a", { className: "primary", href: "#kurulum" }, computed(() => text[language.get()].start)),
            h("a", { className: "secondary", href: "#ilk-bilesen" }, computed(() => text[language.get()].first))
          )
        ),
        h("section", { id: "kurulum", className: "doc-section" },
          h("p", { className: "section-index" }, "01 / Kurulum"),
          h("h2", {}, "Projeyi Windows üzerinde çalıştırın"),
          h("p", {}, "PowerShell veya Windows Terminal içinde Alyra klasörüne gidin."),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "npm")),
            h("pre", {}, "cd C:\\Users\\Ali Can\\Desktop\\alyra\\Alyra\nnpm install\nnpm run dev")
          ),
          h("div", { className: "callout" },
            h("strong", {}, "Yerel adres"),
            h("p", {}, "Sunucu başlatıldıktan sonra http://localhost:5173 adresini açın.")
          )
        ),
        h("section", { id: "ilk-bilesen", className: "doc-section" },
          h("p", { className: "section-index" }, "02 / İlk bileşen"),
          h("h2", {}, "Standalone bileşen oluşturun"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "main.ts")),
            h("pre", {}, "import { bootstrap, component, h, signal } from '@alyra/core';\n\nexport const Counter = component({\n  selector: 'alyra-counter',\n  standalone: true\n}, () => {\n  const count = signal(0);\n  return h('button', {\n    onClick: () => count.update(value => value + 1)\n  }, count);\n});\n\nbootstrap(Counter, '#app');")
          )
        ),
        h("section", { id: "signals", className: "doc-section" },
          h("p", { className: "section-index" }, "03 / Reaktivite"),
          h("h2", {}, "Signal, computed ve effect"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "reactivity.ts")),
            h("pre", {}, "const price = signal(100);\nconst quantity = signal(2);\nconst total = computed(() => price.get() * quantity.get());\n\neffect(() => console.log(total.get()));\nprice.set(125);")
          )
        ),
        h("section", { id: "bilesen-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "04 / Bileşen"),
          h("h2", {}, "Standalone bileşen üret ve kullan"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "Terminal")),
            h("pre", {}, "npm run alyra -- generate component UserProfile")
          ),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "src/user-profile/user-profile.ts")),
            h("pre", {}, "import { component, h, signal } from '@alyra/core';\n\nexport const UserProfile = component({\n  selector: 'alyra-user-profile',\n  standalone: true\n}, () => {\n  const name = signal('Ali Can Yücel');\n\n  return h('article', {},\n    h('h2', {}, name),\n    h('button', {\n      onClick: () => name.set('Alyra Developer')\n    }, 'İsmi değiştir')\n  );\n});")
          )
        ),
        h("section", { id: "guard-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "05 / Router Guard"),
          h("h2", {}, "Route erişimini koruyun"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "guards/auth.guard.ts")),
            h("pre", {}, "import { AuthGuard, AuthService, Router } from '@alyra/core';\n\nconst auth = new AuthService();\nconst authGuard = new AuthGuard(auth);\n\nconst router = new Router();\nrouter.configure([\n  {\n    path: '/admin',\n    canActivate: [authGuard],\n    component: () => h('h1', {}, 'Admin')\n  }\n]);")
          ),
          h("div", { className: "callout" },
            h("strong", {}, "UnsavedChangesGuard"),
            h("p", {}, "Kayıt edilmemiş değişiklikte kullanıcıdan onay almak için canDeactivate guard'u kullanılabilir.")
          )
        ),
        h("section", { id: "interceptor-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "06 / HTTP Interceptor"),
          h("h2", {}, "İsteklere Authorization ve hata davranışı ekleyin"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "interceptors/auth.interceptor.ts")),
            h("pre", {}, "import {\n  authInterceptor,\n  HttpClient,\n  retryInterceptor\n} from '@alyra/core';\n\nconst http = new HttpClient([\n  authInterceptor(() => localStorage.getItem('alyra.auth.token')),\n  retryInterceptor(2)\n]);\n\nconst users = await http.get('/api/users', {\n  cache: 'memory',\n  timeoutMs: 5000,\n  retries: 2\n});")
          )
        ),
        h("section", { id: "service-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "07 / Service ve Dependency Injection"),
          h("h2", {}, "Servis oluşturup enjeksiyonla kullanın"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "services/user.service.ts")),
            h("pre", {}, "import { Injectable, HttpClient, inject } from '@alyra/core';\n\n@Injectable({ providedIn: 'root' })\nexport class UserService {\n  private http = new HttpClient();\n\n  list() {\n    return this.http.get('/api/users');\n  }\n}\n\nconst userService = inject(UserService);")
          )
        ),
        h("section", { id: "form-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "08 / Reactive Form"),
          h("h2", {}, "Validator ve form group oluşturun"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "forms/login.ts")),
            h("pre", {}, "import { FormControl, FormGroup, Validators } from '@alyra/core';\n\nconst email = new FormControl('', [\n  Validators.required(),\n  Validators.email()\n]);\n\nconst password = new FormControl('', [\n  Validators.required(),\n  Validators.minLength(8)\n]);\n\nconst loginForm = new FormGroup({ email, password });\n\nif (loginForm.valid) {\n  console.log(loginForm.value);\n}")
          )
        ),
        h("section", { id: "cli-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "09 / CLI"),
          h("h2", {}, "Framework dosyalarını terminalden üretin"),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "Terminal")),
            h("pre", {}, "# Yeni standalone bileşen\nnpm run alyra -- generate component UserCard\n\n# Yeni service\nnpm run alyra -- generate service User\n\n# Yeni auth guard\nnpm run alyra -- generate guard Auth\n\n# Yeni HTTP interceptor\nnpm run alyra -- generate interceptor Auth")
          ),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "Çalıştırma")),
            h("pre", {}, "npm install\nnpm run dev\n\n# Derleme ve testler\nnpm run build\nnpm test\nnpm run test:e2e")
          )
        ),
        h("section", { id: "ornek", className: "live-demo" },
          h("div", {},
            h("p", { className: "section-index" }, "Canlı demo"),
            h("h2", {}, "Reaktif sayaç"),
            h("p", {}, "Butona bastığınızda sinyal güncellenir ve yalnızca ilgili çıktı değiştirilir.")
          ),
          h("div", { className: "counter" },
            h("output", { "aria-live": "polite" }, count),
            h("div", { className: "actions" },
              h("button", { type: "button", onClick: () => count.update((value) => value - 1) }, "-"),
              h("button", { type: "button", onClick: () => count.set(0) }, "Sıfırla"),
              h("button", { type: "button", onClick: () => count.update((value) => value + 1) }, "+")
            )
          )
        ),
        h("div", { className: "feature-cards" },
          h("a", { id: "router", className: "feature-card", href: "#top" }, h("span", {}, "Router"), h("strong", {}, "Route ve guard"), h("p", {}, "Nested, lazy ve type-safe yönlendirme.")),
          h("a", { id: "forms", className: "feature-card", href: "#top" }, h("span", {}, "Forms"), h("strong", {}, "Reactive forms"), h("p", {}, "Kontrol, grup ve validator desteği.")),
          h("a", { id: "http", className: "feature-card", href: "#top" }, h("span", {}, "HTTP"), h("strong", {}, "Interceptor pipeline"), h("p", {}, "Retry, timeout ve memory cache.")),
          h("a", { id: "zoneless", className: "feature-card", href: "#top" }, h("span", {}, "Zoneless"), h("strong", {}, "Sinyal güncellemesi"), h("p", {}, "Zone bağımlılığı olmadan değişiklik algılama.")),
          h("a", { id: "compiler", className: "feature-card", href: "#top" }, h("span", {}, "Compiler"), h("strong", {}, "Template binding"), h("p", {}, "Interpolation, event ve structural bağlama.")),
          h("a", { id: "cli", className: "feature-card", href: "#top" }, h("span", {}, "CLI"), h("strong", {}, "Kod üretimi"), h("p", {}, "Bileşenleri tek komutla oluşturun.")),
          h("a", { id: "testing", className: "feature-card", href: "#top" }, h("span", {}, "Testing"), h("strong", {}, "Unit ve E2E"), h("p", {}, "Vitest ve Playwright doğrulaması."))
        ),
        h("footer", {},
          h("span", {}, "Alyra Framework"),
          h("span", {}, "Ali Can Yücel tarafından geliştirilmektedir")
        )
      ),
      h("aside", { className: "toc" },
        h("p", {}, "Bu sayfada"),
        h("a", { href: "#kurulum" }, "Kurulum"),
        h("a", { href: "#ilk-bilesen" }, "İlk bileşen"),
        h("a", { href: "#signals" }, "Reaktivite"),
        h("a", { href: "#bilesen-ornek" }, "Bileşen örneği"),
        h("a", { href: "#guard-ornek" }, "Router guard"),
        h("a", { href: "#interceptor-ornek" }, "HTTP interceptor"),
        h("a", { href: "#service-ornek" }, "Service ve DI"),
        h("a", { href: "#form-ornek" }, "Reactive form"),
        h("a", { href: "#cli-ornek" }, "CLI örnekleri"),
        h("a", { href: "#ornek" }, "Canlı demo")
      ),
    )
  );
});

bootstrap(Counter);
