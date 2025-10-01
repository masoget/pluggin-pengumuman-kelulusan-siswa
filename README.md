# Aplikasi Surat Menyurat

Aplikasi berbasis web untuk mengelola surat masuk dan keluar menggunakan Node.js, Express, dan MongoDB dengan Docker.

## Fitur

- Membuat surat baru
- Melihat daftar surat
- Mengupdate informasi surat
- Menghapus surat
- Kategori dan status surat
- API berbasis REST

## Prasyarat

- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Instalasi

1. Clone atau buat proyek ini
2. Masuk ke direktori proyek
3. Jalankan perintah berikut:

```bash
docker-compose up --build
```

Aplikasi akan tersedia di `http://localhost:3000`
MongoDB Express (untuk manajemen database) akan tersedia di `http://localhost:8081`

## Struktur API

- `GET /api/surat` - Mendapatkan semua surat
- `GET /api/surat/:id` - Mendapatkan surat berdasarkan ID
- `POST /api/surat` - Membuat surat baru
- `PUT /api/surat/:id` - Mengupdate surat
- `DELETE /api/surat/:id` - Menghapus surat

## Struktur Data Surat

```javascript
{
  "nomorSurat": "string",
  "tanggal": "date",
  "pengirim": "string",
  "penerima": "string",
  "perihal": "string",
  "kategori": "string",
  "status": "string" // default: 'aktif'
}
```

## Kontribusi

Silakan buat pull request untuk kontribusi pengembangan aplikasi ini.

## Lisensi

MIT