import { bootstrap, component, computed, h, signal } from "alyra-core";
import "./styles.css";

const Counter = component({ selector: "alyra-counter", standalone: true }, () => {
  const count = signal(0);
  const dark = signal(true);
  type Language = "tr" | "en";
  const language = signal<Language>("tr");
  const getLanguage = (): Language => language.get() as Language;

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
      first: "İlk bileşeni oluştur",
      documentation: "DOKÜMANTASYON",
      gettingStarted: "Başlarken",
      framework: "Framework",
      tools: "Araçlar",
      reactivity: "Reaktivite",
      installation: "Kurulum",
      firstComponent: "İlk bileşen",
      templateCompiler: "Template compiler",
      unitE2e: "Unit ve E2E test",
      setupTitle: "Projeyi Windows üzerinde çalıştırın",
      setupText: "PowerShell veya Windows Terminal içinde Alyra klasörüne gidin.",
      localAddress: "Yerel adres",
      localAddressText: "Sunucu başlatıldıktan sonra http://localhost:5173 adresini açın.",
      componentTitle: "Standalone bileşen oluşturun",
      liveDemo: "Canlı demo",
      counterTitle: "Reaktif sayaç",
      counterText: "Butona bastığınızda sinyal güncellenir ve yalnızca ilgili çıktı değiştirilir.",
      reset: "Sıfırla",
      onThisPage: "Bu sayfada",
      footerOwner: "Ali Can Yücel tarafından geliştirilmektedir"
      ,
      reactivityTitle: "Signal, computed ve effect",
      componentExampleTitle: "Standalone bileşen üret ve kullan",
      guardTitle: "Route erişimini koruyun",
      interceptorTitle: "İsteklere Authorization ve hata davranışı ekleyin",
      serviceTitle: "Servis oluşturup enjeksiyonla kullanın",
      formTitle: "Validator ve form group oluşturun",
      cliTitle: "Framework dosyalarını terminalden üretin"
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
      first: "Create first component",
      documentation: "DOCUMENTATION",
      gettingStarted: "Getting started",
      framework: "Framework",
      tools: "Tools",
      reactivity: "Reactivity",
      installation: "Installation",
      firstComponent: "First component",
      templateCompiler: "Template compiler",
      unitE2e: "Unit and E2E tests",
      setupTitle: "Run the project on Windows",
      setupText: "Open PowerShell or Windows Terminal and navigate to the Alyra folder.",
      localAddress: "Local address",
      localAddressText: "After the server starts, open http://localhost:5173.",
      componentTitle: "Create a standalone component",
      liveDemo: "Live demo",
      counterTitle: "Reactive counter",
      counterText: "When a button is pressed, the signal updates and only the related output changes.",
      reset: "Reset",
      onThisPage: "On this page",
      footerOwner: "Developed by Ali Can Yücel"
      ,
      reactivityTitle: "Signal, computed, and effect",
      componentExampleTitle: "Generate and use a standalone component",
      guardTitle: "Protect route access",
      interceptorTitle: "Add authorization and error handling to requests",
      serviceTitle: "Create and inject a service",
      formTitle: "Create validators and form groups",
      cliTitle: "Generate framework files from the terminal"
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
        h("span", {}, computed(() => text[getLanguage()].search)),
        h("input", {
          type: "search",
          placeholder: computed(() => text[getLanguage()].searchPlaceholder),
          "aria-label": computed(() => text[getLanguage()].searchPlaceholder),
          onInput: (event: Event) => {
            const normalize = (value: string) => value.toLocaleLowerCase("tr-TR");
            const query = normalize((event.target as HTMLInputElement).value);
            document.querySelectorAll<HTMLElement>(".doc-nav a").forEach((link) => {
              link.hidden = query !== "" && !normalize(link.textContent ?? "").includes(query);
            });
          }
        })
      ),
      h("nav", { className: "doc-nav", "aria-label": computed(() => text[getLanguage()].documentation) },
        h("p", {}, computed(() => text[getLanguage()].gettingStarted)),
        h("a", { className: "active", href: "#top" }, computed(() => text[getLanguage()].overview)),
        h("a", { href: "#kurulum" }, computed(() => text[getLanguage()].installation)),
        h("a", { href: "#ilk-bilesen" }, computed(() => text[getLanguage()].firstComponent)),
        h("p", {}, computed(() => text[getLanguage()].framework)),
        h("a", { href: "#signals" }, computed(() => text[getLanguage()].reactivity)),
        h("a", { href: "#router" }, "Router"),
        h("a", { href: "#forms" }, "Forms"),
        h("a", { href: "#http" }, "HTTP"),
        h("a", { href: "#zoneless" }, "Zoneless"),
        h("p", {}, computed(() => text[getLanguage()].tools)),
        h("a", { href: "#compiler" }, computed(() => text[getLanguage()].templateCompiler)),
        h("a", { href: "#cli" }, "Alyra CLI"),
        h("a", { href: "#testing" }, computed(() => text[getLanguage()].unitE2e))
      ),
      h("a", { className: "github-link", href: "https://github.com/alicanyucel", target: "_blank" },
        computed(() => text[getLanguage()].github))
    ),
    h("div", { className: "page" },
      h("header", { className: "topbar" },
        h("span", { className: "breadcrumb" }, computed(() => text[getLanguage()].breadcrumb)),
        h("div", { className: "top-actions" },
          h("button", {
            className: "theme-button",
            type: "button",
            "aria-label": computed(() => getLanguage() === "tr"
              ? (dark.get() ? "Açık temaya geç" : "Koyu temaya geç")
              : (dark.get() ? "Switch to light theme" : "Switch to dark theme")),
            onClick: () => dark.update((value: boolean) => !value)
          }, computed(() => dark.get() ? "☀️" : "🌙")),
          h("button", {
            className: "language-button",
            type: "button",
            "aria-label": computed(() => getLanguage() === "tr" ? "Dili İngilizce yap" : "Switch language to Turkish"),
            onClick: () => language.update((value: Language) => value === "tr" ? "en" : "tr")
          }, computed(() => getLanguage() === "tr" ? "EN" : "TR"))
        )
      ),
      h("article", { id: "top", className: "content" },
        h("div", { className: "hero" },
          h("div", { className: "hero-copy" },
            h("p", { className: "eyebrow" }, computed(() => text[getLanguage()].documentation)),
            h("h1", {}, computed(() => text[getLanguage()].hero)),
            h("p", { className: "lead" }, computed(() => text[getLanguage()].lead)),
            h("p", { className: "author" },
              computed(() => text[getLanguage()].author),
              h("a", { href: "https://github.com/alicanyucel", target: "_blank" }, "GitHub")
            )
          ),
          h("div", { className: "hero-actions" },
            h("a", { className: "primary", href: "#kurulum" }, computed(() => text[getLanguage()].start)),
            h("a", { className: "secondary", href: "#ilk-bilesen" }, computed(() => text[getLanguage()].first))
          )
        ),
        h("section", { id: "kurulum", className: "doc-section" },
          h("p", { className: "section-index" }, "01 / Kurulum"),
          h("h2", {}, computed(() => text[getLanguage()].setupTitle)),
          h("p", {}, computed(() => text[getLanguage()].setupText)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "npm")),
            h("pre", {}, "cd C:\\Users\\Ali Can\\Desktop\\alyra\\Alyra\nnpm install\nnpm run dev")
          ),
          h("div", { className: "callout" },
            h("strong", {}, computed(() => text[getLanguage()].localAddress)),
            h("p", {}, computed(() => text[getLanguage()].localAddressText))
          )
        ),
        h("section", { id: "ilk-bilesen", className: "doc-section" },
          h("p", { className: "section-index" }, "02 / İlk bileşen"),
          h("h2", {}, computed(() => text[getLanguage()].componentTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "main.ts")),
            h("pre", {}, "import { bootstrap, component, h, signal } from 'alyra-';\n\nexport const Counter = component({\n  selector: 'alyra-counter',\n  standalone: true\n}, () => {\n  const count = signal(0);\n  return h('button', {\n    onClick: () => count.update(value => value + 1)\n  }, count);\n});\n\nbootstrap(Counter, '#app');")
          )
        ),
        h("section", { id: "signals", className: "doc-section" },
          h("p", { className: "section-index" }, "03 / Reaktivite"),
          h("h2", {}, computed(() => text[getLanguage()].reactivityTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "reactivity.ts")),
            h("pre", {}, "const price = signal(100);\nconst quantity = signal(2);\nconst total = computed(() => price.get() * quantity.get());\n\neffect(() => console.log(total.get()));\nprice.set(125);")
          )
        ),
        h("section", { id: "bilesen-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "04 / Bileşen"),
          h("h2", {}, computed(() => text[getLanguage()].componentExampleTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "PowerShell"), h("span", { className: "copy-label" }, "Terminal")),
            h("pre", {}, "npm run alyra -- generate component UserProfile")
          ),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "src/user-profile/user-profile.ts")),
            h("pre", {}, "import { component, h, signal } from 'alyra-';\n\nexport const UserProfile = component({\n  selector: 'alyra-user-profile',\n  standalone: true\n}, () => {\n  const name = signal('Ali Can Yücel');\n\n  return h('article', {},\n    h('h2', {}, name),\n    h('button', {\n      onClick: () => name.set('Alyra Developer')\n    }, 'İsmi değiştir')\n  );\n});")
          )
        ),
        h("section", { id: "guard-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "05 / Router Guard"),
          h("h2", {}, computed(() => text[getLanguage()].guardTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "guards/auth.guard.ts")),
            h("pre", {}, "import { AuthGuard, AuthService, Router } from 'alyra-';\n\nconst auth = new AuthService();\nconst authGuard = new AuthGuard(auth);\n\nconst router = new Router();\nrouter.configure([\n  {\n    path: '/admin',\n    canActivate: [authGuard],\n    component: () => h('h1', {}, 'Admin')\n  }\n]);")
          ),
          h("div", { className: "callout" },
            h("strong", {}, "UnsavedChangesGuard"),
            h("p", {}, "Kayıt edilmemiş değişiklikte kullanıcıdan onay almak için canDeactivate guard'u kullanılabilir.")
          )
        ),
        h("section", { id: "interceptor-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "06 / HTTP Interceptor"),
          h("h2", {}, computed(() => text[getLanguage()].interceptorTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "interceptors/auth.interceptor.ts")),
            h("pre", {}, "import {\n  authInterceptor,\n  HttpClient,\n  retryInterceptor\n} from 'alyra-';\n\nconst http = new HttpClient([\n  authInterceptor(() => localStorage.getItem('alyra.auth.token')),\n  retryInterceptor(2)\n]);\n\nconst users = await http.get('/api/users', {\n  cache: 'memory',\n  timeoutMs: 5000,\n  retries: 2\n});")
          )
        ),
        h("section", { id: "service-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "07 / Service ve Dependency Injection"),
          h("h2", {}, computed(() => text[getLanguage()].serviceTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "services/user.service.ts")),
            h("pre", {}, "import { Injectable, HttpClient, inject } from 'alyra-';\n\n@Injectable({ providedIn: 'root' })\nexport class UserService {\n  private http = new HttpClient();\n\n  list() {\n    return this.http.get('/api/users');\n  }\n}\n\nconst userService = inject(UserService);")
          )
        ),
        h("section", { id: "form-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "08 / Reactive Form"),
          h("h2", {}, computed(() => text[getLanguage()].formTitle)),
          h("div", { className: "code-block" },
            h("div", { className: "code-header" }, h("span", {}, "TypeScript"), h("span", { className: "copy-label" }, "forms/login.ts")),
            h("pre", {}, "import { FormControl, FormGroup, Validators } from 'alyra-';\n\nconst email = new FormControl('', [\n  Validators.required(),\n  Validators.email()\n]);\n\nconst password = new FormControl('', [\n  Validators.required(),\n  Validators.minLength(8)\n]);\n\nconst loginForm = new FormGroup({ email, password });\n\nif (loginForm.valid) {\n  console.log(loginForm.value);\n}")
          )
        ),
        h("section", { id: "cli-ornek", className: "doc-section" },
          h("p", { className: "section-index" }, "09 / CLI"),
          h("h2", {}, computed(() => text[getLanguage()].cliTitle)),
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
            h("p", { className: "section-index" }, computed(() => text[getLanguage()].liveDemo)),
            h("h2", {}, computed(() => text[getLanguage()].counterTitle)),
            h("p", {}, computed(() => text[getLanguage()].counterText))
          ),
          h("div", { className: "counter" },
            h("output", { "aria-live": "polite" }, count),
            h("div", { className: "actions" },
              h("button", { type: "button", onClick: () => count.update((value: number) => value - 1) }, "-"),
              h("button", { type: "button", onClick: () => count.set(0) }, computed(() => text[getLanguage()].reset)),
              h("button", { type: "button", onClick: () => count.update((value: number) => value + 1) }, "+")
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
          h("span", {}, computed(() => text[getLanguage()].footerOwner))
        )
      ),
      h("aside", { className: "toc" },
        h("p", {}, computed(() => text[getLanguage()].onThisPage)),
        h("a", { href: "#kurulum" }, computed(() => text[getLanguage()].installation)),
        h("a", { href: "#ilk-bilesen" }, computed(() => text[getLanguage()].firstComponent)),
        h("a", { href: "#signals" }, computed(() => text[getLanguage()].reactivity)),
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
