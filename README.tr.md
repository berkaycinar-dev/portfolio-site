# Berkay Çınar: Portfolyo Sitesi

[English](README.md) | **Türkçe**

Berkay Çınar'ın projelerini, deneyimini ve haftalık yazılarını içeren kişisel portfolyo sitesinin kaynak kodu.
Saf HTML, CSS ve JavaScript ile yazıldı; kurulum gerektirmez. Blog yazılarının statik sayfaları küçük bir Node betiğiyle üretilir ve depoya girer (Vercel'de derleme yok).

**Canlı site:** https://berkaycinar.dev

Tasarım dili: dergi kapağı estetiği. Kalın çerçeveler, sert gölgeler, büyük tipografi (Fraunces + Inter Tight).

## Özellikler

- **Çok sayfalı yapı:** Ana Sayfa, Hakkımda, Projeler, Deneyim, Beceriler, Blog, İletişim
- **Haftalık blog:** yazı listesi, tek yazı sayfası, önceki/sonraki gezintisi
- **İki dil:** Türkçe / İngilizce anahtarı, seçim hatırlanır
- **Açık / karanlık tema:** sistem temasına uyar, seçim hatırlanır
- **Duyarlı tasarım:** telefon, tablet ve masaüstünde çalışır; hareket azaltma ayarına saygı gösterir

## Ekran görüntüleri

**Açık ve karanlık tema**

| Açık tema | Karanlık tema |
|---|---|
| ![Ana sayfa, açık tema](docs/screenshots/home-light.png) | ![Ana sayfa, karanlık tema](docs/screenshots/home-dark.png) |

**Projeler sayfası**

![Projeler sayfası](docs/screenshots/projects.png)

**Telefon görünümü**

![Telefonda ana sayfa, projeler ve deneyim sayfaları](docs/screenshots/mobile.png)

## Çalıştırma

Kurulum yok. Bağlantılar `.html` uzantısız (`/about`, `/blog`) olduğu için site dosyaya çift tıklanarak değil, yerel bir sunucuyla açılır:

```bash
npx serve
```

## Yeni blog yazısı eklenince

Yazı `content/posts.js` listesine eklendikten sonra (elle ya da `.md` → `posts.js` yayın akışıyla) şu komut çalıştırılır:

```bash
node scripts/build-posts.mjs
```

Betik bağımlılıksızdır (Node 18+) ve şunları yapar:

- her yazı için `blog/<slug>.html` üretir (adres `/blog/<slug>`): yazıya özel başlık, açıklama, Open Graph etiketleri ve canonical; Türkçe metin HTML'e gömülüdür, İngilizce geçiş JavaScript ile çalışmaya devam eder
- listeden çıkan yazıların eski sayfalarını siler
- ana sayfadaki bilgi kutusunu, son yazıyı ve öne çıkan projeyi, blog listesinin ilk sayfasını `data.js` / `posts.js`ten statik olarak yazar (JavaScript kapalıyken de görünür)
- `sitemap.xml`i tüm sayfalar ve yazılarla, `lastmod` tarihleriyle yeniden yazar

`node scripts/build-posts.mjs --github` ayrıca `data.js` içindeki proje `commits` sayılarını GitHub API'den günceller (Projeler sayfasındaki sıralama buna göre).

Çıkan dosyalar commit edilir. Eski `/post?s=<slug>` adresleri `vercel.json` ile yeni sayfaya yönlenir.

## Yeni proje eklenince

Proje `content/data.js` içindeki `projects` listesine eklenir. Her projenin iki açıklaması vardır ve ikisi birlikte yazılır:

- `desc: { tr, en }`: tam açıklama, masaüstü ve tablette görünür
- `summary: { tr, en }`: tek cümlelik kısa özet (~100 karakter), telefonda (640 px ve altı) `desc` yerine görünür

`summary` yoksa telefonda da tam açıklama gösterilir ve `node scripts/build-posts.mjs` konsola uyarı yazar. Ayrıntı: [docs/GUIDE.md](docs/GUIDE.md).

## Klasör yapısı

```
.
├─ index.html, about.html, projects.html,
│  experience.html, skills.html, blog.html,
│  post.html, contact.html     → sayfalar (post.html: eski adresler için yönlendirme)
├─ 404.html                     → bulunamayan sayfa
├─ blog/<slug>.html             → yazı sayfaları (build-posts.mjs üretir)
├─ content/
│  ├─ data.js                   → projeler, deneyim, beceriler, sertifikalar, hakkımda
│  └─ posts.js                  → blog yazıları
├─ assets/
│  ├─ css/style.css             → tasarım (açık ve karanlık tema dahil)
│  ├─ js/                       → site.js, blog.js, i18n.js, theme.js, reveal.js
│  ├─ fonts/                    → Fraunces ve Inter Tight (woff2, self-host)
│  ├─ blog/<slug>/              → yazılardaki SVG şemalar
│  ├─ icons/                    → favicon ve apple-touch-icon
│  ├─ og-image.png              → paylaşım önizleme görseli
│  └─ Berkay_Cinar_CV.pdf
├─ scripts/build-posts.mjs      → yazı sayfaları, statik içerik ve sitemap
├─ vercel.json                  → temiz adresler, yönlendirmeler, güvenlik başlıkları
├─ sitemap.xml, robots.txt      → arama motoru dosyaları
└─ docs/
   ├─ GUIDE.md
   └─ screenshots/             → README ekran görüntüleri
```

## Yayınlama

Site Vercel üzerinde yayında: https://berkaycinar.dev
Statik bir site olduğu için GitHub Pages ya da Netlify ile de doğrudan yayınlanabilir.
Ek ayar gerekmez; yayın kökü deponun kendisidir.
`vercel.json` güvenlik başlıklarını (CSP dahil) ekler. CSP satır içi script'e yalnız hash ile izin verir: `<head>`teki tema script'i değişirse yeni sha256 hash'i `vercel.json`a yazılmalıdır (`node scripts/build-posts.mjs` eksik hash'i uyarı olarak gösterir).

## Teknolojiler

HTML5 · CSS3 · JavaScript (ES5, bağımlılıksız) · Node (yalnız build betiği) · Fraunces + Inter Tight (self-host)

## Bağlantılar

[berkaycinar.dev](https://berkaycinar.dev) · [GitHub](https://github.com/berkaycinar-dev) · [LinkedIn](https://www.linkedin.com/in/berkaycinar-dev)
