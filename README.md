# MASS Laundry — Website Showcase

Situs pemasaran Bahasa Indonesia untuk **MASS Laundry Sekip** (Palembang): layanan, harga, WhatsApp, Google Maps, dan Instagram.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Mengedit konten

Semua teks bisnis ada di **satu file**:

[`src/content/site.ts`](src/content/site.ts)

| Field | Keterangan |
|-------|------------|
| `whatsapp` | Nomor internasional tanpa `+` (saat ini `6281995115759`) |
| `address` / `hours` | Alamat & jam tutup |
| `kiloan` / `satuan` | Pricelist |
| `mapsUrl` / `mapsEmbedUrl` | Link & embed Google Maps |

## Build & deploy

```bash
npm run build
npm start
```

Deploy ke [Vercel](https://vercel.com): import repo ini, framework Next.js terdeteksi otomatis.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Font: Fraunces + Plus Jakarta Sans + JetBrains Mono
