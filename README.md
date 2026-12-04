# Clarissa Aydin Portfolio

Portofolio statis untuk menampilkan proyek web, mobile, data, dan AI milik Clarissa Aydin Rahmazea.

## Menjalankan secara lokal

Karena proyek ini menggunakan HTML, CSS, dan JavaScript murni, buka `index.html` langsung di browser atau jalankan server lokal:

```powershell
python -m http.server 5500
```

Kemudian buka `http://localhost:5500`.

## Menambah atau mengubah proyek

Edit array `projects` di `script.js`. Setiap proyek memiliki:

- `title`: nama proyek
- `description`: ringkasan singkat
- `category`: `web`, `mobile`, atau `data`
- `tags`: teknologi yang digunakan
- `url`: tautan GitHub atau `#` jika belum dipublikasikan
- `preview`: `preview-web`, `preview-mobile`, `preview-data`, atau `preview-ai`
- `featured`: `true` untuk kartu berukuran lebih besar

## Deploy ke GitHub Pages

1. Push branch `main` ke GitHub.
2. Buka Settings > Pages.
3. Pilih Source: Deploy from a branch.
4. Pilih branch `main` dan folder `/ (root)`.
