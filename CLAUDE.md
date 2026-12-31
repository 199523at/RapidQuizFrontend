# Rapid Quiz - Frontend

Vue 3 + TypeScript web arayuzu. Kaynak: `docs/PROJECT.md`. Backend: `../RapidQuizBackend`.

## Komutlar
`npm run dev` (5173), `npm test`, `npm run lint`, `npm run build`, `npm run test:e2e`

Backend 8000 portunda calismali (`docker compose up -d`). E2E testleri yerel Edge ile calisir, CI'da calismaz; test skorlari "E2E " adiyla veritabaninda kalir.

## Kurallar
- Tasarim renkli ve oyunsu (dokumandaki tek vurgu renkli sade tema yerine, kullanici istegi); renkler `src/theme.ts` icinde.
- Cevap suresi 10 sn (dokuman 5 sn); deger sunucudan gelir, metinlerdeki sayi tr.json'da.
- Frontend asla puan ya da sure hesabi yapmaz; sunucunun dedigini gosterir.
- Metinler `src/i18n/tr.json` icinde; renk token'lari `src/styles/tokens.css` `@theme` blogunda.
- Node 24 kullaniliyor (dokuman 26 diyor).
