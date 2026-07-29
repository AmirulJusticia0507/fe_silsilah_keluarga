# Frontend Silsilah Keluarga

Aplikasi web untuk manajemen silsilah keluarga menggunakan **Next.js 14 + TypeScript + Tailwind CSS**.

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom design tokens)
- **Axios** — HTTP client terintegrasi dengan backend Go
- **React Hot Toast** — notifikasi
- **js-cookie** — manajemen token JWT
- **Lucide React** — ikon

---

## Demo

Gunakan akun berikut untuk mencoba aplikasi:

| Field    | Value              |
|----------|--------------------|
| Email    | `demo@example.com` |
| Password | `password123`      |

> Backend sudah di-seed dengan data keluarga demo (10 anggota + relasi).

---

## Cara Setup

### 1. Install dependencies
```bash
cd fe_silsilah_keluarga
npm install
```

### 2. Konfigurasi environment
Sesuaikan `.env.local` jika port backend berbeda:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

### 3. Pastikan backend berjalan
```bash
# Di folder be_silsilah_keluarga
go run cmd/main.go
```

### 4. Jalankan frontend
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

---

## Struktur Project

```
fe_silsilah_keluarga/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── login/page.tsx         # Halaman login
│   │   │   └── register/page.tsx      # Halaman daftar
│   │   ├── families/
│   │   │   ├── layout.tsx             # Layout dengan sidebar (protected)
│   │   │   ├── page.tsx               # Daftar semua family
│   │   │   └── [id]/
│   │   │       ├── page.tsx           # Detail family (anggota, pernikahan, relasi)
│   │   │       └── tree/page.tsx      # Visualisasi pohon silsilah
│   │   ├── layout.tsx                 # Root layout
│   │   └── globals.css                # Tailwind + Google Fonts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx           # Protected layout wrapper
│   │   │   └── Sidebar.tsx            # Navigasi sidebar
│   │   ├── ui/
│   │   │   ├── Avatar.tsx             # Foto/inisial profil
│   │   │   ├── Modal.tsx              # Dialog modal reusable
│   │   │   └── EmptyState.tsx         # Tampilan kosong
│   │   ├── family/
│   │   │   ├── FamilyCard.tsx         # Kartu family di daftar
│   │   │   └── FamilyForm.tsx         # Form buat/edit family
│   │   ├── person/
│   │   │   ├── PersonCard.tsx         # Kartu anggota keluarga
│   │   │   └── PersonForm.tsx         # Form tambah/edit anggota
│   │   └── tree/
│   │       ├── FamilyTreeView.tsx     # Visualisasi SVG pohon silsilah
│   │       └── RelationshipForm.tsx   # Form relasi pernikahan / ortu-anak
│   ├── hooks/
│   │   └── useAuth.ts                 # Hook autentikasi
│   ├── lib/
│   │   ├── api.ts                     # Axios instance + interceptor JWT
│   │   ├── auth.ts                    # Fungsi login/logout/cookie
│   │   └── utils.ts                   # Format tanggal, inisial, dll
│   └── types/
│       └── index.ts                   # Semua TypeScript types
└── .env.local                         # Konfigurasi API URL
```

---

## Fitur

| Fitur | Status |
|-------|--------|
| Halaman login & register | ✅ |
| Autentikasi JWT otomatis | ✅ |
| CRUD Family | ✅ |
| CRUD Anggota Keluarga | ✅ |
| Upload foto anggota | ✅ |
| Catat pernikahan | ✅ |
| Relasi orang tua-anak | ✅ |
| Visualisasi pohon silsilah SVG | ✅ |
| Klik node untuk detail | ✅ |
| Zoom in/out pohon | ✅ |
| Responsive (mobile) | ✅ |

---

## Desain

Tema **kertas tua & kayu** — hangat, organik, timeless.

- **Warna:** `#1A1208` (tinta) · `#F5EDD8` (kertas) · `#8B5E3C` (kayu) · `#C9A96E` (emas) · `#4A7C59` (daun)
- **Font:** Playfair Display (judul) + Inter (body)
- **Signature:** Pohon silsilah SVG dengan garis emas melengkung antar generasi
