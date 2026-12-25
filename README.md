# Alyra
Alyra Yerli Spa Angulara rakip yerli Spa Yerli Yazılım Türkçe Kaynak
# AliTS Framework

**Yeni nesil, bağımsız, TypeScript tabanlı frontend framework**

> **Ali Can Yücel tarafından geliştirilmektedir.**  
> GitHub: [alicanyucel](https://github.com/alicanyucel)

## 🌟 Vizyon

AliTS, Angular'a güçlü bir alternatif oluşturmak amacıyla sıfırdan TypeScript ile geliştirilen açık kaynaklı bir frontend framework projesidir. Hedef; modern, modüler, güvenli, yüksek performanslı ve geliştirici dostu bir ekosistem oluşturmaktır.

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

AliTS, standart ESM/TypeScript paketlerini kullanabilecek şekilde tasarlanacaktır. Hedeflenen entegrasyon örnekleri:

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
alits-framework/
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

Planlanan paket adları `@alits/core`, `@alits/router`, `@alits/http` gibi olacaktır. npm üzerinde ad uygunluğu henüz doğrulanmamıştır.

## 🛣️ Geliştirme yol haritası

- [ ] **Aşama 1:** Core, Reactivity, Renderer, Components, Scheduler
- [ ] **Aşama 2:** Template Compiler, Dependency Injection, Router
- [ ] **Aşama 3:** HTTP, Forms, State, Authentication entegrasyonları
- [ ] **Aşama 4:** Kamera, WebRTC, haritalar, bildirimler, cihaz API'leri
- [ ] **Aşama 5:** SSR, Hydration, SEO, PWA, CLI
- [ ] **Aşama 6:** Güvenlik, erişilebilirlik, tarayıcı uyumluluğu ve benchmark testleri
- [ ] **Aşama 7:** npm yayınları, sürüm politikası, dokümantasyon ve topluluk

## 📊 Başarı ölçütleri

AliTS; Angular, React ve Vue ile eşdeğer senaryolarda şu başlıklarda karşılaştırılacaktır:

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

[TeleTip](https://github.com/alicanyucel/TeleTip), AliTS'in ileride gerçek uygulama gereksinimleriyle sınanması için örnek kullanım senaryolarından biri olarak değerlendirilmektedir.

## 👨‍💻 Geliştirici

**Ali Can Yücel**  
Bilgisayar Mühendisi / Yazılım Geliştirici  
GitHub: https://github.com/alicanyucel

**AliTS Framework, Ali Can Yücel tarafından geliştirilmektedir.**

## 📄 Lisans

Lisans henüz belirlenmedi. Açık kaynak yayın öncesinde bir `LICENSE` dosyası eklenecektir.

---

**AliTS: TypeScript ile bağımsız, güçlü ve geleceğe dönük frontend geliştirme.**
