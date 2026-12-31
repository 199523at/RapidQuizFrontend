# Rapid Quiz – Proje Dokümanı

1 Ara 2026 · @Ali TOPRAK

## 1. Proje Özeti

Rapid Quiz, kullanıcının 5 kategoriden birini seçip 20 soruyu her biri için yalnızca 5 saniyede cevapladığı, kayıt gerektirmeyen hızlı bir bilgi yarışması uygulamasıdır. Quiz bitince puan hesaplanır, kullanıcıdan yalnızca adı istenir ve en yüksek 10 puan skor tablosunda gösterilir.

**Kategoriler:** Yazılım · Yapay Zeka · Bilgisayar Mühendisliği · Elektronik Mühendisliği · Fizik

**Hedef kitle:** Teknolojiye ve mühendisliğe ilgi duyan lise/üniversite öğrencileri ve genç profesyoneller (16–30 yaş).

**Platformlar:** Web (Vue.js) ilk sürüm; mobil uygulama (iOS/Android) ikinci aşamada aynı backend API'sini kullanacak.

**Temel kurallar:**

- Kayıt, giriş, kullanıcı hesabı yoktur.
- Her oyunda seçilen kategoriden 20 soru sorulur; her soru ayrı ekranda gösterilir.
- Bir soru cevaplanmadan (veya süresi dolmadan) sonraki soru görülemez; geri dönülemez.
- Her soru için süre 5 saniyedir; süre dolarsa soru yanlış sayılır ve otomatik olarak sonraki soruya geçilir.
- Quiz sonunda puan gösterilir, kullanıcı adını girer ve skor tablosuna kaydedilir.

**Kapsam dışı (v1):** kullanıcı hesapları, sosyal giriş, çok oyunculu mod, soru ekleme arayüzü (sorular Django Admin üzerinden yönetilir), reklam ve ödeme.

## 2. Fonksiyonel Gereksinimler

Oyunun tüm kuralları (süre, puan, soru sırası) sunucuda uygulanır; istemci yalnızca gösterir. Böylece web ve mobil aynı kurallarla çalışır ve hile yapılamaz.

| Kod | Gereksinim | Detay |
| --- | --- | --- |
| FR-01 | Kategori listeleme | Ana ekranda 5 kategori kart olarak listelenir (ad, ikon, kısa açıklama). |
| FR-02 | Oyun başlatma | Kategori seçilince sunucuda bir oyun oturumu açılır; o kategoriden rastgele 20 soru seçilir ve sırası sabitlenir. |
| FR-03 | Tek tek soru gösterimi | Her soru ayrı ekranda, 4 seçenekle gösterilir. İstemci bir sonraki soruyu ancak mevcut soru cevaplandıktan veya süresi dolduktan sonra alabilir. |
| FR-04 | 5 saniye kuralı | Süre, soru istemciye gönderildiği an sunucuda başlar. 5 sn (+ ağ toleransı) içinde gelmeyen cevap "süre doldu" olarak işlenir. |
| FR-05 | Görsel sayaç | Ekranda 5 sn'den geri sayan çubuk/halka gösterilir; son 1,5 sn'de renk uyarıya döner. |
| FR-06 | Cevap geri bildirimi | Cevap sonrası \~600 ms doğru/yanlış göstergesi; ardından otomatik sonraki soru. Doğru şık gösterilmez (soru havuzunun ezberlenmesini zorlaştırır). |
| FR-07 | İlerleme | Üstte "7 / 20" ve ilerleme çubuğu gösterilir. |
| FR-08 | Puanlama | Doğru cevap: 100 puan + hız bonusu (0–50). Yanlış cevap: −5 puan; çok hızlı yanlış cevap (≤ 1,5 sn): −1 puan. Süre dolması: 0 puan. Oyun puanı −100 ile 3.000 arasındadır. |
| FR-09 | Sonuç ekranı | Toplam puan, doğru sayısı, ortalama cevap süresi gösterilir. |
| FR-10 | İsim girişi | Sonuç ekranında kullanıcıdan ad istenir (2–20 karakter). Her oyun için yalnızca bir kez kaydedilebilir. İsim girmeden çıkılırsa skor tabloya eklenmez. |
| FR-11 | Skor tablosu | En yüksek 10 skor gösterilir: sıra, ad, kategori, puan, doğru sayısı. Kullanıcının kendi skoru top 10'daysa vurgulanır; değilse altında "Senin sıran: 37" gösterilir. |
| FR-12 | Kategori filtresi | Skor tablosu "Tümü" ve her kategori için ayrı sekmeyle görüntülenebilir. |
| FR-13 | Tekrar oyna | Sonuç ve skor tablosu ekranlarından aynı veya farklı kategoride yeni oyun başlatılabilir. |
| FR-14 | Oyun terki | Oyun yarıda bırakılırsa (sekme kapatma, uygulamadan çıkma) oturum 10 dk sonra "süresi dolmuş" sayılır; skor oluşmaz. |
| FR-15 | Soru yönetimi | Sorular, şıklar ve kategoriler Django Admin'den eklenir/düzenlenir; JSON/CSV'den toplu içe aktarma komutu bulunur. |

## 3. Fonksiyonel Olmayan Gereksinimler

| Alan | Hedef |
| --- | --- |
| Performans | Soru alma ve cevap gönderme API yanıtı p95 < 150 ms (5 sn kuralının adil olması için kritik). |
| Ölçeklenebilirlik | Aynı anda 500 aktif oyun. Backend durumsuz (stateless); yatay ölçeklenebilir. |
| Uyumluluk | Web: son 2 sürüm Chrome, Safari, Firefox, Edge; mobil tarayıcılar dahil (responsive). |
| Mobil hazırlık | API versiyonlu (`/api/v1/`), cookie/CSRF'ye bağlı değil, OpenAPI şeması yayımlanır. |
| Erişilebilirlik | WCAG 2.1 AA kontrast; klavyeyle oynanabilir (1–4 tuşları); "reduced motion" desteği. |
| Dil | Arayüz Türkçe; metinler i18n dosyalarında tutulur (ileride İngilizce eklenebilir). |
| Güvenilirlik | Sunucu saati tek doğruluk kaynağıdır; tüm zaman damgaları UTC. |
| Gözlemlenebilirlik | Yapılandırılmış (JSON) loglar, hata takibi (ör. Sentry), sağlık kontrolü uç noktası. |
| Gizlilik | Kişisel veri toplanmaz; IP adresi yalnızca hız sınırlama için hash'lenerek tutulur. |

## 4. Sistem Mimarisi

Tek bir Django REST API, web, mobil ve yönetici arayüzüne hizmet verir; oyun kuralları yalnızca `gameplay` uygulamasında çalışır.

```mermaid
flowchart TB
    web["Web İstemcisi<br/>Vue 3.5 + Vite 8 + Pinia 3"]
    mobile["Mobil Uygulama<br/>iOS / Android (Faz 5)"]
    admin["Yönetici<br/>Django Admin"]
    subgraph backend["rapid-quiz-backend · Python 3.15 + Django 6.1 + DRF · durumsuz API"]
        catalog["catalog<br/>Kategori, soru, şık"]
        gameplay["gameplay<br/>Oyun, 5 sn kuralı, puan"]
        leaderboard["leaderboard<br/>İsim kaydı, top 10"]
    end
    db[("PostgreSQL 18<br/>DigitalOcean Managed")]
    web -- "REST /api/v1 · JSON" --> backend
    mobile -- "Aynı uç noktalar + X-Game-Token" --> backend
    admin -- "/admin" --> backend
    backend -- "Django ORM" --> db
```

İstemciler yalnızca gösterim yapar; puan, süre ve soru sırası sunucuda belirlenir. Backend durum tutmadığı (stateless) için birden fazla sunucuya kolayca çoğaltılabilir; tüm oyun durumu PostgreSQL'dedir.

## 5. Teknoloji Yığını ve Repo Yapısı

Backend ve frontend iki ayrı Git reposunda geliştirilir; tek bağlantı noktaları versiyonlu REST API ve onun OpenAPI şemasıdır.

| Katman | Teknoloji ve sürüm | Not |
| --- | --- | --- |
| Backend dili | Python 3.15 (3.15.2) | 9 Ekim 2026'da çıktı; en son kararlı sürüm. |
| Web çatısı | Django 6.1 (en az 6.1.3) | Python 3.15 desteği 6.1.3 ile geldi. LTS değildir: ana destek Nisan 2027'de, uzatılmış destek Aralık 2027'de biter; bir sonraki Django sürümüne geçiş planlanmalı. |
| API | Django REST Framework 3.18.x | 3.17.2 öncesi sürümlerde güvenlik açıkları var. Django 6.1 uyumluluğu kurulumda testlerle doğrulanmalı. |
| API dokümantasyonu | drf-spectacular (son kararlı) | `/api/schema/` (OpenAPI 3), `/api/docs/` (Swagger UI). Mobil ekip istemciyi buradan üretebilir. |
| Veritabanı | PostgreSQL 18 | DigitalOcean Managed PostgreSQL yeni kümelerde v15–v18 sunuyor (varsayılan v18); Kasım 2026'da çıkan v19 henüz yok. Bu yüzden 18'e sabitlendi. |
| Veritabanı sürücüsü | psycopg 3 (son kararlı) |  |
| CORS / ayarlar | django-cors-headers, django-environ | Yalnızca web frontend domain'i CORS'ta izinli; ayarlar `.env` dosyasında. |
| Uygulama sunucusu | Gunicorn + WhiteNoise (son kararlı) | Docker içinde; Django Admin'in statik dosyalarını WhiteNoise sunar. |
| Backend test / kalite | pytest, pytest-django, factory-boy, Ruff | CI'da zorunlu. |
| Frontend çalışma ortamı | Node.js 26 LTS | Ekim 2026'da LTS'e geçti. |
| Frontend çatısı | Vue 3.5 (son yama) + Composition API | Vue 3.6 henüz sürüm adayı (RC) aşamasında; kararlı çıkınca yeni özellikleri isteğe bağlı olduğu için kod değişikliği olmadan yükseltilebilir. |
| Derleme aracı | Vite 8.1 |  |
| Dil | TypeScript 6.0 + vue-tsc | TypeScript 7 yayında ama vue-tsc onunla çalışmıyor. Vue Language Tools v4 (TypeScript 7.1 tabanlı) kararlı olunca 7'ye geçilir. |
| Durum yönetimi | Pinia 3 | Oyun durumu tek store'da. |
| Yönlendirme | Vue Router 5 | Oyun sırasında geri tuşu engellenir. |
| HTTP | Axios (son kararlı) | Merkezi API istemcisi, hata yakalama. |
| Stil | Tailwind CSS 4.3 | v4'te `tailwind.config.js` yok; renk ve yazı token'ları CSS içinde `@theme` bloğuna yazılır. |
| Frontend test | Vitest 5.1, Vue Test Utils, Playwright (son kararlı) | Vitest 5, Node.js 22.12+ ve Vite 6.4+ ister. |
| Altyapı | Docker Compose (`python:3.15-slim`, `postgres:18`), GitHub Actions; yayın ortamı DigitalOcean App Platform + Managed PostgreSQL (bölüm 11) |  |
| Mobil (Faz 5) | Flutter veya React Native — karar açık | Aynı API'yi kullanır. |

Sürümler 1 Aralık 2026 itibarıyla kontrol edildi. `pyproject.toml` ve `package.json` içinde ana ve ara sürüm sabitlenir (ör. `Django~=6.1.3`, `"vue": "~3.5"`); güncellemeler Dependabot veya Renovate ile PR olarak gelir.

### Backend reposu: `rapid-quiz-backend`

```
rapid-quiz-backend/
├── config/                 # settings (base/dev/prod), urls, wsgi
├── apps/
│   ├── catalog/            # Category, Question, Choice + admin + import komutu
│   ├── gameplay/           # GameSession, SessionQuestion, oyun servisleri
│   ├── leaderboard/        # ScoreEntry, top 10 sorguları
│   └── core/               # ortak yardımcılar, hata formatı, throttling
├── fixtures/               # örnek sorular (JSON)
├── tests/
├── docker-compose.yml
├── Dockerfile
├── .dockerignore
├── .do/app.yaml            # DigitalOcean App Platform spec
├── requirements.txt        # pyproject'ten üretilen kilitli bağımlılıklar
├── pyproject.toml
├── .env.example
└── CLAUDE.md
```

### Frontend reposu: `rapid-quiz-frontend`

```
rapid-quiz-frontend/
├── src/
│   ├── api/                # axios istemcisi, endpoint fonksiyonları, tipler
│   ├── stores/             # game.ts (Pinia), leaderboard.ts
│   ├── views/              # HomeView, CountdownView, QuestionView, ResultView, LeaderboardView
│   ├── components/         # CategoryCard, TimerBar, AnswerButton, ProgressBar, ScoreTable
│   ├── composables/        # useCountdown, useKeyboardAnswers
│   ├── styles/             # tokens.css, tailwind girişi
│   ├── i18n/               # tr.json
│   └── router/
├── tests/                  # unit + e2e
├── vite.config.ts
├── .env.example            # VITE_API_BASE_URL
├── .do/app.yaml            # DigitalOcean Static Site spec
└── CLAUDE.md
```

## 6. Veritabanı Tasarımı (PostgreSQL)

Altı tablo yeterlidir: soru kataloğu (`category`, `question`, `choice`), oyun kaydı (`game_session`, `session_question`) ve skor tablosu (`score_entry`). İlişkiler: Category 1—N Question 1—N Choice; GameSession 1—N SessionQuestion (her biri bir Question'a bağlı); GameSession 1—1 ScoreEntry.

### category

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | bigint PK |  |
| slug | varchar(50) unique | `yazilim`, `yapay-zeka`, `bilgisayar-muh`, `elektronik-muh`, `fizik` |
| name | varchar(80) | Görünen ad |
| description | varchar(200) | Kart alt metni |
| icon | varchar(50) | İkon anahtarı (istemci eşler) |
| sort\_order | smallint | Sıralama |
| is\_active | boolean |  |

### question

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | bigint PK |  |
| category\_id | FK → category | index |
| text | text | Soru metni (5 sn'de okunabilir olmalı: en fazla \~120 karakter önerilir) |
| difficulty | smallint (1–3) | İleride dengeli seçim için |
| is\_active | boolean |  |
| created\_at / updated\_at | timestamptz |  |

### choice

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | bigint PK |  |
| question\_id | FK → question |  |
| text | varchar(150) |  |
| is\_correct | boolean | Soru başına tam 1 doğru (model validasyonu + kısmi unique index) |

### game\_session

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | uuid PK | İstemciye dönen oyun kimliği |
| token\_hash | char(64) | Oyun token'ının SHA-256 hash'i (token yalnızca istemcide) |
| category\_id | FK → category |  |
| status | varchar(12) | `in_progress`, `completed`, `expired` |
| current\_index | smallint | 0–19, sıradaki soru |
| score | integer | Toplam puan |
| correct\_count | smallint |  |
| total\_time\_ms | integer | Doğru cevapların toplam süresi (eşitlik bozucu) |
| platform | varchar(10) | `web`, `ios`, `android` |
| ip\_hash | char(64) | Hız sınırlama ve kötüye kullanım tespiti |
| started\_at / completed\_at | timestamptz |  |

### session\_question

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | bigint PK |  |
| session\_id | FK → game\_session |  |
| question\_id | FK → question |  |
| position | smallint | 0–19; unique(session\_id, position) |
| choice\_order | smallint\[\] | Şıkların karıştırılmış sırası |
| served\_at | timestamptz null | Soru istemciye gönderildiği an (süre burada başlar) |
| answered\_at | timestamptz null |  |
| selected\_choice\_id | FK → choice null | Null = süre doldu |
| is\_correct | boolean |  |
| time\_ms | integer | answered\_at − served\_at |
| points | smallint |  |

### score\_entry

| Alan | Tip | Açıklama |
| --- | --- | --- |
| id | bigint PK |  |
| session\_id | FK → game\_session, unique | Oyun başına tek kayıt |
| category\_id | FK → category | Kategori filtresi için |
| player\_name | varchar(20) |  |
| score | integer |  |
| correct\_count | smallint |  |
| total\_time\_ms | integer |  |
| created\_at | timestamptz |  |

**İndeksler:** `score_entry (score DESC, total_time_ms ASC, created_at ASC)` ve `score_entry (category_id, score DESC, total_time_ms ASC)` — top 10 sorguları bu sıralamayı kullanır. `game_session (status, started_at)` süresi dolan oyunları temizleyen görev için.

## 7. API Tasarımı (Web + Mobil Ortak)

Web ve mobil aynı 8 uç noktayı kullanır. Kullanıcı hesabı olmadığı için kimlik doğrulama yerine her oyuna özel bir **oyun token'ı** verilir ve `X-Game-Token` başlığıyla gönderilir. Cookie, oturum veya CSRF kullanılmaz; bu yüzden mobil istemci ek bir şey yapmadan aynı API'yi kullanır.

| Metot | Yol | Token | Açıklama |
| --- | --- | --- | --- |
| GET | `/api/v1/categories/` | — | Aktif kategoriler |
| POST | `/api/v1/games/` | — | Oyun başlatır; 20 soruyu seçer; `game_id` + `game_token` döner |
| POST | `/api/v1/games/{id}/next/` | ✓ | Sıradaki soruyu verir ve süreyi başlatır. Soru zaten verilmiş ve süresi dolmamışsa aynı soruyu kalan süreyle döner (sayfa yenileme süreyi sıfırlamaz). |
| POST | `/api/v1/games/{id}/answer/` | ✓ | Cevabı alır, puanlar; `choice_id: null` = süre doldu |
| GET | `/api/v1/games/{id}/result/` | ✓ | Oyun özeti ve tahmini sıra |
| POST | `/api/v1/games/{id}/score/` | ✓ | İsmi kaydeder, skor tablosuna ekler (tek sefer) |
| GET | `/api/v1/leaderboard/?category=&limit=10` | — | Top 10 (kategori boşsa tümü) |
| GET | `/api/v1/health/` | — | Sağlık kontrolü |

### Örnek akış

```
POST /api/v1/games/
{ "category": "yapay-zeka", "platform": "web" }
→ 201
{ "game_id": "5b1e…", "game_token": "q8Zk…", "total_questions": 20, "time_limit_ms": 5000 }

POST /api/v1/games/5b1e…/next/        (X-Game-Token: q8Zk…)
→ 200
{ "position": 1, "total": 20, "time_limit_ms": 5000, "remaining_ms": 5000,
  "question": { "id": 412, "text": "Transformer mimarisini tanıtan makale hangisidir?" },
  "choices": [ { "id": 1641, "text": "…" }, { "id": 1643, "text": "…" }, { "id": 1640, "text": "…" }, { "id": 1642, "text": "…" } ] }

POST /api/v1/games/5b1e…/answer/
{ "question_id": 412, "choice_id": 1643 }
→ 200
{ "is_correct": true, "timed_out": false, "time_ms": 1830, "points": 131,
  "score": 131, "correct_count": 1, "finished": false }

POST /api/v1/games/5b1e…/score/
{ "player_name": "Ece" }
→ 201
{ "rank": 4, "score": 2245, "in_top10": true }
```

Soru yanıtında `is_correct` alanı asla yer almaz; doğru şık yalnızca sunucuda bilinir.

### Hata formatı

Tüm hatalar aynı gövdeyle döner: `{ "error": { "code": "already_answered", "message": "…" } }`

| HTTP | code | Durum |
| --- | --- | --- |
| 400 | `invalid_name` | İsim kural dışı (uzunluk, karakter, küfür filtresi) |
| 401 | `invalid_token` | Token eksik/yanlış |
| 404 | `game_not_found` |  |
| 409 | `already_answered` | Aynı soruya ikinci cevap |
| 409 | `question_not_served` | `next` çağrılmadan cevap |
| 409 | `game_finished` / `score_already_saved` |  |
| 410 | `game_expired` | Oyun 10 dk'dan uzun süre terk edilmiş |
| 429 | `rate_limited` | Hız sınırı aşıldı |

### Mobil uyumluluk kuralları

- URL'de versiyon (`/api/v1/`): mobil uygulamalar mağazada eski sürümde kalabileceği için kırıcı değişiklikler `/api/v2/` ile yapılır.
- Yalnızca JSON; zaman damgaları ISO 8601 UTC; süreler milisaniye tam sayı.
- İstemci platformu `platform` alanıyla bildirilir (`web`, `ios`, `android`) — istatistik için.
- OpenAPI şeması (`/api/schema/`) mobil ve web istemcilerinin tiplerini otomatik üretmek için kullanılır.
- CORS yalnızca web için gereklidir; mobil istemciler CORS'tan etkilenmez.

## 8. Oyun Akışı, Zamanlayıcı ve Puanlama

Süre, soru sunucudan istemciye gönderildiği anda başlar ve cevabın sunucuya ulaştığı anda biter; istemcideki sayaç yalnızca görseldir.

```mermaid
flowchart LR
    A["Kategori seç<br/>POST /games"] --> B["3-2-1 geri sayım<br/>süre başlamaz"]
    B --> C["Soruyu göster<br/>POST /next · 5 sn başlar"]
    C --> D["Cevap ver<br/>POST /answer"]
    D --> E["Sunucu puanlar<br/>Doğru: 100 + bonus<br/>Yanlış −5 · hızlı −1 · süre doldu 0"]
    E --> F{"20. soru mu?"}
    F -- "hayır" --> C
    F -- "evet" --> G["Sonuç ekranı<br/>GET /result"]
    G --> H["İsim gir<br/>POST /score"]
    H --> I["Skor tablosu<br/>GET /leaderboard · Top 10"]
```

Soru → cevap → puan döngüsü 20 kez çalışır; isim girilmeden çıkılırsa skor tabloya eklenmez.

### Zamanlayıcı kuralları

- `next` çağrısında `served_at` kaydedilir.
- Cevap geçerlidir: `answered_at − served_at ≤ 5.000 ms + 700 ms` ağ toleransı. Puanlamada kullanılan süre en fazla 5.000 ms'ye kırpılır.
- İstemci sayacı 0'a ulaşınca `choice_id: null` gönderilir; soru "süre doldu" (0 puan) işlenir.
- İstemci hiç cevap göndermezse (bağlantı koptu), bir sonraki `next` çağrısında süresi geçmiş soru otomatik "süre doldu" sayılır.
- Sayfa yenilenirse `next` aynı soruyu `remaining_ms` ile döner; süre sıfırlanmaz.
- 10 dakika hareketsiz kalan oyun `expired` olur; skor kaydedilemez.

### Puan formülü

Doğru cevap için (t = cevap süresi, ms):

```latex
P = 100 + \left\lfloor 50 \cdot \frac{5000 - t}{5000} \right\rfloor
```

| Durum | Puan |
| --- | --- |
| Doğru cevap | 100 + hız bonusu (0–50) |
| Yanlış cevap (1.500 ms'den sonra) | −5 |
| Çok hızlı yanlış cevap (≤ 1.500 ms) | −1 |
| Süre doldu (cevap yok) | 0 |

Örnekler: 1.830 ms'de doğru = 131 puan; 900 ms'de yanlış = −1; 3.200 ms'de yanlış = −5. Bir oyunda puan en fazla 3.000, en az −100 olabilir.

Ceza ve eşik değerleri `settings.py` içinde sabit olarak tutulur (`WRONG_PENALTY = -5`, `FAST_WRONG_PENALTY = -1`, `FAST_WRONG_THRESHOLD_MS = 1500`); böylece testlerle birlikte tek yerden değiştirilebilir.

### Sıralama

Skor tablosu sırası: puan (büyükten küçüğe) → doğru cevapların toplam süresi (kısadan uzuna) → kayıt zamanı (erken olan önde). Kullanıcının sırası, kendisinden daha iyi olan kayıt sayısı + 1 olarak hesaplanır.

## 9. Ekranlar ve UI/UX Tasarım Rehberi

Tasarım dili: koyu tema öncelikli, sade, tek vurgu renkli, büyük tipografi ve hızlı mikro animasyonlar. Gençlere hitap eden ama "çok renkli" olmayan, oyun hissini renkten değil hareketten ve tipografiden alan bir arayüz hedeflenir.

### Ekranlar

| Ekran | İçerik | Notlar |
| --- | --- | --- |
| Ana sayfa | Logo, slogan ("20 soru. 5 saniye. Tek şans."), 5 kategori kartı, "Skor Tablosu" bağlantısı | Mobilde 1–2 sütun, masaüstünde 3 sütun grid |
| Hazırlık | Kategori adı, 3 satırlık kural özeti, 3-2-1 geri sayım | Geri sayım bitince `next` çağrılır; 5 sn bu ekranda başlamaz |
| Soru | Üstte "7 / 20" + ilerleme çubuğu, tam genişlikte süre çubuğu, büyük soru metni, 4 cevap butonu (1–4 tuşları) | Geri tuşu ve sayfadan çıkış uyarısı; cevap sonrası \~600 ms yeşil/kırmızı parlama |
| Sonuç | Sayı sayarak artan toplam puan, doğru sayısı (x/20), ortalama süre, isim alanı + "Kaydet" | "Tekrar Oyna" ve "Kategori Değiştir" butonları |
| Skor Tablosu | "Tümü" + 5 kategori sekmesi; sıra, ad, kategori etiketi, puan | İlk 3 sıra ince vurgu çizgisiyle; kullanıcının satırı vurgulu |

### Renk paleti (tasarım token'ları)

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--bg` | #0E0F13 | Sayfa arka planı |
| `--surface` | #181A20 | Kartlar, butonlar |
| `--surface-hover` | #22252D | Hover / basılı durum |
| `--border` | #2C2F38 | 1 px kenarlıklar |
| `--text` | #F5F5F7 | Ana metin |
| `--text-muted` | #9CA0AB | İkincil metin |
| `--accent` | #8B7CFF | Tek vurgu rengi: birincil buton, süre çubuğu, seçili sekme |
| `--success` | #34D399 | Yalnızca doğru cevap geri bildirimi |
| `--danger` | #F87171 | Yanlış cevap ve son 1,5 sn süre çubuğu |

Kategoriler renkle değil ikonla ayrıştırılır. Açık tema v1'de opsiyoneldir; token'lar sayesinde sonradan eklenebilir.

### Tipografi, boşluk ve hareket

- **Yazı tipleri:** Başlık ve sayılar için Space Grotesk, gövde için Inter. Soru metni mobilde 22 px, masaüstünde 28 px.
- **Boşluk:** 4 px tabanlı ızgara; kart iç boşluğu 20–24 px.
- **Köşe yarıçapı:** kartlar 16 px, butonlar 12 px.
- **Dokunma hedefi:** cevap butonları en az 56 px yüksekliğinde, tam genişlik.
- **Hareket:** geçişler 150–250 ms; süre çubuğu 5 sn boyunca doğrusal (linear) daralır; soru geçişinde kısa kayma (slide) efekti. `prefers-reduced-motion` açıkken animasyonlar kapatılır.
- **Mobil uyum:** Web arayüzü mobil-öncelikli tasarlanır; böylece ekran düzenleri mobil uygulamaya doğrudan taşınabilir.

## 10. Güvenlik, Hile Önleme ve Test

Kayıt olmadığı için en büyük risk skor tablosunun manipüle edilmesidir; bu yüzden puanı etkileyen her karar sunucuda verilir.

### Hile önleme ve güvenlik

| Risk | Önlem |
| --- | --- |
| Doğru cevabı ağ trafiğinden okuma | Soru yanıtında `is_correct` yoktur; şık kimlikleri karıştırılmış sırada gelir. |
| Süreyi istemcide uzatma | Süre sunucuda `served_at` — `answered_at` farkıyla ölçülür; istemci sayaç yalnızca görseldir. |
| Sonraki soruyu önceden çekme | `next` yalnızca mevcut soru cevaplandıysa veya süresi dolduysa yeni soru verir. |
| Sahte puan gönderme | İstemci puan göndermez; `score` uç noktası yalnızca isim alır, puan oturumdan okunur. |
| Başkasının oyununa müdahale | Her oyunun ayrı 32 baytlık rastgele token'ı vardır; veritabanında yalnızca hash'i tutulur. |
| Bot ile seri oyun / spam | DRF throttling: IP başına dakikada 10 oyun başlatma, 120 cevap, 5 skor kaydı. |
| Uygunsuz isim | 2–20 karakter, harf/rakam/boşluk/`_-.`; Türkçe ve İngilizce küfür filtresi; HTML kaçışı (Vue varsayılan olarak yapar). |
| Yarış koşulu (çift cevap) | Cevap işlemi `select_for_update` ile satır kilidi altında ve tek transaction içinde yapılır. |
| Genel | Prod'da `DEBUG=False`, HTTPS zorunlu, `SECRET_KEY` ortam değişkeninde, Django Admin farklı bir URL'de ve güçlü parola ile. |

### Test stratejisi

| Seviye | Araç | Kapsam |
| --- | --- | --- |
| Backend birim | pytest-django | Puan formülu, zaman toleransları, isim validasyonu, sıralama/eşitlik bozma |
| Backend API | DRF APIClient | Tüm uç noktalar, tüm hata kodları, token kontrolü; zaman testleri için `freezegun`/`time-machine` |
| Frontend birim | Vitest + Vue Test Utils | TimerBar, AnswerButton, game store durum geçişleri |
| Uçtan uca | Playwright | Tam oyun (20 soru), süre dolması, isim kaydetme, skor tablosunda görünme |
| Yük | k6 veya Locust | 500 eşzamanlı oyunda p95 < 150 ms |

Hedef: backend kapsama oranı ≥ %85; puanlama ve zaman mantığı için %100. CI (GitHub Actions) her PR'da lint + test çalıştırır.

## 11. Dağıtım (DigitalOcean App Platform)

Frontend, DigitalOcean App Platform'da CDN üzerinden sunulan bir **Static Site**; backend, Dockerfile ile derlenen bir **Web Service** olarak iki ayrı App'te çalışır. Veritabanı, backend ile aynı bölgedeki (Frankfurt) **Managed PostgreSQL 18** kümesidir.

```mermaid
flowchart TB
    browser["Web tarayıcı"]
    mobile["Mobil uygulama (Faz 5)"]
    static["Static Site (Global CDN)<br/>rapid-quiz-web · rapidquiz.app"]
    subgraph fra1["DigitalOcean · Frankfurt (fra1)"]
        api["Web Service · Docker + Gunicorn<br/>rapid-quiz-api · api.rapidquiz.app"]
        job["PRE_DEPLOY job<br/>migrate --noinput"]
        db[("Managed PostgreSQL 18")]
    end
    browser -- "HTML · JS · CSS" --> static
    browser -- "/api/v1 · JSON" --> api
    mobile -- "/api/v1" --> api
    api -- "ORM · SSL" --> db
    job --> db
```

Web tarayıcı sayfayı CDN'den alır, oyun verisi için ise doğrudan API'ye gider; veritabanına yalnızca API ve migrate job'ı erişir.

| Bileşen | DigitalOcean kaynağı | Kaynak repo | Adres (örnek) |
| --- | --- | --- | --- |
| Frontend | App Platform Static Site (`rapid-quiz-web`) | `rapid-quiz-frontend` | `rapidquiz.app` |
| Backend API | App Platform Web Service, Dockerfile ile (`rapid-quiz-api`) | `rapid-quiz-backend` | `api.rapidquiz.app` |
| Migration | App Platform PRE\_DEPLOY job (`migrate`) | `rapid-quiz-backend` | — |
| Veritabanı | Managed PostgreSQL 18, Frankfurt (fra1) | — | Yalnızca backend erişir |

`rapidquiz.app` örnek alan adıdır. Static site'lar için bölge seçilemez, dosyalar DigitalOcean'un global CDN'inden sunulur. Backend ve veritabanı, Türkiye'deki kullanıcılara yakın olsun diye Frankfurt'tadır. Mobil uygulama da aynı `api.rapidquiz.app` adresini kullanır.

**Sürüm notu:** DigitalOcean Managed PostgreSQL yeni kümelerde v15–v18 sunuyor (varsayılan v18); PostgreSQL 19 henüz yok. Proje bu yüzden PostgreSQL 18'e sabitlendi; yerel Docker ortamı da aynı sürümü kullanır.

### Backend: Dockerfile

```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.15-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PORT=8080

WORKDIR /app

# Bağımlılıklar ayrı katmanda: yalnızca kod değişince yeniden kurulmaz
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

# Django Admin statik dosyaları derleme sırasında toplanır.
# Gerçek gizli değerler derlemede yoktur; aşağıdakiler yalnızca bu adım içindir.
RUN DJANGO_SETTINGS_MODULE=config.settings.prod \
    DJANGO_SECRET_KEY=build-only \
    DATABASE_URL=sqlite:////tmp/build.db \
    python manage.py collectstatic --noinput

# Root olmayan kullanıcıyla çalış
RUN useradd --create-home --uid 1000 app && chown -R app /app
USER app

EXPOSE 8080
CMD ["sh", "-c", "gunicorn config.wsgi:application --bind 0.0.0.0:${PORT} --workers ${WEB_CONCURRENCY:-2} --timeout 30 --access-logfile - --error-logfile -"]
```

- Dockerfile kullanıldığında App Platform `DATABASE_URL` gibi bağlanabilir (bindable) değişkenleri yalnızca çalışma zamanında verir. Bu yüzden `collectstatic` derlemede sahte değerlerle çalışır, `migrate` ise ayrı bir PRE\_DEPLOY job'da yapılır.
- Gunicorn `0.0.0.0:8080`'de dinler; App Platform'un varsayılan HTTP portu 8080'dir.
- Ayrı bir nginx yoktur: Django Admin'in CSS/JS dosyalarını WhiteNoise sunar.
- `psycopg[binary]` kullanılır. Bir bağımlılığın Python 3.15 paketi henüz yoksa imaj geçici olarak `python:3.14-slim` ile derlenir.

### Backend: .dockerignore

```
.git
.github
.venv
__pycache__/
*.pyc
.env
.env.*
!.env.example
staticfiles/
.pytest_cache/
.ruff_cache/
```

### Yerel geliştirme: docker-compose.yml

```yaml
services:
  db:
    image: postgres:18
    environment:
      POSTGRES_DB: rapidquiz
      POSTGRES_USER: rapidquiz
      POSTGRES_PASSWORD: rapidquiz
    ports: ["5432:5432"]
    volumes:
      - pgdata:/var/lib/postgresql   # PostgreSQL 18 imajı veriyi bu klasörün altında tutar
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U rapidquiz"]
      interval: 5s
      retries: 10

  api:
    build: .
    command: python manage.py runserver 0.0.0.0:8080
    env_file: .env
    environment:
      DJANGO_SETTINGS_MODULE: config.settings.dev
      DATABASE_URL: postgres://rapidquiz:rapidquiz@db:5432/rapidquiz
    ports: ["8080:8080"]
    volumes: [".:/app"]
    depends_on:
      db:
        condition: service_healthy

volumes:
  pgdata:
```

### Backend App Spec: `rapid-quiz-backend/.do/app.yaml`

```yaml
name: rapid-quiz-api
region: fra

# Uygulama düzeyindeki değişkenler hem servise hem migrate job'ına uygulanır
envs:
  - key: DJANGO_SETTINGS_MODULE
    value: config.settings.prod
  - key: DATABASE_URL
    scope: RUN_TIME
    value: ${db.DATABASE_URL}
  - key: DJANGO_SECRET_KEY
    scope: RUN_TIME
    type: SECRET
    value: "<panelden şifreli olarak girilir>"
  - key: DJANGO_ALLOWED_HOSTS
    value: api.rapidquiz.app,${APP_DOMAIN}
  - key: CSRF_TRUSTED_ORIGINS
    value: https://api.rapidquiz.app
  - key: CORS_ALLOWED_ORIGINS
    value: https://rapidquiz.app,https://www.rapidquiz.app
  - key: ADMIN_URL
    scope: RUN_TIME
    type: SECRET
    value: "<tahmin-edilemez-bir-yol>/"

services:
  - name: api
    github:
      repo: <github-kullanici>/rapid-quiz-backend
      branch: main
      deploy_on_push: true
    dockerfile_path: Dockerfile
    http_port: 8080
    instance_count: 1
    instance_size_slug: apps-s-1vcpu-1gb
    health_check:
      http_path: /api/v1/health/

jobs:
  - name: migrate
    kind: PRE_DEPLOY
    github:
      repo: <github-kullanici>/rapid-quiz-backend
      branch: main
    dockerfile_path: Dockerfile
    run_command: python manage.py migrate --noinput
    instance_size_slug: apps-s-1vcpu-0.5gb

databases:
  - name: db
    engine: PG
    version: "18"
    production: true
    cluster_name: rapid-quiz-db
    db_name: rapidquiz
    db_user: rapidquiz

domains:
  - domain: api.rapidquiz.app
    type: PRIMARY
```

- `production: true` için PostgreSQL 18 kümesi (`rapid-quiz-db`, fra1) önceden panelden oluşturulur; App Platform ona bağlanır. Kümenin "Trusted Sources" ayarına yalnızca bu App eklenir.
- Gizli değerler (`DJANGO_SECRET_KEY`, `ADMIN_URL`) repoya yazılmaz; panelde "Encrypt" seçilerek girilir.
- PRE\_DEPLOY job yeni sürüm trafiğe alınmadan önce çalışır. Bu sırada eski sürüm hâlâ yayında olduğu için migration'lar geriye uyumlu yazılır (ör. sütun silme iki deploy'a bölünür).

### Frontend App Spec: `rapid-quiz-frontend/.do/app.yaml`

```yaml
name: rapid-quiz-web

static_sites:
  - name: web
    github:
      repo: <github-kullanici>/rapid-quiz-frontend
      branch: main
      deploy_on_push: true
    environment_slug: node-js
    build_command: npm ci && npm run build
    output_dir: dist
    catchall_document: index.html
    envs:
      - key: VITE_API_BASE_URL
        scope: BUILD_TIME
        value: https://api.rapidquiz.app/api/v1

domains:
  - domain: rapidquiz.app
    type: PRIMARY
  - domain: www.rapidquiz.app
    type: ALIAS
```

- `catchall_document: index.html`, bulunamayan her yolu `index.html`'e 200 koduyla yönlendirir. Vue Router geçmiş (history) modunda `/leaderboard` gibi bir adres doğrudan açıldığında veya sayfa yenilendiğinde 404 alınmaz.
- `VITE_` ile başlayan değişkenler derleme sırasında koda gömülür; bu yüzden `BUILD_TIME` kapsamındadır. Gizli bilgi buraya konmaz.
- Node sürümü `package.json` içinde `"engines": { "node": "26.x" }` ile belirtilir. App Platform'un derleme ortamı Node 26'yı henüz sunmuyorsa derleme için 24 LTS kullanılır; çıktı statik olduğu için çalışma anına etkisi yoktur.

### Üretim ayarları (`config/settings/prod.py`)

- [ ] `DEBUG = False`; `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS` ve `CORS_ALLOWED_ORIGINS` ortam değişkenlerinden okunur.
- [ ] `SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")`: HTTPS'i DigitalOcean sonlandırır, Django bunu başlıktan anlar.
- [ ] `DATABASES` `DATABASE_URL`'den okunur; SSL zorunlu, `CONN_MAX_AGE = 60`, `CONN_HEALTH_CHECKS = True`.
- [ ] Bağlantı sınırı: 1 GiB'lik veritabanı planında 22 bağlantı vardır. Instance sayısı × Gunicorn worker sayısı bunu aşmamalı; ölçeklenirken DigitalOcean connection pool kullanılır.
- [ ] DRF `NUM_PROXIES` load balancer'a göre ayarlanır. Yanlış ayarda hız sınırlama ve `ip_hash` tüm kullanıcıları tek IP olarak görür; ilk deploy'da doğrulanır.
- [ ] Health check isteği `ALLOWED_HOSTS`'a takılırsa (400), `/api/v1/health/` host kontrolünden önce yanıt veren küçük bir middleware ile muaf tutulur; ilk deploy'da kontrol edilir.
- [ ] Admin `ADMIN_URL` değişkenindeki yolda yayınlanır; varsayılan `/admin/` kullanılmaz.
- [ ] Loglar stdout'a JSON olarak yazılır; App Platform'un Runtime Logs ekranında görünür.

### Dağıtım akışı

1. PR açılır → GitHub Actions lint, test ve `doctl apps spec validate .do/app.yaml` çalıştırır.
2. PR `main`'e birleşir → App Platform otomatik derlemeyi başlatır (`deploy_on_push`).
3. Backend: Docker imajı derlenir → PRE\_DEPLOY `migrate` çalışır → yeni sürüm health check'i geçince trafiğe alınır.
4. Frontend: `npm ci && npm run build` çalışır → `dist/` CDN'e yayınlanır.
5. Sorun çıkarsa App Platform panelinden önceki deploy'a geri dönülür. Geri dönüş veritabanı migration'larını geri almaz; bu yüzden migration'lar geriye uyumlu tutulur.

Süresi dolan oyunlar v1'de istek anında kontrol edilir. İleride gerekirse App Platform'un zamanlanmış (cron) job özelliğiyle periyodik temizlik komutu eklenebilir.

## 12. Geliştirme Yol Haritası ve Claude Code ile Çalışma

Geliştirme 6 fazda ilerler; her faz bir sonrakine başlamadan önce testleri geçmiş ve çalışır durumda olmalıdır. Backend API'si frontend'den önce tamamlanır, çünkü hem web hem mobil ona bağlıdır.

### Fazlar

1. **Faz 0 — Kurulum:** iki repo, Docker Compose (Django + PostgreSQL), Vite projesi, Ruff/ESLint, GitHub Actions, her repoya `CLAUDE.md`. *Bitiş:* `docker compose up` ile boş API ve boş Vue sayfası açılır.
2. **Faz 1 — Katalog:** `catalog` uygulaması, modeller, Django Admin, JSON içe aktarma komutu, 5 kategori × en az 30 soru. *Bitiş:* `GET /categories/` çalışır, sorular admin'de görünür.
3. **Faz 2 — Oyun motoru:** `gameplay` uygulaması, oyun başlatma, `next`, `answer`, `result`, puanlama ve zaman kuralları, throttling. *Bitiş:* tüm oyun bir API testçisiyle (ör. HTTPie) oynanır; puan/zaman testleri %100.
4. **Faz 3 — Skor tablosu:** `leaderboard` uygulaması, isim kaydetme, top 10, sıra hesaplama, OpenAPI şeması. *Bitiş:* şema yayında, API dondurulur (v1).
5. **Faz 4 — Web arayüzü:** tasarım token'ları, 5 ekran, game store, sayaç, klavye desteği, Playwright testleri. *Bitiş:* tam oyun tarayıcıda mobil ve masaüstü görünümde oynanır.
6. **Faz 5 — Yayın ve mobil:** DigitalOcean App Platform'a dağıtım (bölüm 11), alan adı ve HTTPS, loglama, yük testi; ardından mobil uygulama aynı API ile geliştirilir.

### Claude Code ile çalışma önerileri

- **Bu dokümanı kaynak olarak verin:** Dokümanı Markdown olarak dışa aktarıp her iki repoya `docs/PROJECT.md` olarak ekleyin; `CLAUDE.md` bu dosyaya referans versin.
- **Her repoya `CLAUDE.md` yazın:** proje özeti, çalıştırma/test komutları, klasör yapısı, kod kuralları (ör. "Puan ve süre mantığı yalnızca `gameplay/services.py` içinde", "Frontend asla puan hesaplamaz").
- **Küçük adımlarla ilerleyin:** her fazı 2–4 göreve bölün; her görevde önce plan isteyin, onaylayın, sonra kodlattırın.
- **Önce test:** puanlama ve 5 sn kuralı için testleri önce yazdırın, sonra kodu testleri geçecek şekilde yazdırın.
- **API sözleşmesini sabitleyin:** frontend çalışmasına başlarken `/api/schema/` çıktısını frontend reposuna koyup tipleri buradan ürettirin.

**Örnek ilk komut (backend):**

```
docs/PROJECT.md dosyasını oku. Faz 0 ve Faz 1'i planla: Python 3.15 + Django 6.1 + DRF 3.18 + PostgreSQL 18
ile rapid-quiz-backend projesini Docker Compose ile kur, catalog uygulamasını ve
modellerini (Category, Question, Choice) oluştur, admin'i yapılandır ve JSON'dan
soru içe aktaran bir management command yaz. Kodlamadan önce planı göster.
```

## 13. Varsayımlar ve Açık Sorular

Aşağıdaki noktalar için makul bir varsayımla ilerlendi; geliştirmeye başlamadan önce onaylanmalı veya değiştirilmelidir.

- [ ] **Soru havuzu:** Her kategoride tam 20 soru mu var, yoksa daha büyük bir havuzdan her oyunda rastgele 20 mi seçilecek? *Varsayım:* kategori başına en az 30 (ideal 50+) soruluk havuz, her oyunda rastgele 20.
- [ ] **Skor tablosu kapsamı:** Top 10 tek bir genel liste mi, kategori bazlı mı? *Varsayım:* ikisi de; varsayılan sekme "Tümü".
- [ ] **Puan formülü:** Yanlış cevap −5, çok hızlı yanlış −1 olarak uygulandı. Netleşmesi gereken: "çok hızlı" eşiği kaç ms olsun ve süre dolması 0 mı yoksa −5 mi sayılsın? Varsayım: 1.500 ms ve 0 puan.
- [ ] **Doğru şıkkı gösterme:** Yanlış cevaptan sonra doğru şık gösterilsin mi? *Varsayım:* hayır (soruların ezberlenmesini zorlaştırmak için).
- [ ] **İsim tekrarı:** Aynı isim tabloda birden fazla kez yer alabilir mi? *Varsayım:* evet (hesap olmadığı için isimler eşsiz değil).
- [ ] **Skor tablosu sıfırlama:** Tüm zamanlar mı, haftalık/aylık mı? *Varsayım:* tüm zamanlar; `created_at` sayesinde haftalık tablo sonradan eklenebilir.
- [ ] **Mobil teknoloji:** Flutter mı React Native mi (veya native)? API her ikisine de uygundur.
- [ ] **Soru içeriği:** 5 kategori × en az 30 soruyu kim hazırlayacak ve kim doğrulayacak?
- [ ] **Barındırma:** DigitalOcean App Platform olarak belirlendi (frontend Static Site, backend Docker'lı Web Service, Managed PostgreSQL 18). Netleşmesi gereken: alan adı ve plan boyutları.
