# AI Asistan (Gemini) — Kurulum

Sitedeki sağ alttaki **AI** butonu, `api/chat.js` sunucusuz fonksiyonu üzerinden Google Gemini ile konuşur.
Tamamen **ücretsiz** çalışır: Google AI Studio'nun ücretsiz katman API anahtarı yeterlidir; kredi kartı, npm paketi veya sunucu gerekmez.

## 1. Ücretsiz Gemini anahtarı al
1. <https://aistudio.google.com/apikey> adresine Google hesabınla giriş yap.
2. **Create API key** ile yeni bir anahtar oluştur ve kopyala.
   (Ücretsiz katmanın günlük istek limiti vardır; bu site için fazlasıyla yeterlidir.)

## 2. Vercel'e ortam değişkeni olarak ekle
Vercel → proje → **Settings → Environment Variables**:
- **Key:** `GEMINI_API_KEY`
- **Value:** kopyaladığın anahtar
- Ortamlar: Production, Preview, Development

İsteğe bağlı: farklı bir model kullanmak için `GEMINI_MODEL` değişkeni eklenebilir
(varsayılan sıra: `gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` → `gemini-3.8-flash`;
en hızlı yanıt için ilk sıradaki tercih edilir).

Ardından **Deployments → Redeploy** ile yeni sürümü yayınla.

> Bu depo `Kisisel-Portfolyo-Sitesi` kök klasöründen yayınlanıyorsa Vercel'de
> **Root Directory** olarak `Kişisel Portfolyo Sitesi` seçili olmalıdır; `api/chat.js`
> otomatik olarak `/api/chat` adresine dönüşür.

## 3. Çalıştığını doğrula
Tarayıcıda `https://www.berkemertozturk.com.tr/api/chat` adresini aç:
`{"ready":true,"model":"gemini-3.1-flash-lite"}` dönerse bot hazırdır.

## Davranış
- API anahtarı yalnızca sunucuda okunur, tarayıcıya gönderilmez.
- İstek başına en fazla 800 karakter, en fazla 8 turluk sohbet geçmişi gönderilir.
- Aynı IP'den dakikada 12 istek sınırı vardır (ücretsiz kotayı korumak için).
- Anahtar tanımlı değilse, kota dolarsa veya ağ hatası olursa bot, sitedeki bilgilerden
  hızlıca yanıt veren **yerel bilgi tabanına** düşer ve yanıtın altında “Yerel yanıt” yazar.
- Site `file://` ile (çift tıklanarak) açıldığında `/api/chat` bulunmayacağı için doğrudan
  yerel bilgi tabanı kullanılır.
