# Alyra Framework

**Yeni nesil, bağımsız, TypeScript tabanlı frontend framework**

> **Ali Can Yücel tarafından geliştirilmektedir.**  
> GitHub: [alicanyucel](https://github.com/alicanyucel)

## 🌟 Vizyon

Alyra, Angular'a güçlü bir alternatif oluşturmak amacıyla sıfırdan TypeScript ile geliştirilen açık kaynaklı bir frontend framework projesidir. Hedef; modern, modüler, güvenli, yüksek performanslı ve geliştirici dostu bir ekosistem oluşturmaktır.

**Not:** Bu README projenin hedeflenen kapsamını tanımlar. Aşağıdaki modüllerin tamamı henüz uygulanmış veya üretim ortamına hazır değildir. Angular'dan üstünlük iddiaları ancak karşılaştırmalı testlerle doğrulanabilir.

## 🎯 Tasarım ilkeleri

- Angular, React veya Vue çalışma zamanına bağımlı olmayan özgün çekirdek
- TypeScript ile güçlü tip güvenliği
- Fine-grained reactivity ve minimum DOM güncellemesi
- Modüler paketler, tree shaking ve code splitting
- Güvenli varsayılan davranışlar ve açık hata mesajları
- Standart JavaScript/TypeScript npm ekosistemiyle entegrasyon
- Test edilebilirlik, erişilebilirlik ve uzun vadeli bakım

## 🧩 Planlanan temel modüller

| Modül | Hedeflenen özellikler |
| --- | --- |
| Core | Uygulama başlatma, lifecycle, hata yönetimi |
| Reactivity | Signals, computed, effects, cleanup, scheduler |
| Renderer | DOM güncelleme, event binding, güvenli render |
| Compiler | Template parsing, binding, type checking, optimizasyon |
| Components | Standalone, nested, dynamic ve lazy components |
| Dependency Injection | Servis kaydı, çözümleme, scope yönetimi |
| Router | Nested routes, guards, lazy loading, type-safe routing |
| HTTP | REST, interceptors, retry, cancellation, caching |
| Forms | Reactive forms, validation, dynamic forms |
| State | Local/global state, async state, debugging |
| Auth entegrasyonları | JWT, OAuth 2.0, OIDC, rol ve izin yönetimi |
| SSR / SEO | Server-side rendering, hydration, metadata, sitemap |
| PWA | Service workers, offline caching, installable apps |
| CLI | Proje ve bileşen oluşturma, build, test |
| Testing | Unit, integration, E2E, benchmark ve güvenlik testleri |

## 📦 npm ekosistemi

## 🚀 Kullanım

### npm üzerinden kurulum

| Paket | Kullanım |
| --- | --- |
| `alyra-core` | Uygulamaya eklenen temel framework paketi |
| `alyra-cli` | Terminalden proje/bileşen dosyası oluşturan araç |
| Diğer `alyra-*` paketleri | İhtiyaç halinde uygulamaya eklenen modüller |

Frameworkün tüm temel özelliklerini tek paket üzerinden kullanmak için:

```powershell
npm install alyra-core
```

İhtiyaç duyulan modülleri ayrı paket olarak da kurabilirsiniz:

```powershell
npm install alyra-reactivity
npm install alyra-router
npm install alyra-forms
npm install alyra-http
npm install alyra-state
npm install alyra-auth
npm install alyra-guards
npm install alyra-i18n
```

İlk bileşen örneği:

```ts
import { bootstrap, component, h, signal } from "alyra-core";

export const Counter = component({
  selector: "alyra-counter",
  standalone: true
}, () => {
  const count = signal(0);

  return h("button", {
    type: "button",
    onClick: () => count.update((value) => value + 1)
  }, count);
});

bootstrap(Counter, "#app");
```

HTML hedef elementi:

```html
<div id="app"></div>
<script type="module" src="/src/main.ts"></script>
```

### Windows'ta projeyi ayağa kaldırma

PowerShell veya Windows Terminal içinde proje klasörüne girin:

```powershell
cd C:\Users\Ali Can\Desktop\alyra\Alyra
npm install
npm run dev
```

Geliştirme sunucusu başladıktan sonra tarayıcıdan örnek uygulama ve dokümantasyon sayfasını açın:

```text
http://localhost:5173
```

Geliştirme sunucusunu durdurmak için terminalde `Ctrl+C` tuşlarına basın.

İlk kurulumda Chromium Playwright tarayıcısı da kurulu değilse E2E testler için:

```powershell
npx playwright install chromium
```

### Kullanılabilir npm komutları

| Komut | İşlev |
| --- | --- |
| `npm install` | Tüm workspace bağımlılıklarını yükler |
| `npm run dev` | Paketleri derler ve Alyra demo/dokümantasyon sunucusunu başlatır |
| `npm run build` | Tüm `alyra-*` paketlerini ve örnek uygulamayı derler |
| `npm test` | Vitest birim testlerini çalıştırır |
| `npm run test:e2e` | Playwright E2E testlerini çalıştırır |
| `npm run alyra -- generate component UserCard` | Standalone bileşen ve test dosyası üretir |
| `npx alyra generate component UserCard` | Yayınlanan npm CLI ile Standalone bileşen üretir |
| `npx alyra generate service User` | Yeni service dosyası üretir |
| `npx alyra generate guard Auth` | Yeni route guard dosyası üretir |
| `npx alyra generate interceptor Auth` | Yeni HTTP interceptor dosyası üretir |

### Üretim derlemesi

```powershell
npm run build
npm run dev --workspace=examples/counter
```

Üretim çıktıları:

- `examples/counter/dist/` örnek dokümantasyon uygulaması
- `packages/*/dist/` derlenen Alyra paketleri

> Bu sürüm, README'deki modüllerin ilk uygulamasını içerir. Tam production/Angular API uyumluluğu zamanla test kapsamıyla genişletilecektir.

Alyra'nın mevcut sürümü reactivity, sanal DOM benzeri `h()` düğümleri ve bağımlılık enjeksiyonu çekirdeğini içerir.

### Kurulum ve çalıştırma

```powershell
cd Alyra
npm install
npm run dev
```

Örnek uygulama varsayılan olarak Vite geliştirme sunucusunda açılır. Üretim derlemesi için:

```powershell
npm run build
```

Testleri çalıştırmak için:

```powershell
npm test
```

### İlk bileşen

`alyra-` paketi frameworkün temel API'lerini dışa aktarır:

```ts
import { bootstrap, h, signal } from "alyra-core";

function Counter() {
  const count = signal(0);

  return h("main", {},
    h("h1", {}, "Alyra Sayaç"),
    h("output", {}, count),
    h("button", {
      type: "button",
      onClick: () => count.update((value) => value + 1)
    }, "+")
  );
}

bootstrap(Counter, "#app");
```

### Zoneless değişiklik algılama

```ts
import { ChangeDetector, provideZonelessChangeDetection } from "alyra-core";

const detector = new ChangeDetector();
detector.detectChanges(() => console.log("Güncellendi"));
detector.scheduleMicrotask();

provideZonelessChangeDetection();
```

### Angular benzeri API yardımcıları

```ts
import {
  Injectable,
  linkedSignal,
  model,
  output,
  resource,
  viewChild
} from "alyra-core";
```

`input`, `model`, `output`, `linkedSignal`, `resource`, `viewChild`, `inject`, `forwardRef`, `Injectable` ve `Component` API'leri bulunur.

### Template compiler

```ts
import { compile } from "alyra-core";

const view = compile('<button (click)="save()" [disabled]="loading">{{ title }}</button>', {
  interpolate: (expression) => expression === "loading" ? false : "Kaydet",
  evaluate: (expression, event) => console.log(expression, event)
});
```

Temel compiler artık interpolasyon, property/even binding, `*if`, `*for`, event expression ve text node güncellemesini destekler.

### SSR hydration

```ts
import { createHydrationPayload, serializeHydrationPayload } from "alyra-core";

const payload = createHydrationPayload({ user: "Ali" }, "/");
const script = serializeHydrationPayload(payload);
```

Tarayıcı tarafında `hydrate()` sunucu tarafındaki işaretlenmiş DOM'u istemci bileşeniyle bağlar.

### Alyra CLI

Yayınlanan CLI paketini geçici olarak çalıştırın:

```powershell
npx alyra generate component UserProfile
npx alyra generate service User
npx alyra generate guard Auth
npx alyra generate interceptor Auth
```

CLI paketini global olarak kurmak için:

```powershell
npm install -g alyra-cli
alyra generate component UserProfile
alyra generate service User
alyra generate guard Auth
alyra generate interceptor Auth
```

```powershell
npm run alyra -- generate component UserCard
npm run alyra -- generate component ProductList
npm run alyra -- generate service User
npm run alyra -- generate guard Auth
npm run alyra -- generate interceptor Auth
```

CLI, standalone bileşen dosyasını ve temel Vitest test dosyasını oluşturur.

Angular CLI benzeri terminal örnekleri:

```powershell
# Yeni standalone bileşen
npm run alyra -- generate component UserProfile

# Yeni service
npm run alyra -- generate service User

# Yeni auth guard
npm run alyra -- generate guard Auth

# Yeni HTTP interceptor
npm run alyra -- generate interceptor Auth

# Geliştirme sunucusu
npm run dev

# Tüm paketleri derle
npm run build

# Birim testleri
npm test

# Playwright E2E testleri
npx playwright install chromium
npm run test:e2e
```

### Router guard örneği

```ts
import { AuthGuard, AuthService, Router } from "alyra-core";

const auth = new AuthService();
const router = new Router();

router.configure([
  {
    path: "/admin",
    canActivate: [new AuthGuard(auth)],
    component: () => h("h1", {}, "Admin")
  }
]);
```

### HTTP interceptor örneği

```ts
import { authInterceptor, HttpClient, retryInterceptor } from "alyra-core";

const http = new HttpClient([
  authInterceptor(() => localStorage.getItem("alyra.auth.token")),
  retryInterceptor(2)
]);

const users = await http.get("/api/users", {
  cache: "memory",
  retries: 2,
  timeoutMs: 5000
});
```

### Service ve dependency injection örneği

```ts
import { HttpClient, Injectable, inject } from "alyra-core";

@Injectable({ providedIn: "root" })
export class UserService {
  private readonly http = new HttpClient();

  list() {
    return this.http.get("/api/users");
  }
}

const userService = inject(UserService);
const users = await userService.list();
```

HTML dosyanızda hedef elementi tanımlayın:

```html
<div id="app"></div>
<script type="module" src="/src/main.ts"></script>
```

### Reaktivite

```ts
import { computed, effect, signal } from "alyra-core";

const fiyat = signal(100);
const adet = signal(2);
const toplam = computed(() => fiyat.get() * adet.get());

effect(() => {
  console.log("Toplam:", toplam.get());
});

fiyat.set(125);
adet.update((value) => value + 1);
```

- `signal(initialValue)` okunabilir ve güncellenebilir bir reaktif değer oluşturur.
- `computed(() => value)` başka sinyallerden türetilmiş, yalnızca okunan bir değer oluşturur.
- `effect(() => result)` bağımlılıkları değiştiğinde yeniden çalışır.
- `batch(() => ...)` birden fazla güncellemeyi tek bir iş akışında toplar.
- Bir bileşeni DOM'a bağlamak için `mount(vNode, target)` veya `bootstrap(component, target)` kullanılır.

### Bağımlılık enjeksiyonu

```ts
import { Injector } from "alyra-core";

const token = Symbol("ApiBaseUrl");
const injector = new Injector();

injector.register({
  provide: token,
  useValue: "https://api.example.com"
});

const baseUrl = injector.get<string>(token);
```

Detaylı örnek uygulama `examples/counter` klasöründe bulunur.

### Router

```ts
import { Router } from "alyra-core";

const router = new Router();
router.configure([
  { path: "/", component: () => ({ type: "main", props: {}, children: ["Ana sayfa"] }) },
  { path: "/user/:id", canActivate: [() => true] }
]);

await router.navigate("/user/42");
```

`canActivate` ve `canDeactivate` fonksiyonları route guard olarak kullanılabilir.

### Reactive Forms

```ts
import { FormControl, FormGroup, Validators } from "alyra-core";

const email = new FormControl("", [
  Validators.required(),
  Validators.email()
]);

const form = new FormGroup({ email });
email.setValue("ali@example.com");
console.log(form.valid);
```

### HTTP ve Interceptor

```ts
import { authInterceptor, HttpClient } from "alyra-core";

const http = new HttpClient([
  authInterceptor(() => localStorage.getItem("alyra.auth.token"))
]);

const users = await http.get<{ id: number; name: string }[]>("/api/users", {
  cache: "memory",
  retries: 2,
  timeoutMs: 5000
});
```

### I18n, Pipe ve Enum

```ts
import { CurrencyPipe, I18n, enumValues } from "alyra-core";

const i18n = new I18n();
i18n.addLocale("tr-TR", { welcome: "Merhaba {{name}}" });

console.log(i18n.translate("welcome", { name: "Ali" }));
console.log(CurrencyPipe(1250));

enum Status {
  Ready = "READY",
  Done = "DONE"
}

console.log(enumValues(Status));
```

### Standalone bileşen

```ts
import { bootstrap, component, h, signal } from "alyra-core";

export const Counter = component({
  selector: "alyra-counter",
  standalone: true
}, () => {
  const count = signal(0);
  return h("button", {
    onClick: () => count.update((value) => value + 1)
  }, count);
});

bootstrap(Counter, "#app");
```

### Unit ve E2E testler

```powershell
npm test
npm run test:e2e
```

E2E testler `e2e/` klasöründe Playwright ile bulunur. Test harness, DOM testi için `alyra-` paketiyle sunulur.

Alyra, standart ESM/TypeScript paketlerini kullanabilecek şekilde tasarlanacaktır. Hedeflenen entegrasyon örnekleri:

- **Kimlik ve API:** `jwt-decode`, `axios`, `rxjs`, `zod`, `yup`
- **Bildirim:** `sweetalert2`, `toastr`
- **Gerçek zamanlı:** `@microsoft/signalr`, `socket.io-client`
- **Grafikler:** `chart.js`, `echarts`, `three`
- **Harita:** Google Maps JavaScript API, `leaflet`, OpenStreetMap
- **Dosya:** `pdfjs-dist`, `jspdf`, `xlsx`
- **Yardımcı araçlar:** `lodash`, `date-fns`

Paket uyumluluğu tek tek test edilecektir. Angular'a özel bağımlılıkları bulunan kütüphaneler doğrudan uyumlu kabul edilmez. Tarayıcı DOM'una bağımlı paketler SSR için ek önlem gerektirebilir.

## 📷 Tarayıcı ve cihaz entegrasyonları

- Kamera, mikrofon, ekran paylaşımı, ses ve video kaydı
- WebRTC ile görüntülü görüşme
- Google Maps, GPS ve konum paylaşımı
- WebSocket ve SignalR
- Bildirimler, Clipboard, File API, IndexedDB
- Web Bluetooth, Web USB, Web Serial, Web NFC
- Web Workers, Service Workers, WebAssembly, Web Crypto

Bu özelliklerin kullanılabilirliği tarayıcıya, cihaza, güvenli bağlantıya (HTTPS), kullanıcı iznine ve üçüncü taraf servis koşullarına bağlıdır.

## 🔐 Güvenlik yaklaşımı

- XSS riskini azaltan güvenli template/render tasarımı
- HTML sanitization, CSP ve Trusted Types uyumluluğu
- Güvenli oturum ve kimlik doğrulama entegrasyonları
- Paket güvenlik taramaları ve düzenli testler
- JWT decode işlemi yalnızca içeriği okur; imza doğrulama ve yetkilendirme güvenilir backend üzerinde yapılmalıdır.

## 🏗️ Hedeflenen depo yapısı

```text
alyra-framework/
├── packages/
│   ├── core/
│   ├── reactivity/
│   ├── renderer/
│   ├── compiler/
│   ├── dependency-injection/
│   ├── router/
│   ├── http/
│   ├── forms/
│   ├── auth/
│   ├── state/
│   ├── animations/
│   ├── platform-browser/
│   ├── platform-server/
│   ├── cli/
│   └── testing/
├── examples/
├── benchmarks/
├── docs/
└── README.md
```

Planlanan paket adları `alyra-`, `alyra-`, `alyra-` gibi olacaktır. npm üzerinde ad uygunluğu henüz doğrulanmamıştır.

## 🛣️ Geliştirme yol haritası

- [ ] **Aşama 1:** Core, Reactivity, Renderer, Components, Scheduler
- [ ] **Aşama 2:** Template Compiler, Dependency Injection, Router
- [ ] **Aşama 3:** HTTP, Forms, State, Authentication entegrasyonları
- [ ] **Aşama 4:** Kamera, WebRTC, haritalar, bildirimler, cihaz API'leri
- [ ] **Aşama 5:** SSR, Hydration, SEO, PWA, CLI
- [ ] **Aşama 6:** Güvenlik, erişilebilirlik, tarayıcı uyumluluğu ve benchmark testleri
- [ ] **Aşama 7:** npm yayınları, sürüm politikası, dokümantasyon ve topluluk

## 📊 Başarı ölçütleri

Alyra; Angular, React ve Vue ile eşdeğer senaryolarda şu başlıklarda karşılaştırılacaktır:

1. İlk render ve güncelleme süreleri
2. Üretim bundle boyutu
3. Bellek tüketimi ve sızıntı testleri
4. Build süreleri
5. Büyük uygulamalarda kararlılık
6. Geliştirici deneyimi, hata ayıklama ve test kolaylığı
7. Güvenlik ve erişilebilirlik

**Hedef:** Ölçülebilir alanlarda Angular'dan daha iyi sonuçlara ulaşmak. Bu henüz doğrulanmış bir sonuç değildir.

## 🏥 Gerçek dünya kullanım alanları

Teletıp, teleradyoloji, ERP, CRM, e-ticaret, e-muhasebe, e-okul, e-randevu, e-reçete, e-imza, ödeme sistemleri, kurye ve lojistik, IoT, gerçek zamanlı mesajlaşma ve görüntülü görüşme uygulamaları.

[TeleTip](https://github.com/alicanyucel/TeleTip), Alyra'in ileride gerçek uygulama gereksinimleriyle sınanması için örnek kullanım senaryolarından biri olarak değerlendirilmektedir.

## 👨‍💻 Geliştirici

**Ali Can Yücel**  
Bilgisayar Mühendisi / Yazılım Geliştirici  
GitHub: https://github.com/alicanyucel

**Alyra Framework, Ali Can Yücel tarafından geliştirilmektedir.**

## 📦 npm yayını

npm oturumunu açın:

```powershell
npm login
npm whoami
```

npmjs üzerinde **Packages: Read and write** yetkisine sahip, `alyra-*` scope'unu
kapsayan bir Granular Access Token oluşturun:

```text
https://www.npmjs.com/settings/alicanyucelankara06/tokens/granular-access-tokens/new
```

Token'ı komut satırına yazmadan PowerShell oturumuna geçici olarak aktarın:

```powershell
$secureToken = Read-Host "npm token" -AsSecureString
$tokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
try {
  $env:NPM_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tokenPointer)
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tokenPointer)
}
```

Ardından yayın scriptini kullanın:

Tüm paketler için ön yayın kontrolü:

```powershell
npm run publish:dry-run
npm run build
npm test
npm run typecheck
```

Kontroller başarılı olduktan sonra tüm `alyra-*` paketlerini yayınlayın:

```powershell
npm run publish:packages
```

Yayınlanan paketler `alyra-`, `alyra-`, `alyra-`, `alyra-`,
`alyra-`, `alyra-`, `alyra-`, `alyra-` ve diğer modülleri içerir.
Paketler yayınlanırken mevcut lisans bildirimine tabidir.

## 📄 Lisans

Lisans henüz belirlenmedi. Açık kaynak yayın öncesinde bir `LICENSE` dosyası eklenecektir.

---

**Alyra: TypeScript ile bağımsız, güçlü ve geleceğe dönük frontend geliştirme.**
