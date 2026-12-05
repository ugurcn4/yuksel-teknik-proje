# Yüksel Teknik Proje — Web Sitesi

İnşaat / mühendislik firması için Next.js tabanlı kurumsal web sitesi.

## Gereksinimler

- Node.js 24 LTS (önerilen)
- npm

## Kurulum

```bash
npm install
```

Ortam değişkenleri gerektiğinde `.env.local` dosyası oluşturun (repoda yer almaz).

## Geliştirme

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000).

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi |
| `npm run start` | Üretim sunucusu |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript kontrolü |
| `npm run lint:design` | Tasarım sistemi linter |

## Tasarım sistemi

Görsel kurallar ve bileşenler için `DESIGN.md` dosyasına bakın.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, Lucide.