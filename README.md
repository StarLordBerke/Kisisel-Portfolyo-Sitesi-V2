<h1 align="center">Berke Mert Öztürk — Kişisel Portfolyo Sitesi</h1>

<p align="center">
  <b>Yazılım Geliştirici · UI/UX Tasarımcı · Bilişim Teknolojileri Öğretmeni</b><br>
  Eğitim, deneyim, projeler, sertifikalar ve içerik üretimini tek sayfada birleştiren; koyu/açık temalı,
  tamamen responsive, Gemini destekli yapay zekâ asistanına sahip modern portfolyo.
</p>

<p align="center">
  <a href="https://www.berkemertozturk.com.tr/"><img alt="Canlı Site" src="https://img.shields.io/badge/Canl%C4%B1%20Site-berkemertozturk.com.tr-6366f1?style=for-the-badge&logo=vercel&logoColor=white"></a>
  <a href="https://www.behance.net/gallery/252832797/Portfolyo-2026"><img alt="Portfolyo 2026" src="https://img.shields.io/badge/Behance-Portfolyo%202026-1769ff?style=for-the-badge&logo=behance&logoColor=white"></a>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white">
  <img alt="Gemini" src="https://img.shields.io/badge/Gemini%20API-8E75B2?style=flat-square&logo=googlegemini&logoColor=white">
  <img alt="Lisans: MIT" src="https://img.shields.io/badge/Lisans-MIT-22c55e?style=flat-square">
</p>

---

## 📸 Ekran Görüntüleri

<table>
  <tr>
    <td align="center"><b>Koyu tema (varsayılan)</b><br><img src="docs/screenshots/hero-dark.jpg" alt="Ana sayfa — koyu tema" width="640"></td>
    <td align="center"><b>Açık tema</b><br><img src="docs/screenshots/hero-light.jpg" alt="Ana sayfa — açık tema" width="640"></td>
  </tr>
</table>

### Tam Sayfa Görünümü (boydan)

<p align="center">
  <a href="docs/screenshots/site-full-dark.jpg" title="Tam boyut için tıklayın">
    <img src="docs/screenshots/site-full-dark.jpg" alt="Sitenin tamamı — koyu tema, tam sayfa" width="880">
  </a>
  <br>
  <sub>Ana Sayfa → Eğitim → Topluluk → Sertifikalar → Deneyim → Hizmetler → Blog → YouTube → Albüm → Projeler → Yetenekler → Sizden Gelenler → İletişim → Form → Footer (tam boyut için tıklayın)</sub>
</p>

<details>
<summary><b>Açık tema — tam sayfa görünümü</b></summary>
<p align="center">
  <a href="docs/screenshots/site-full-light.jpg"><img src="docs/screenshots/site-full-light.jpg" alt="Sitenin tamamı — açık tema" width="760"></a>
</p>
</details>

<details>
<summary><b>Mobil görünüm (390 px) — tam sayfa</b></summary>
<p align="center">
  <a href="docs/screenshots/site-full-mobile.jpg"><img src="docs/screenshots/site-full-mobile.jpg" alt="Mobil tam sayfa görünümü" width="860"></a>
</p>
</details>

<table>
  <tr>
    <td align="center"><b>Gemini destekli AI asistanı</b><br><img src="docs/screenshots/ai-assistant.jpg" alt="AI asistanı sohbet paneli" width="640"></td>
    <td align="center"><b>Mobil ana sayfa</b><br><img src="docs/screenshots/mobile-hero.jpg" alt="Mobil ana sayfa" width="250"></td>
  </tr>
</table>

---

## ✨ Öne Çıkanlar

- **Rafine koyu tema + açık tema:** Varsayılan `#09090B` kömür zemini; tek tıkla açık temaya geçiş, tercih `localStorage`'da saklanır, sayfa açılırken tema titremesi (FOUC) olmaz.
- **Cam (glass) üst menü:** Sabit, kaydırılınca bulanıklaşan navbar; aktif bölüm vurgusu (scroll-spy) ve iki açılır alt menü: **Eğitim → Sertifikalar**, **Blog → YouTube İçerikleri / Fotoğraf Albümü**.
- **Bento ızgaralar:** Hizmetler (12 kart) ve Yetenekler (15 kategori) için 12 sütunluk kademeli kart düzeni, Projeler için simetrik 3 sütun; hover'da yumuşak yükselme ve ince indigo kenarlık parlaması.
- **Hero fotoğraf çerçevesi:** İnce indigo→siyan halka; fareyle üzerine gelince dönen ışık parlaması (`@property` + `conic-gradient`).
- **Tıklamayla oynatılan YouTube:** 9 video, sayfa yükünü şişiren iframe'ler yerine kapak görseliyle listelenir; tıklanınca erişilebilir bir oynatıcı diyaloğunda `youtube-nocookie` ile açılır.
- **Sertifika ve fotoğraf galerileri:** Klavye ile gezilebilen lightbox'lar; 15 sertifika, 21 fotoğraf.
- **Gemini destekli AI asistanı:** Sağ alttaki **AI** butonu ile açılan sohbet paneli; soruları 1 saniye civarında yanıtlar, API erişilemezse ücretsiz yerel bilgi tabanına düşer.
- **CV butonu:** Ana sayfadaki “CV” butonu PDF özgeçmişi yeni sekmede açar.
- **Erişilebilirlik:** “İçeriğe geç” bağlantısı, `aria-*` etiketleri, görünür odak halkaları, diyaloglarda odak tuzağı, `prefers-reduced-motion` desteği.
- **Performans:** Lazy-load görseller, gerçek `width/height`, `decoding="async"`, preconnect, harici bağımlılık yok, derleme adımı yok.

---

## 🎨 Tasarım Sistemi

Linear / Vercel / Raycast çizgisinde, tek dosyada CSS değişkenleriyle kurulmuş bir tasarım sistemi (`style.css` → `:root` ve `:root[data-theme="light"]`).

| Öğe | Koyu tema (varsayılan) | Açık tema |
|---|---|---|
| Zemin / yükseltilmiş yüzey | `#09090B` / `#111113` | `#FAFAFA` / `#FFFFFF` |
| Ana vurgu / ikincil vurgu | `#6366F1` (indigo) / `#22D3EE` (siyan) | `#4F46E5` / `#0E7490` |
| Başlık gradyanı | `#818CF8 → #22D3EE` | `#4F46E5 → #0891B2` |
| Kenarlık | `rgba(255,255,255,.08)` | `rgba(9,9,11,.09)` |
| Metin / ikincil / soluk | `#FAFAFA` / `#B4B4BE` / `#8B8B96` | `#09090B` / `#3F3F46` / `#5B5B66` |

- **Tipografi:** Başlıklar **Plus Jakarta Sans**, gövde **Inter**, etiket/tarih/kod alanları **JetBrains Mono** (Google Fonts, `preconnect` ile). `clamp()` tabanlı akışkan ölçek, `line-height: 1.6–1.8`.
- **Yarıçap & gölge:** `8 / 12 / 16 / 24 px` ölçeği; hover'da `translateY(-4px)` + `--shadow-glow`.
- **Cam efekti:** Yalnızca sabit üst menü, mobil menü paneli, açık diyaloglar ve küçük rozetlerde `backdrop-filter: blur(...)`.
- **İkonlar:** Boxicons 2.1.4 (CDN).
- **Favicon:** Header'daki logo işareti (`</>`): `favicon.ico` + `img/favicon.svg` + 16/32/48 px PNG + 180 px `apple-touch-icon`.

---

## 🗺️ Sayfa Yapısı

Tek sayfa (`index.html`), 14 bölüm + 2 CTA paneli + footer:

| # | Bölüm | İçerik | Öne çıkanlar |
|---|---|---|---|
| 1 | **Ana Sayfa** (`#home`) | Biyografi, 7 rol metinli daktilo animasyonu, 12 sosyal ikon, 3 buton | Işık haleli profil çerçevesi, CV / Portfolyo / İletişime Geçin |
| 2 | **Eğitim** (`#education`) | 10 zaman tüneli kaydı | Üniversite, lisans, yüksek lisans, formasyon |
| 3 | **Topluluk Faaliyetleri** (`#community`) | 3 kayıt | GDSC AHBV, girişimcilik ve YBS toplulukları |
| 4 | **Başarılarım & Sertifikalarım** (`#certificates`) | 15 sertifika (3×5) | Google, BTK Akademi, Enstitü İstanbul İSMEK, YÖK Veri Analizi Okulu — tıklanınca lightbox |
| 5 | **Deneyim** (`#experience`) | 8 kayıt | Yenimahalle Halk Eğitimi Merkezi (güncel), Software Persona, Fabrika 3D / Maker Fabrika, Yapay Zeka ve Teknoloji Akademisi… |
| 6 | **Hizmetler** (`#services`) | 12 hizmet, Türkçe başlıklar | Bento ızgara, 6+6 kademeli kart genişlikleri |
| 7 | **Son Yazılarım** (`#blog`) | 9 Medium yazısı | Kart kapakları, “Devamını Oku” |
| 8 | **YouTube İçeriklerim** (`#youtube-videos`) | 9 video + Siber Mega CTA paneli | Tıklamayla oynatma, kanal / site / Instagram butonları |
| 9 | **Fotoğraf Albümü** (`#gallery`) | 21 fotoğraf | Masonik düzen, tarih rozeti, lightbox |
| 10 | **Öne Çıkan Projelerim** (`#projects`) | 12 proje: 6 yazılım, 6 tasarım | MaviAğ, YeşilNöbet, Vertex 3D, Bird 97, veri analizleri, Behance tasarımları + “Daha Fazla Proje” paneli |
| 11 | **Yetenekler** (`#skills`) | 15 kategori, 69 etiket | Frontend, Backend, Veritabanı, Mobil, AI, Tasarım, CMS, 3D, Video… |
| 12 | **Sizden Gelenler** (`#testimonials`) | 3 referans | Büyük gradyan çerçeveli avatarlar, 5 yıldız |
| 13 | **Hadi Haberleşelim** (`#contact`) | Tanıtım + e-posta + 4 iletişim kartı | LinkedIn, GitHub, Behance, E-posta |
| 14 | **İletişim Formu** (`#contact-form`) | Formspree formu | Ad, e-posta, telefon, konu, mesaj |

Ek olarak: **AI asistanı** (sağ alt buton + panel) ve üç diyalog — fotoğraf lightbox'ı, sertifika lightbox'ı ve video oynatıcı.

### Navigasyon

```
Ana Sayfa · Eğitim ▾ (Sertifikalar) · Deneyim · Hizmetler · Blog ▾ (YouTube İçerikleri, Fotoğraf Albümü) · Projeler · Yetenekler · Sizden Gelenler · İletişim
```

- 1024 px ve altında hamburger çekmece menüsü; alt başlıklar girintili ve her zaman görünür.
- Açılır menüler masaüstünde hover/odak ile açılır, alt başlığa tıklanınca kapanır; klavyeyle tam gezilebilir.
- Scroll-spy, menüde olmayan ara bölümlerde (Topluluk, Sertifikalar, Galeri, YouTube) en yakın üst başlığı vurgular.

---

## 🤖 AI Asistanı (Gemini)

Sağ alttaki **AI** butonu, `api/chat.js` (Vercel Serverless Function) üzerinden Google Gemini ile konuşur. **Tamamen ücretsizdir:** Google AI Studio'nun ücretsiz katman anahtarı yeterlidir; kredi kartı, npm paketi veya ayrı sunucu gerekmez.

- **Varsayılan model sırası:** `gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` → `gemini-3.8-flash` (ölçülen yanıt süresi ~0,7–1,6 sn; ilk model yanıt veremezse otomatik yedeğe geçer).
- **Bilgi kaynağı:** Sistem talimatı yalnızca sitedeki gerçek bilgilere dayanır (eğitim, güncel deneyim, hizmetler, projeler, yetenekler, sertifikalar, iletişim). Bilinmeyen soruda uydurmaz, e-posta adresini önerir.
- **Güvenlik:** API anahtarı yalnızca sunucuda `GEMINI_API_KEY` ortam değişkeninden okunur, tarayıcıya gitmez. İstek başına en fazla 800 karakter, 8 turluk sohbet geçmişi, IP başına dakikada 12 istek sınırı, 8 sn model zaman aşımı.
- **Ücretsiz yedek:** Anahtar tanımlı değilse, kota dolarsa, ağ hatası olursa ya da site `file://` ile açıldıysa tarayıcıya gömülü yerel bilgi tabanı (14 başlık) anında yanıt verir ve yanıtın altına “Yerel yanıt” yazar.
- **Arayüz:** Karşılama mesajı, 5 öneri çipi, üç noktalı “yazıyor” göstergesi, Enter ile gönderme, ESC ile kapatma ve odağın butona dönmesi.

**Kurulum:** `GEMINI_API_KEY` ortam değişkenini Vercel → Settings → Environment Variables bölümüne ekleyip yeniden yayınlayın. Ayrıntılar: [`Kişisel Portfolyo Sitesi/api/README.md`](Kişisel%20Portfolyo%20Sitesi/api/README.md). Doğrulama: `https://www.berkemertozturk.com.tr/api/chat` → `{"ready":true,"model":"gemini-3.1-flash-lite"}`.

---

## 🛠️ Teknik Yapı

Derleme adımı, paket yöneticisi veya framework yoktur: tarayıcının anladığı saf HTML, CSS ve JavaScript + tek bir Vercel fonksiyonu.

| Katman | Tercih | Not |
|---|---|---|
| Yapı | HTML5 (tek sayfa) | Anlamsal `main`/`section`, `aria-labelledby`, 3 diyalog |
| Stil | CSS3 (özel tasarım sistemi) | CSS değişkenleri, Grid/Flex, `clamp()`, `conic-gradient`, `@property`, `mask-composite` |
| Etkileşim | Vanilla JavaScript (IIFE, ES5 uyumlu) | Tema, menü, scroll-spy, IntersectionObserver reveal, diyaloglar, sohbet — bağımlılık yok |
| AI | `api/chat.js` (Vercel Serverless, Node.js) | Yalnızca yerleşik `fetch`; Gemini REST API |
| Form | Formspree (`POST`) | İletişim formu |
| İkon & font | Boxicons 2.1.4 · Google Fonts | `preconnect` + tek CSS isteği |
| Görseller | YouTube kapakları (`i.ytimg.com`) | Tıklamaya kadar yalnızca kapak indirilir |

### Klasör Yapısı

```text
Kisisel-Portfolyo-Sitesi/
├── README.md
├── LICENSE
├── docs/
│   └── screenshots/                 # README görselleri (tam sayfa, hero, AI asistanı)
└── Kişisel Portfolyo Sitesi/        # Vercel Root Directory
    ├── index.html                   # Tek sayfa: 14 bölüm, 3 diyalog, AI paneli
    ├── style.css                    # Tasarım sistemi, temalar, bileşenler, kırılımlar
    ├── script.js                    # Tema, menü, scroll-spy, lightbox, video, sohbet
    ├── favicon.ico                  # 16/32/48 px gömülü
    ├── Berke_Mert_Ozturk_CV.pdf     # CV butonunun açtığı özgeçmiş
    ├── api/
    │   ├── chat.js                  # /api/chat — Gemini proxy + sistem talimatı + limitler
    │   └── README.md                # AI asistanı kurulum notları
    └── img/                         # 83 görsel: profil, sertifikalar, projeler, albüm, favicon seti
```

### Kullanılan Desenler

- **Reveal animasyonu:** Bölüm başlıkları ve ızgaralar `data-reveal` ile işaretlenir; `IntersectionObserver` görünür olunca `is-visible` ekler. `prefers-reduced-motion` açıkken anında görünür.
- **Diyalog altyapısı:** Galeri, sertifika ve video için tek `createDialog()` fabrikası; `role="dialog"`, `aria-modal`, odak tuzağı, ESC, overlay tıklaması, odağı tetikleyiciye geri verme.
- **Video oynatıcı:** Tıklanan kartın `data-video-id` değerinden `youtube-nocookie.com/embed/<id>?autoplay=1&rel=0` iframe'i üretilir; diyalog kapanınca iframe DOM'dan kaldırılır (oynatma durur). `file://` protokolünde açıklama + “YouTube'da aç” bağlantısı gösterilir.
- **Tema:** `<head>` içindeki küçük script `localStorage`'dan temayı okuyup `data-theme` özniteliğini sayfa boyanmadan yazar; `theme-color` meta etiketi güncellenir.

---

## 💻 Kurulum ve Yerel Geliştirme

Depoyu klonlayın:

```bash
git clone https://github.com/StarLordBerke/Kisisel-Portfolyo-Sitesi.git
cd "Kisisel-Portfolyo-Sitesi/Kişisel Portfolyo Sitesi"
```

Tarayıcıda açmanın iki yolu var:

| Yöntem | Komut | Not |
|---|---|---|
| Yerel sunucu (önerilen) | `python -m http.server 8080` → `http://localhost:8080` | YouTube oynatıcı ve `/api/chat` için gerekli |
| Doğrudan dosya | `index.html` dosyasına çift tıkla | Tüm içerik ve yerel AI yedeği çalışır; YouTube ve gerçek Gemini yanıtı için sunucu gerekir |

AI asistanını yerelde gerçek Gemini ile denemek için (Vercel CLI):

```bash
npm i -g vercel
vercel dev            # api/chat.js fonksiyonunu da çalıştırır
# GEMINI_API_KEY ortam değişkenini .env dosyasına veya kabuk ortamına ekleyin
```

---

## 🚀 Yayınlama (Vercel)

Site statik dosyalardan oluşur; `api/chat.js` Vercel tarafından otomatik olarak `/api/chat` fonksiyonuna dönüştürülür.

1. Vercel → proje → **Settings → General → Root Directory**: `Kişisel Portfolyo Sitesi`
2. **Settings → Environment Variables** → `GEMINI_API_KEY` = Google AI Studio anahtarı (Production + Preview)
3. İsteğe bağlı: `GEMINI_MODEL` ile başka bir model sabitlenebilir
4. **Deployments → Redeploy**

Farklı bir barındırıcıda yalnızca statik site çalışır; AI asistanı bu durumda yerel bilgi tabanıyla yanıt verir.

---

## 📱 Responsive Kırılımlar

| Genişlik | Menü | Hero | Hizmetler | Proje / Blog / Video | Galeri | Sertifika |
|---|---|---|---|---|---|---|
| ≥ 1280 px | Satır içi | 2 sütun | Bento (6 sütun) | 3 sütun | 4 sütun | 5 sütun |
| 1101–1279 px | Satır içi | 2 sütun | Bento (6 sütun) | 3 sütun | 4 sütun | otomatik (210 px min) |
| 1025–1100 px | Satır içi | 2 sütun | Bento (6 sütun) | 3 sütun | 4 sütun | 4 sütun |
| 961–1024 px | Hamburger | 2 sütun | 2 sütun | 2 sütun | 3 sütun | 4 sütun |
| 769–960 px | Hamburger | 1 sütun | 2 sütun | 2 sütun | 3 sütun | otomatik (190 px min) |
| 641–768 px | Hamburger | 1 sütun | 2 sütun | 2 sütun | 2 sütun | 3 sütun |
| 481–640 px | Hamburger | 1 sütun | 1 sütun | 1 sütun | 2 sütun | 2 sütun |
| 341–480 px | Hamburger | 1 sütun (foto üstte) | 1 sütun | 1 sütun | 2 sütun | 2 sütun |
| ≤ 340 px | Hamburger | 1 sütun | 1 sütun | 1 sütun | 2 sütun | 1 sütun |

CSS kırılım noktaları: `min-width: 1600px` ve `max-width: 1100 / 1024 / 960 / 768 / 640 / 480 / 360 / 340 px` + `prefers-reduced-motion`. Tüm genişliklerde yatay taşma yoktur; AI paneli 480 px altında ekran genişliğine yayılır (320 px'te de sığar). Test edilen genişlikler: 320, 360, 390, 480, 640, 768, 960, 1024, 1100, 1280, 1440 px.

---

## ♿ Erişilebilirlik ve Performans Notları

- **Klavye:** “İçeriğe geç” bağlantısı, tüm kartların `<a>` / `<button>` olması, diyaloglarda `Tab` döngüsü, `ESC` ile kapatma, kapanınca odağın geri dönmesi.
- **Ekran okuyucu:** `aria-labelledby` ile bölüm adları, `aria-current` ile aktif menü, `aria-expanded` / `aria-controls` ile menü ve AI butonu, dekoratif ikonlarda `aria-hidden`, form alanlarında `.sr-only` etiketler.
- **Kontrast:** Koyu temada ana metin 19:1, ikincil 9.7:1, soluk metin 5.9:1; açık temada 19:1 / 10:1 / 6.4:1.
- **Hareket azaltma:** `prefers-reduced-motion` açıkken daktilo, reveal, çerçeve parlaması ve yumuşak kaydırma kapanır.
- **Görseller:** Tüm `<img>` etiketlerinde gerçek `width/height`, `loading="lazy"` (hero hariç), `decoding="async"`. Albüm ve sertifika görselleri görünür alana yaklaşınca yüklenir; lightbox, tıklanan görselin büyük hâlini gösterir.
- **Diyalog içi `iframe`:** Yalnızca video tıklandığında oluşturulur; sayfa ilk açılışta hiç iframe yüklemez.

---

## 🔗 Bağlantılar

| | |
|---|---|
| 🌐 Web sitesi | [berkemertozturk.com.tr](https://www.berkemertozturk.com.tr/) |
| 🎨 Portfolyo 2026 (Behance) | [behance.net/gallery/252832797/Portfolyo-2026](https://www.behance.net/gallery/252832797/Portfolyo-2026) |
| 💼 LinkedIn | [linkedin.com/in/starlordberke](https://www.linkedin.com/in/starlordberke/) |
| 💻 GitHub | [github.com/StarLordBerke](https://github.com/StarLordBerke) |
| 🖌️ Behance | [behance.net/StarLordBerke](https://www.behance.net/StarLordBerke) |
| ▶️ YouTube (Siber Mega) | [youtube.com/@sibermega](https://www.youtube.com/@sibermega) |
| 🎮 Twitch | [twitch.tv/gamemegatv](https://www.twitch.tv/gamemegatv) |
| ✍️ Medium | [medium.com/@starlordberke](https://medium.com/@starlordberke) |
| ✉️ E-posta | [berkemertozturk1997@gmail.com](mailto:berkemertozturk1997@gmail.com) |

---

## 📄 Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Ayrıntılar için [`LICENSE`](LICENSE) dosyasına bakın.

<p align="center"><sub>Geliştirici: <b>Berke Mert Öztürk</b> · Türkiye'de ❤️ ve ☕ ile yapıldı</sub></p>
